import hashlib
import hmac

import requests
from django.conf import settings
from django.core.mail import send_mail


def send_sms(phone, message):
    account_sid = settings.TWILIO_ACCOUNT_SID
    auth_token = settings.TWILIO_AUTH_TOKEN
    from_number = settings.TWILIO_FROM_NUMBER
    if not all((account_sid, auth_token, from_number)):
        return {'sent': False, 'reason': 'SMS provider is not configured'}

    response = requests.post(
        f'https://api.twilio.com/2010-04-01/Accounts/{account_sid}/Messages.json',
        data={'From': from_number, 'To': phone, 'Body': message},
        auth=(account_sid, auth_token),
        timeout=15,
    )
    if not response.ok:
        return {'sent': False, 'reason': 'SMS provider rejected the message'}
    return {'sent': True, 'sid': response.json().get('sid')}


def send_email(subject, message, recipient):
    sent = send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [recipient],
        fail_silently=False,
    )
    return {'sent': sent == 1}


def create_payment_order(amount, currency='INR', receipt='swiftbus'):
    if settings.PAYMENT_PROVIDER == 'razorpay':
        if not settings.RAZORPAY_KEY_ID or not settings.RAZORPAY_KEY_SECRET:
            return None, 'Razorpay credentials are not configured'
        response = requests.post(
            'https://api.razorpay.com/v1/orders',
            auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET),
            json={'amount': int(amount * 100), 'currency': currency, 'receipt': receipt},
            timeout=15,
        )
        if not response.ok:
            return None, 'Payment provider rejected the order'
        return response.json(), None

    if settings.PAYMENT_PROVIDER == 'stripe':
        if not settings.STRIPE_SECRET_KEY:
            return None, 'Stripe credentials are not configured'
        response = requests.post(
            'https://api.stripe.com/v1/payment_intents',
            auth=(settings.STRIPE_SECRET_KEY, ''),
            data={'amount': int(amount * 100), 'currency': currency.lower()},
            timeout=15,
        )
        if not response.ok:
            return None, 'Payment provider rejected the payment'
        return response.json(), None

    return None, 'Unsupported payment provider'


def verify_razorpay_payment(order_id, payment_id, signature):
    if not settings.RAZORPAY_KEY_SECRET:
        return False
    payload = f'{order_id}|{payment_id}'.encode()
    expected = hmac.new(
        settings.RAZORPAY_KEY_SECRET.encode(),
        payload,
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, signature)


def fetch_bus_location(bus_id):
    if not settings.GPS_PROVIDER_API_URL:
        return {'configured': False, 'reason': 'GPS provider is not configured'}
    headers = {}
    if settings.GPS_PROVIDER_API_KEY:
        headers['Authorization'] = f"Bearer {settings.GPS_PROVIDER_API_KEY}"
    response = requests.get(
        f'{settings.GPS_PROVIDER_API_URL.rstrip("/")}/{bus_id}/location',
        headers=headers,
        timeout=10,
    )
    if not response.ok:
        return {'configured': True, 'available': False}
    return {'configured': True, 'available': True, 'location': response.json()}

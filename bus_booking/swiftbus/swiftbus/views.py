import json
import secrets
from datetime import date

from django.contrib.auth import login, logout
from django.contrib.auth.models import User
from django.conf import settings
from django.db import transaction
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_http_methods

from core.models import Bus, CharterQuote, City, Booking, Review, Route, Subscriber, SupportTicket
from core.integrations import (
    create_payment_order,
    fetch_bus_location,
    send_email,
    send_sms,
    verify_razorpay_payment,
)


def home_view(request):
    """Render the SwiftBus customer home page."""
    return render(request, 'index.html', {'active_page': 'home'})


def search_view(request):
    """Render bus search, filters, vertical seat selection, and checkout."""
    return render(request, 'search.html', {'active_page': 'search'})


def hire_view(request):
    """Render the group bus hire and charter quote calculator."""
    return render(request, 'hire.html', {'active_page': 'hire'})


def offers_view(request):
    """Render promo coupons, festival deals, and referral offers."""
    return render(request, 'offers.html', {'active_page': 'offers'})


def bookings_view(request):
    """Render customer bookings, QR e-tickets, live GPS tracking, and refunds."""
    return render(request, 'bookings.html', {'active_page': 'bookings'})


def account_view(request):
    """Render customer authentication and account dashboard."""
    return render(request, 'account.html', {'active_page': 'account'})


def support_view(request):
    """Render help center, support tickets, feedback, contact, and policies."""
    return render(request, 'support.html', {'active_page': 'support'})


def staff_admin_view(request):
    """Render the separate staff-authenticated Admin Portal."""
    return render(request, 'admin.html', {'active_page': 'admin'})


def _json_body(request):
    try:
        return json.loads(request.body or '{}')
    except json.JSONDecodeError:
        return None


@require_http_methods(['GET'])
def api_cities(request):
    cities = City.objects.order_by('name').values('id', 'name', 'state')
    return JsonResponse({'cities': list(cities)})


@require_http_methods(['GET'])
def api_search_buses(request):
    origin = request.GET.get('from', '').strip()
    destination = request.GET.get('to', '').strip()
    if not origin or not destination:
        return JsonResponse({'error': 'Origin and destination are required.'}, status=400)

    buses = Bus.objects.filter(
        is_active=True,
        route__origin__name__iexact=origin,
        route__destination__name__iexact=destination,
    ).select_related('route', 'route__origin', 'route__destination')

    return JsonResponse({
        'buses': [
            {
                'id': bus.id,
                'name': bus.name,
                'bus_number': bus.bus_number,
                'layout_type': bus.layout_type,
                'departure_time': bus.departure_time.strftime('%H:%M'),
                'arrival_time': bus.arrival_time.strftime('%H:%M'),
                'price': str(bus.price),
                'available_seats': bus.available_seats,
                'live_tracking': bus.live_tracking,
                'operator_name': bus.operator_name,
                'ac': bus.ac,
                'primo': bus.primo,
                'rating': str(bus.rating),
                'review_count': bus.review_count,
                'amenities': bus.amenities,
            }
            for bus in buses
        ]
    })


@require_http_methods(['GET', 'POST'])
def api_bookings(request):
    if request.method == 'GET':
        pnr = request.GET.get('pnr', '').strip()
        queryset = Booking.objects.select_related('bus')
        if pnr:
            queryset = queryset.filter(pnr__iexact=pnr)
        elif request.user.is_authenticated:
            queryset = queryset.filter(user=request.user)
        else:
            queryset = queryset.none()
        return JsonResponse({
            'bookings': [
                {
                    'pnr': booking.pnr,
                    'bus_id': booking.bus_id,
                    'journey_date': booking.journey_date.isoformat(),
                    'passenger_name': booking.passenger_name,
                    'seat_numbers': booking.seat_numbers,
                    'total_paid': str(booking.total_paid),
                    'status': booking.status,
                }
                for booking in queryset.order_by('-created_at')[:100]
            ]
        })

    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)

    required = ('journey_date', 'passenger_name', 'passenger_phone', 'seat_numbers', 'total_paid')
    missing = [field for field in required if not data.get(field)]
    if missing:
        return JsonResponse({'error': f"Missing fields: {', '.join(missing)}"}, status=400)

    bus = None
    if data.get('bus_id'):
        bus = Bus.objects.filter(id=data['bus_id'], is_active=True).first()
    if bus is None and data.get('bus_number'):
        bus = Bus.objects.filter(bus_number=data['bus_number'], is_active=True).first()
    if bus is None and data.get('bus_name'):
        bus = Bus.objects.filter(name__iexact=data['bus_name'], is_active=True).first()
    if bus is None and data.get('bus_name') and data.get('origin') and data.get('destination'):
        origin_name = data['origin'].strip()
        destination_name = data['destination'].strip()
        origin, _ = City.objects.get_or_create(name=origin_name, defaults={'state': 'India'})
        destination, _ = City.objects.get_or_create(name=destination_name, defaults={'state': 'India'})
        route, _ = Route.objects.get_or_create(
            origin=origin,
            destination=destination,
            defaults={'distance_km': 500, 'base_price': 500},
        )
        bus_number = data.get('bus_number', '').strip()
        if not bus_number:
            bus_number = f"SB-{origin_name[:2].upper()}{destination_name[:2].upper()}-{secrets.randbelow(9000) + 1000}"
        bus, _ = Bus.objects.update_or_create(
            bus_number=bus_number,
            defaults={
                'route': route,
                'name': data['bus_name'].strip(),
                'layout_type': data.get('layout_type', 'Seater'),
                'departure_time': data.get('departure_time', '21:00'),
                'arrival_time': data.get('arrival_time', '06:00'),
                'price': data['total_paid'],
                'available_seats': 36,
                'live_tracking': True,
                'is_active': True,
                'ac': True,
                'operator_name': data.get('operator_name', 'SwiftBus Partner'),
                'amenities': [],
            },
        )
    if bus is None:
        return JsonResponse({'error': 'Bus not found.'}, status=404)

    seat_numbers = data['seat_numbers']
    if not isinstance(seat_numbers, list) or not seat_numbers:
        return JsonResponse({'error': 'At least one seat is required.'}, status=400)
    if len(seat_numbers) > bus.available_seats:
        return JsonResponse({'error': 'Not enough seats available.'}, status=409)

    try:
        journey_date = date.fromisoformat(data['journey_date'])
    except (TypeError, ValueError):
        return JsonResponse({'error': 'Journey date must use YYYY-MM-DD format.'}, status=400)

    with transaction.atomic():
        bus = Bus.objects.select_for_update().get(id=bus.id)
        if len(seat_numbers) > bus.available_seats:
            return JsonResponse({'error': 'Not enough seats available.'}, status=409)

        requested_pnr = data.get('pnr', '').strip().upper()
        pnr = requested_pnr or f"SB{secrets.randbelow(90000000) + 10000000}"
        while not pnr or Booking.objects.filter(pnr=pnr).exists():
            pnr = f"SB{secrets.randbelow(90000000) + 10000000}"

        booking = Booking.objects.create(
            pnr=pnr,
            bus=bus,
            user=request.user if request.user.is_authenticated else None,
            journey_date=journey_date,
            passenger_name=data['passenger_name'].strip(),
            passenger_phone=data['passenger_phone'].strip(),
            passenger_email=data.get('passenger_email', '').strip(),
            seat_numbers=seat_numbers,
            total_paid=data['total_paid'],
        )
        bus.available_seats -= len(seat_numbers)
        bus.save(update_fields=['available_seats'])

    return JsonResponse({'booking': {
        'pnr': booking.pnr,
        'journey_date': booking.journey_date.isoformat(),
        'passenger_name': booking.passenger_name,
        'seat_numbers': booking.seat_numbers,
        'total_paid': str(booking.total_paid),
        'status': booking.status,
    }}, status=201)


@require_http_methods(['GET', 'POST'])
def api_support_tickets(request):
    if request.method == 'GET':
        if not request.user.is_authenticated:
            return JsonResponse({'error': 'Please log in to view support tickets.'}, status=401)
        tickets = SupportTicket.objects.filter(user=request.user).order_by('-created_at')[:100]
        return JsonResponse({'tickets': [
            {
                'ticket_number': ticket.ticket_number,
                'category': ticket.category,
                'pnr': ticket.pnr,
                'subject': ticket.subject,
                'description': ticket.description,
                'status': ticket.status,
                'reply': ticket.reply,
            }
            for ticket in tickets
        ]})

    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    required = ('category', 'subject', 'description')
    missing = [field for field in required if not data.get(field)]
    if missing:
        return JsonResponse({'error': f"Missing fields: {', '.join(missing)}"}, status=400)

    ticket = SupportTicket.objects.create(
        ticket_number=f"TKT-{secrets.randbelow(900000) + 100000}",
        user=request.user if request.user.is_authenticated else None,
        category=data['category'].strip(),
        pnr=data.get('pnr', '').strip(),
        subject=data['subject'].strip(),
        description=data['description'].strip(),
    )
    return JsonResponse({'ticket': {
        'ticket_number': ticket.ticket_number,
        'subject': ticket.subject,
        'status': ticket.status,
    }}, status=201)


@require_http_methods(['GET', 'POST'])
def api_reviews(request):
    if request.method == 'GET':
        reviews = Review.objects.filter(approved=True).select_related('bus').order_by('-created_at')[:100]
        return JsonResponse({'reviews': [
            {
                'id': review.id,
                'bus_id': review.bus_id,
                'user_name': review.user_name,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat(),
            }
            for review in reviews
        ]})
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    required = ('bus_id', 'user_name', 'rating', 'comment')
    missing = [field for field in required if not data.get(field)]
    if missing:
        return JsonResponse({'error': f"Missing fields: {', '.join(missing)}"}, status=400)
    try:
        rating = int(data['rating'])
    except (TypeError, ValueError):
        return JsonResponse({'error': 'Rating must be between 1 and 5.'}, status=400)
    if rating < 1 or rating > 5:
        return JsonResponse({'error': 'Rating must be between 1 and 5.'}, status=400)
    bus = Bus.objects.filter(id=data['bus_id']).first() if str(data['bus_id']).isdigit() else None
    if bus is None and data.get('bus_name'):
        bus = Bus.objects.filter(name__iexact=data['bus_name']).first()
    if bus is None and data.get('bus_number'):
        bus = Bus.objects.filter(bus_number=data['bus_number']).first()
    if bus is None:
        return JsonResponse({'error': 'Bus not found.'}, status=404)

    review = Review.objects.create(
        bus=bus,
        user=request.user if request.user.is_authenticated else None,
        user_name=data['user_name'].strip(),
        rating=rating,
        comment=data['comment'].strip(),
    )
    return JsonResponse({'review': {'id': review.id, 'rating': review.rating}}, status=201)


@require_http_methods(['GET', 'POST'])
def api_charter_quotes(request):
    if request.method == 'GET':
        if not request.user.is_authenticated:
            return JsonResponse({'error': 'Please log in to view charter quotes.'}, status=401)
        quotes = CharterQuote.objects.filter(user=request.user).order_by('-created_at')
        return JsonResponse({'quotes': [
            {
                'id': quote.id,
                'pickup_city': quote.pickup_city,
                'destination_city': quote.destination_city,
                'vehicle_type': quote.vehicle_type,
                'days': quote.days,
                'estimated_cost': str(quote.estimated_cost),
                'status': quote.status,
                'created_at': quote.created_at.isoformat(),
            }
            for quote in quotes
        ]})
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    required = ('contact_name', 'contact_phone', 'vehicle_type', 'pickup_city',
                'destination_city', 'days', 'distance_km', 'estimated_cost')
    missing = [field for field in required if not data.get(field)]
    if missing:
        return JsonResponse({'error': f"Missing fields: {', '.join(missing)}"}, status=400)
    try:
        quote = CharterQuote.objects.create(
            user=request.user if request.user.is_authenticated else None,
            contact_name=data['contact_name'].strip(),
            contact_phone=data['contact_phone'].strip(),
            vehicle_type=data['vehicle_type'].strip(),
            pickup_city=data['pickup_city'].strip(),
            destination_city=data['destination_city'].strip(),
            days=int(data['days']),
            distance_km=int(data['distance_km']),
            estimated_cost=data['estimated_cost'],
        )
    except (TypeError, ValueError):
        return JsonResponse({'error': 'Days and distance must be numbers.'}, status=400)
    return JsonResponse({'quote': {'id': quote.id, 'status': quote.status}}, status=201)


@require_http_methods(['POST'])
def api_subscribers(request):
    data = _json_body(request)
    if not data or not data.get('contact'):
        return JsonResponse({'error': 'Email or phone number is required.'}, status=400)
    contact = data['contact'].strip()
    subscriber, created = Subscriber.objects.get_or_create(contact=contact)
    return JsonResponse({'subscribed': created, 'contact': subscriber.contact}, status=201 if created else 200)


@require_http_methods(['POST'])
def api_register(request):
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    name = data.get('name', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    mobile = data.get('mobile', '').strip()
    if not all((name, email, password)):
        return JsonResponse({'error': 'Name, email, and password are required.'}, status=400)
    if len(password) < 6:
        return JsonResponse({'error': 'Password must be at least 6 characters.'}, status=400)
    if User.objects.filter(email__iexact=email).exists():
        return JsonResponse({'error': 'An account with this email already exists.'}, status=409)

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name,
        last_name=mobile,
    )
    login(request, user, backend='django.contrib.auth.backends.ModelBackend')
    return JsonResponse({'user': {'name': name, 'email': email, 'mobile': mobile}}, status=201)


@require_http_methods(['POST'])
def api_login(request):
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    identifier = data.get('email', '').strip()
    password = data.get('password', '')
    if not identifier or not password:
        return JsonResponse({'error': 'Email and password are required.'}, status=400)

    try:
        user = User.objects.get(email__iexact=identifier)
    except User.DoesNotExist:
        user = None
    if user is None:
        try:
            user = User.objects.get(username__iexact=identifier)
        except User.DoesNotExist:
            user = None

    if user is None or not user.check_password(password):
        return JsonResponse({'error': 'Invalid email or password.'}, status=401)
    if not user.is_active:
        return JsonResponse({'error': 'This account is disabled.'}, status=403)

    login(request, user, backend='django.contrib.auth.backends.ModelBackend')
    return JsonResponse({'user': {
        'name': user.first_name or user.username,
        'email': user.email,
        'mobile': user.last_name,
    }})


@require_http_methods(['POST'])
def api_logout(request):
    logout(request)
    return JsonResponse({'logged_out': True})


@require_http_methods(['GET'])
def api_session(request):
    if not request.user.is_authenticated:
        return JsonResponse({'authenticated': False})
    user = request.user
    return JsonResponse({'authenticated': True, 'user': {
        'name': user.first_name or user.username,
        'email': user.email,
        'mobile': user.last_name,
    }})


@require_http_methods(['GET', 'POST'])
def api_profile(request):
    if not request.user.is_authenticated:
        return JsonResponse({'error': 'Please log in.'}, status=401)

    user = request.user
    if request.method == 'GET':
        return JsonResponse({'profile': {
            'name': user.first_name,
            'email': user.email,
            'mobile': user.last_name,
        }})

    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    name = data.get('name', '').strip()
    mobile = data.get('mobile', '').strip()
    email = data.get('email', '').strip().lower()
    if not name or not email:
        return JsonResponse({'error': 'Name and email are required.'}, status=400)
    if User.objects.filter(email__iexact=email).exclude(id=user.id).exists():
        return JsonResponse({'error': 'This email is already in use.'}, status=409)

    user.first_name = name
    user.last_name = mobile
    user.email = email
    user.username = email
    user.save(update_fields=['first_name', 'last_name', 'email', 'username'])
    return JsonResponse({'profile': {'name': name, 'email': email, 'mobile': mobile}})


@require_http_methods(['POST'])
def api_create_payment(request):
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    try:
        amount = float(data.get('amount', 0))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'Amount must be numeric.'}, status=400)
    if amount <= 0:
        return JsonResponse({'error': 'Amount must be greater than zero.'}, status=400)

    order, error = create_payment_order(
        amount,
        currency=data.get('currency', 'INR'),
        receipt=data.get('receipt', 'swiftbus'),
    )
    if error:
        return JsonResponse({'error': error}, status=503)
    return JsonResponse({'order': order}, status=201)


@require_http_methods(['POST'])
def api_verify_payment(request):
    data = _json_body(request)
    if not data:
        return JsonResponse({'error': 'Invalid JSON request.'}, status=400)
    if settings.PAYMENT_PROVIDER != 'razorpay':
        return JsonResponse({'error': 'Use the configured Stripe webhook for verification.'}, status=400)
    verified = verify_razorpay_payment(
        data.get('razorpay_order_id', ''),
        data.get('razorpay_payment_id', ''),
        data.get('razorpay_signature', ''),
    )
    return JsonResponse({'verified': verified}, status=200 if verified else 400)


@require_http_methods(['POST'])
def api_send_ticket(request):
    data = _json_body(request)
    if not data or not data.get('pnr'):
        return JsonResponse({'error': 'PNR is required.'}, status=400)
    pnr = data['pnr'].strip()
    message = f"Your SwiftBus ticket PNR is {pnr}. Keep it handy for boarding."
    email_result = send_email(
        f'SwiftBus E-Ticket {pnr}',
        message,
        data.get('email', ''),
    ) if data.get('email') else {'sent': False}
    sms_result = send_sms(data.get('phone', ''), message) if data.get('phone') else {'sent': False}
    return JsonResponse({'pnr': pnr, 'email': email_result, 'sms': sms_result})


@require_http_methods(['GET'])
def api_bus_location(request, bus_id):
    return JsonResponse(fetch_bus_location(bus_id))


@require_http_methods(['POST'])
def api_cancel_booking(request):
    if not request.user.is_authenticated:
        return JsonResponse({'error': 'Please log in to cancel a booking.'}, status=401)
    data = _json_body(request)
    pnr = data.get('pnr', '').strip() if data else ''
    if not pnr:
        return JsonResponse({'error': 'PNR is required.'}, status=400)

    with transaction.atomic():
        booking = Booking.objects.select_for_update().select_related('bus').filter(
            pnr__iexact=pnr,
            user=request.user,
        ).first()
        if booking is None:
            return JsonResponse({'error': 'Booking not found.'}, status=404)
        if booking.status == 'cancelled':
            return JsonResponse({'error': 'Booking is already cancelled.'}, status=409)
        booking.status = 'cancelled'
        booking.save(update_fields=['status'])
        booking.bus.available_seats += len(booking.seat_numbers)
        booking.bus.save(update_fields=['available_seats'])

    return JsonResponse({'cancelled': True, 'pnr': booking.pnr})

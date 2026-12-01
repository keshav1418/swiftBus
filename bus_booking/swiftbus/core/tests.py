from django.test import TestCase

from core.models import Booking, Bus, City, Route


class AuthApiTests(TestCase):
    def test_register_login_session_and_logout(self):
        register = self.client.post(
            '/api/auth/register/',
            data={
                'name': 'Test User',
                'email': 'test.auth@example.com',
                'mobile': '9876543210',
                'password': 'secret123',
            },
            content_type='application/json',
        )
        self.assertEqual(register.status_code, 201)

        session = self.client.get('/api/auth/session/')
        self.assertTrue(session.json()['authenticated'])

        logout = self.client.post('/api/auth/logout/', data={}, content_type='application/json')
        self.assertEqual(logout.status_code, 200)

        session = self.client.get('/api/auth/session/')
        self.assertFalse(session.json()['authenticated'])

        login = self.client.post(
            '/api/auth/login/',
            data={'email': 'test.auth@example.com', 'password': 'secret123'},
            content_type='application/json',
        )
        self.assertEqual(login.status_code, 200)
        self.assertEqual(login.json()['user']['email'], 'test.auth@example.com')


class BookingApiTests(TestCase):
    def setUp(self):
        origin = City.objects.create(name='Test Origin', state='Test')
        destination = City.objects.create(name='Test Destination', state='Test')
        route = Route.objects.create(
            origin=origin,
            destination=destination,
            distance_km=100,
            base_price=500,
        )
        self.bus = Bus.objects.create(
            route=route,
            name='Test AC Sleeper',
            bus_number='TEST-001',
            layout_type='Sleeper',
            departure_time='21:00',
            arrival_time='06:00',
            price=700,
            available_seats=20,
        )

    def test_guest_can_lookup_booking_by_pnr(self):
        Booking.objects.create(
            pnr='SBTEST1234',
            bus=self.bus,
            journey_date='2026-12-10',
            passenger_name='Test Traveler',
            passenger_phone='9876543210',
            seat_numbers=['L1'],
            total_paid=700,
        )

        response = self.client.get('/api/bookings/?pnr=SBTEST1234')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['bookings'][0]['pnr'], 'SBTEST1234')

    def test_booking_api_creates_booking_and_reduces_seats(self):
        response = self.client.post(
            '/api/bookings/',
            data={
                'pnr': 'SBTEST5678',
                'bus_id': self.bus.id,
                'journey_date': '2026-12-10',
                'passenger_name': 'Test Traveler',
                'passenger_phone': '9876543210',
                'passenger_email': 'test@example.com',
                'seat_numbers': ['L1', 'L2'],
                'total_paid': 1400,
            },
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()['booking']['pnr'], 'SBTEST5678')
        self.bus.refresh_from_db()
        self.assertEqual(self.bus.available_seats, 18)

    def test_booking_api_creates_missing_synthetic_bus_record(self):
        response = self.client.post(
            '/api/bookings/',
            data={
                'pnr': 'SBTEST9999',
                'bus_name': 'Orange Scania AC Sleeper',
                'bus_number': 'TEST-ORANGE-001',
                'origin': 'Bangalore',
                'destination': 'Hyderabad',
                'layout_type': 'Sleeper',
                'departure_time': '22:00',
                'arrival_time': '07:15',
                'journey_date': '2026-12-10',
                'passenger_name': 'Test Traveler',
                'passenger_phone': '9876543210',
                'seat_numbers': ['L1'],
                'total_paid': 1273,
            },
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 201)
        self.assertTrue(Bus.objects.filter(bus_number='TEST-ORANGE-001').exists())


class ProductionIntegrationTests(TestCase):
    def test_payment_order_requires_provider_credentials(self):
        response = self.client.post(
            '/api/payments/create/',
            data={'amount': 1000, 'currency': 'INR', 'receipt': 'TEST'},
            content_type='application/json',
        )
        self.assertIn(response.status_code, (201, 503))

    def test_gps_location_reports_unconfigured_provider(self):
        response = self.client.get('/api/buses/TEST-001/location/')
        self.assertEqual(response.status_code, 200)
        self.assertIn('configured', response.json())

    def test_ticket_delivery_reports_missing_provider(self):
        response = self.client.post(
            '/api/tickets/send/',
            data={'pnr': 'SBTEST1234'},
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['pnr'], 'SBTEST1234')

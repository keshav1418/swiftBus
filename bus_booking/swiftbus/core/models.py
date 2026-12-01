from django.db import models
from django.contrib.auth.models import User


class City(models.Model):
    name = models.CharField(max_length=100, unique=True)
    state = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Route(models.Model):
    origin = models.ForeignKey(City, related_name='routes_from', on_delete=models.CASCADE)
    destination = models.ForeignKey(City, related_name='routes_to', on_delete=models.CASCADE)
    distance_km = models.PositiveIntegerField()
    base_price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        unique_together = ('origin', 'destination')

    def __str__(self):
        return f'{self.origin} to {self.destination}'


class Bus(models.Model):
    route = models.ForeignKey(Route, related_name='buses', on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    bus_number = models.CharField(max_length=30, unique=True)
    layout_type = models.CharField(max_length=30)
    departure_time = models.TimeField()
    arrival_time = models.TimeField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    available_seats = models.PositiveIntegerField(default=40)
    live_tracking = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    ac = models.BooleanField(default=True)
    primo = models.BooleanField(default=False)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.5)
    review_count = models.PositiveIntegerField(default=0)
    operator_name = models.CharField(max_length=150, default='SwiftBus Partner')
    amenities = models.JSONField(default=list)

    def __str__(self):
        return f'{self.name} ({self.bus_number})'


class Booking(models.Model):
    STATUS_CHOICES = [
        ('upcoming', 'Upcoming'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    pnr = models.CharField(max_length=20, unique=True)
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='bookings')
    bus = models.ForeignKey(Bus, related_name='bookings', on_delete=models.PROTECT)
    journey_date = models.DateField()
    passenger_name = models.CharField(max_length=150)
    passenger_phone = models.CharField(max_length=20)
    passenger_email = models.EmailField(blank=True)
    seat_numbers = models.JSONField(default=list)
    total_paid = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='upcoming')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.pnr} - {self.passenger_name}'


class SupportTicket(models.Model):
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('in_progress', 'In Progress'),
        ('resolved', 'Resolved'),
    ]

    ticket_number = models.CharField(max_length=20, unique=True)
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='support_tickets')
    category = models.CharField(max_length=100)
    pnr = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    reply = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.ticket_number} - {self.subject}'


class Review(models.Model):
    bus = models.ForeignKey(Bus, related_name='reviews', on_delete=models.CASCADE)
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='reviews')
    user_name = models.CharField(max_length=150)
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField()
    approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.user_name} - {self.rating}/5'


class CharterQuote(models.Model):
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='charter_quotes')
    contact_name = models.CharField(max_length=150)
    contact_phone = models.CharField(max_length=20)
    vehicle_type = models.CharField(max_length=100)
    pickup_city = models.CharField(max_length=100)
    destination_city = models.CharField(max_length=100)
    days = models.PositiveIntegerField()
    distance_km = models.PositiveIntegerField()
    estimated_cost = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=30, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.contact_name} - {self.pickup_city} to {self.destination_city}'


class Subscriber(models.Model):
    contact = models.CharField(max_length=150, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.contact

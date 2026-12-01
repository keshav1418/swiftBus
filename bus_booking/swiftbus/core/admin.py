from django.contrib import admin
from .models import Booking, Bus, CharterQuote, City, Review, Route, Subscriber, SupportTicket


@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display = ('name', 'state')
    search_fields = ('name', 'state')


@admin.register(Route)
class RouteAdmin(admin.ModelAdmin):
    list_display = ('origin', 'destination', 'distance_km', 'base_price')


@admin.register(Bus)
class BusAdmin(admin.ModelAdmin):
    list_display = ('name', 'bus_number', 'route', 'departure_time', 'available_seats', 'is_active')
    list_filter = ('is_active', 'layout_type')
    search_fields = ('name', 'bus_number')


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('pnr', 'passenger_name', 'bus', 'journey_date', 'total_paid', 'status')
    list_filter = ('status', 'journey_date')
    search_fields = ('pnr', 'passenger_name', 'passenger_phone', 'passenger_email')


@admin.register(SupportTicket)
class SupportTicketAdmin(admin.ModelAdmin):
    list_display = ('ticket_number', 'subject', 'category', 'status', 'created_at')
    list_filter = ('status', 'category')
    search_fields = ('ticket_number', 'subject', 'pnr')


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('user_name', 'bus', 'rating', 'approved', 'created_at')
    list_filter = ('approved', 'rating')


@admin.register(CharterQuote)
class CharterQuoteAdmin(admin.ModelAdmin):
    list_display = ('contact_name', 'pickup_city', 'destination_city', 'days', 'estimated_cost', 'status')
    list_filter = ('status', 'vehicle_type')


@admin.register(Subscriber)
class SubscriberAdmin(admin.ModelAdmin):
    list_display = ('contact', 'created_at')

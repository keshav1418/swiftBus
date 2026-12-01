from django.contrib import admin
from django.urls import path
from . import views

urlpatterns = [
    path('django-admin/', admin.site.urls),
    path('api/cities/', views.api_cities, name='api_cities'),
    path('api/buses/', views.api_search_buses, name='api_search_buses'),
    path('api/bookings/', views.api_bookings, name='api_bookings'),
    path('api/support-tickets/', views.api_support_tickets, name='api_support_tickets'),
    path('api/reviews/', views.api_reviews, name='api_reviews'),
    path('api/charter-quotes/', views.api_charter_quotes, name='api_charter_quotes'),
    path('api/subscribers/', views.api_subscribers, name='api_subscribers'),
    path('api/auth/register/', views.api_register, name='api_register'),
    path('api/auth/login/', views.api_login, name='api_login'),
    path('api/auth/logout/', views.api_logout, name='api_logout'),
    path('api/auth/session/', views.api_session, name='api_session'),
    path('api/auth/profile/', views.api_profile, name='api_profile'),
    path('api/bookings/cancel/', views.api_cancel_booking, name='api_cancel_booking'),
    path('api/payments/create/', views.api_create_payment, name='api_create_payment'),
    path('api/payments/verify/', views.api_verify_payment, name='api_verify_payment'),
    path('api/tickets/send/', views.api_send_ticket, name='api_send_ticket'),
    path('api/buses/<str:bus_id>/location/', views.api_bus_location, name='api_bus_location'),

    # Clean Django routes
    path('', views.home_view, name='home'),
    path('search/', views.search_view, name='search'),
    path('hire/', views.hire_view, name='hire'),
    path('offers/', views.offers_view, name='offers'),
    path('bookings/', views.bookings_view, name='bookings'),
    path('account/', views.account_view, name='account'),
    path('support/', views.support_view, name='support'),
    path('staff-portal/', views.staff_admin_view, name='staff_portal'),

    # Compatibility .html aliases
    path('index.html', views.home_view),
    path('search.html', views.search_view),
    path('hire.html', views.hire_view),
    path('offers.html', views.offers_view),
    path('bookings.html', views.bookings_view),
    path('account.html', views.account_view),
    path('support.html', views.support_view),
    path('admin.html', views.staff_admin_view),
]

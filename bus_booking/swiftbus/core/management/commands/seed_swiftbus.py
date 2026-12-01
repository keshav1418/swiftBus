from django.core.management.base import BaseCommand
from django.db import transaction

from core.models import Bus, City, Route


class Command(BaseCommand):
    help = 'Seed SwiftBus with real-world cities and bus routes'

    @transaction.atomic
    def handle(self, *args, **options):
        city_names = [
            ('Bangalore', 'Karnataka'), ('Hyderabad', 'Telangana'),
            ('Mumbai', 'Maharashtra'), ('Pune', 'Maharashtra'),
            ('Chennai', 'Tamil Nadu'), ('Delhi', 'Delhi'),
            ('Jaipur', 'Rajasthan'), ('Goa', 'Goa'),
            ('Kochi', 'Kerala'), ('Mysore', 'Karnataka'),
        ]
        cities = {}
        for name, state in city_names:
            cities[name], _ = City.objects.get_or_create(name=name, defaults={'state': state})

        route_pairs = [
            ('Bangalore', 'Hyderabad', 570, 750),
            ('Hyderabad', 'Bangalore', 570, 750),
            ('Bangalore', 'Mumbai', 980, 1200),
            ('Mumbai', 'Bangalore', 980, 1200),
            ('Bangalore', 'Chennai', 350, 600),
            ('Chennai', 'Bangalore', 350, 600),
            ('Bangalore', 'Mysore', 145, 350),
            ('Mysore', 'Bangalore', 145, 350),
            ('Mumbai', 'Pune', 150, 320),
            ('Pune', 'Mumbai', 150, 320),
            ('Delhi', 'Jaipur', 280, 500),
            ('Jaipur', 'Delhi', 280, 500),
        ]

        count = 0
        for origin_name, destination_name, distance, base_price in route_pairs:
            route, _ = Route.objects.get_or_create(
                origin=cities[origin_name],
                destination=cities[destination_name],
                defaults={'distance_km': distance, 'base_price': base_price},
            )
            buses = [
                ('IntrCity Volvo 9600', 'Sleeper', '21:00', '06:15', base_price + 240, 40, True, True, '4.8'),
                ('Zingbus Express AC', 'Seater', '08:30', '16:45', base_price + 80, 36, True, False, '4.5'),
                ('SwiftBus Primo Coach', 'Sleeper', '23:30', '08:00', base_price + 340, 32, True, True, '4.9'),
            ]
            for index, (name, layout, departure, arrival, price, seats, ac, primo, rating) in enumerate(buses, 1):
                number = f"SB-{origin_name[:2].upper()}{destination_name[:2].upper()}-{index:02d}"
                Bus.objects.update_or_create(
                    bus_number=number,
                    defaults={
                        'route': route,
                        'name': name,
                        'layout_type': layout,
                        'departure_time': departure,
                        'arrival_time': arrival,
                        'price': price,
                        'available_seats': seats,
                        'live_tracking': True,
                        'is_active': True,
                        'ac': ac,
                        'primo': primo,
                        'rating': rating,
                        'review_count': 120 + index * 17,
                        'operator_name': 'IntrCity SmartBus' if index == 1 else ('Zingbus' if index == 2 else 'SwiftBus Partner'),
                        'amenities': ['WiFi', 'Charging Point', 'Water Bottle', 'Blanket'],
                    },
                )
                count += 1

        self.stdout.write(self.style.SUCCESS(f'Seeded {len(cities)} cities and {count} buses'))

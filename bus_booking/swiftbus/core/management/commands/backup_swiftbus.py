from datetime import datetime
from pathlib import Path

from django.core.management import call_command
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Create a timestamped database backup'

    def handle(self, *args, **options):
        backup_dir = Path.cwd() / 'backups'
        backup_dir.mkdir(exist_ok=True)
        timestamp = datetime.now().strftime('%Y%m%d-%H%M%S')
        output = backup_dir / f'swiftbus-{timestamp}.json'
        with output.open('w', encoding='utf-8') as backup_file:
            call_command(
                'dumpdata',
                exclude=['contenttypes', 'auth.permission'],
                stdout=backup_file,
                verbosity=0,
            )
        self.stdout.write(self.style.SUCCESS(str(output)))

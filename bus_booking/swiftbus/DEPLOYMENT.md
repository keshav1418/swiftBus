# SwiftBus Production Deployment

1. Copy `.env.example` to `.env` and replace every secret.
2. Generate a Django secret: `python -c "import secrets; print(secrets.token_urlsafe(64))"`
3. Configure PostgreSQL with `DATABASE_URL`.
4. Configure HTTPS termination and set `SECURE_SSL_REDIRECT=True`.
5. Configure the selected payment provider and add its webhook URL.
6. Configure SMTP and optional Twilio credentials.
7. Configure a real GPS provider API.
8. Run migrations: `python manage.py migrate`.
9. Collect static files: `python manage.py collectstatic --noinput`.
10. Create a backup: `python manage.py backup_swiftbus`.
11. Start: `gunicorn swiftbus.wsgi:application --bind 0.0.0.0:8000`.

Docker:

`docker compose up -d --build`

Backups are written under `backups/` and should also be copied to external object storage.

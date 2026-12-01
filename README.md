# SwiftBus

**A Django-powered bus booking website for discovering trips, managing bookings, and looking up tickets.**

SwiftBus brings the core pieces of an online bus reservation experience together in one web application. It includes a responsive booking interface backed by Django APIs, with deployment scaffolding for configuring external services.

## Features

- Search bus trips and browse route and operator details.
- Select seats and create bookings with a PNR for ticket lookup.
- Register, sign in, and manage account-related booking flows.
- Access booking, support, and admin pages.
- Configure payment, email/SMS, and GPS provider integrations through environment variables.
- Run locally with SQLite or configure a production database such as PostgreSQL.
- Deploy with the included Docker and platform configuration examples.

> **Integration status:** Payment, email/SMS, and GPS support includes backend integration foundations. Live provider credentials and any provider-specific checkout, webhook, or account setup must be configured before those services can be used in production.

## Run locally

From the repository root, create and activate a virtual environment, then install the project dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r bus_booking\swiftbus\requirements.txt
```

Run the Django development server:

```powershell
cd bus_booking\swiftbus
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/` in your browser.

Run the automated tests from the same directory:

```powershell
python manage.py test
```

## Deployment

Review the [deployment guide](bus_booking/swiftbus/DEPLOYMENT.md) and [environment variable template](bus_booking/swiftbus/.env.example) before deploying. Set a unique secret key and real provider credentials through your hosting platform's secret manager. Never commit `.env` files, production credentials, or database backups.

live link : https://swiftbus-one.vercel.app/


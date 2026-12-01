# SwiftBus

SwiftBus is a Django-based bus booking website with account, search, booking, and deployment integration foundations.

## Run locally

1. Create and activate a Python virtual environment.
2. Install dependencies with `pip install -r bus_booking/swiftbus/requirements.txt`.
3. From `bus_booking/swiftbus`, run `python manage.py migrate`.
4. Start the development server with `python manage.py runserver`.

See [the deployment guide](bus_booking/swiftbus/DEPLOYMENT.md) for production configuration. Set real provider credentials through environment variables; do not commit secrets.

"""WSGI entry point for Hostinger shared hosting (Passenger).

In hPanel: create a Python app, set the application root to this `backend`
folder and the application startup file to `passenger_wsgi.py`, then install
requirements.txt inside the virtual environment that hPanel creates.
"""

from a2wsgi import ASGIMiddleware

from main import app

application = ASGIMiddleware(app)

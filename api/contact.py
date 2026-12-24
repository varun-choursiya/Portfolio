from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler
import json
import os
import re
import smtplib
import urllib.error
import urllib.request

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
DEFAULT_TO_EMAIL = "chourasiavarun16@gmail.com"
DEFAULT_RESEND_FROM = "Portfolio Contact <onboarding@resend.dev>"


def _clean_header(value):
    return re.sub(r"[\r\n]+", " ", str(value)).strip()


def _resend_configured():
    return bool(os.environ.get("RESEND_API_KEY", "").strip())


def _smtp_configured():
    return bool(
        os.environ.get("SMTP_HOST", "").strip()
        and os.environ.get("SMTP_USER", "").strip()
        and os.environ.get("SMTP_PASSWORD", "").strip()
    )


def _send_via_resend(name, email, message, to_email):
    api_key = os.environ["RESEND_API_KEY"].strip()
    from_email = os.environ.get("CONTACT_FROM_EMAIL", DEFAULT_RESEND_FROM).strip()

    payload = {
        "from": from_email,
        "to": [to_email],
        "reply_to": email,
        "subject": f"Portfolio Inquiry from {name}",
        "text": (
            f"Name: {name}\n"
            f"Email: {email}\n\n"
            f"Message:\n{message}\n"
        ),
    }

    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "varunchoursiya-portfolio/1.0",
        },
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=10) as resp:
        if resp.status < 200 or resp.status >= 300:
            raise RuntimeError(f"Resend returned HTTP {resp.status}")


def _send_via_smtp(name, email, message, to_email):
    host = os.environ["SMTP_HOST"].strip()
    port = int(os.environ.get("SMTP_PORT", "587").strip())
    user = os.environ["SMTP_USER"].strip()
    password = os.environ["SMTP_PASSWORD"].strip()
    from_email = os.environ.get("CONTACT_FROM_EMAIL", user).strip()

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio Inquiry from {name}"
    msg["From"] = from_email
    msg["To"] = to_email
    msg["Reply-To"] = email
    msg.set_content(
        f"Name: {name}\n"
        f"Email: {email}\n\n"
        f"Message:\n{message}\n"
    )

    if port == 465:
        with smtplib.SMTP_SSL(host, port, timeout=10) as server:
            server.login(user, password)
            server.send_message(msg)
    else:
        with smtplib.SMTP(host, port, timeout=10) as server:
            server.starttls()
            server.login(user, password)
            server.send_message(msg)


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status, payload):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode("utf-8"))

    def do_OPTIONS(self):
        self._send_json(200, {"ok": True})

    def do_GET(self):
        provider = None
        if _resend_configured():
            provider = "resend"
        elif _smtp_configured():
            provider = "smtp"

        self._send_json(
            200,
            {
                "status": "online",
                "service": "Varun Choursiya Portfolio Contact API",
                "email_delivery_configured": provider is not None,
                "provider": provider,
            },
        )

    def do_POST(self):
        try:
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            payload = json.loads(body.decode("utf-8"))
        except Exception:
            return self._send_json(400, {"error": "Invalid JSON request body."})

        # Honeypot spam check: real users never fill the hidden `website` field.
        if str(payload.get("website", "")).strip():
            return self._send_json(
                200,
                {
                    "received": True,
                    "delivered": True,
                    "message": "Thanks! Your submission has been received.",
                },
            )

        name = _clean_header(payload.get("name", ""))
        email = _clean_header(payload.get("email", ""))
        message = str(payload.get("message", "")).strip()

        if len(name) < 2 or len(name) > 120:
            return self._send_json(400, {"error": "Name must be between 2 and 120 characters."})
        if not EMAIL_RE.match(email) or len(email) > 254:
            return self._send_json(400, {"error": "Please provide a valid email address."})
        if len(message) < 10 or len(message) > 5000:
            return self._send_json(400, {"error": "Message must be between 10 and 5000 characters."})

        to_email = os.environ.get("CONTACT_TO_EMAIL", DEFAULT_TO_EMAIL).strip()

        if _resend_configured():
            try:
                _send_via_resend(name, email, message, to_email)
                return self._send_json(
                    200,
                    {
                        "received": True,
                        "delivered": True,
                        "message": f"Thanks {name}! Your message has been sent to Varun.",
                    },
                )
            except (urllib.error.URLError, RuntimeError, Exception) as exc:
                print(f"[CONTACT API] Resend delivery failed: {exc}")
                return self._send_json(
                    502,
                    {
                        "received": False,
                        "delivered": False,
                        "error": "Email delivery failed temporarily. Please email Varun directly using the button below.",
                    },
                )

        if _smtp_configured():
            try:
                _send_via_smtp(name, email, message, to_email)
                return self._send_json(
                    200,
                    {
                        "received": True,
                        "delivered": True,
                        "message": f"Thanks {name}! Your message has been sent to Varun.",
                    },
                )
            except Exception as exc:
                print(f"[CONTACT API] SMTP delivery failed: {exc}")
                return self._send_json(
                    502,
                    {
                        "received": False,
                        "delivered": False,
                        "error": "Email delivery failed temporarily. Please email Varun directly using the button below.",
                    },
                )

        # Honest fallback when no provider credentials are set in environment.
        return self._send_json(
            200,
            {
                "received": True,
                "delivered": False,
                "configured": False,
                "message": (
                    "Automated email delivery is not configured on this server yet. "
                    "Please click below to send your message directly from your email client."
                ),
            },
        )

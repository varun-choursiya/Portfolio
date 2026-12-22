from http.server import BaseHTTPRequestHandler
import json
import re

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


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
        self._send_json(
            200,
            {
                "status": "online",
                "service": "Varun Choursiya Portfolio Contact API",
                "email_delivery_configured": False,
            },
        )

    def do_POST(self):
        try:
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            payload = json.loads(body.decode("utf-8"))
        except Exception:
            return self._send_json(400, {"error": "Invalid JSON request body."})

        name = str(payload.get("name", "")).strip()
        email = str(payload.get("email", "")).strip()
        message = str(payload.get("message", "")).strip()

        if len(name) < 2:
            return self._send_json(400, {"error": "Name must be at least 2 characters."})
        if not EMAIL_RE.match(email):
            return self._send_json(400, {"error": "Please provide a valid email address."})
        if len(message) < 10:
            return self._send_json(400, {"error": "Message must be at least 10 characters."})

        # Honest response: this serverless handler validates requests but does
        # not persist or send email until an email provider is configured.
        return self._send_json(
            200,
            {
                "received": True,
                "delivered": False,
                "message": (
                    "Your message passed validation, but automated email delivery is "
                    "not configured on this endpoint yet. Please use the mailto fallback "
                    "to email Varun directly."
                ),
            },
        )

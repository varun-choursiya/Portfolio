import json
import os
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse

# Profile data API
PROFILE_DATA = {
    "name": "Varun Choursiya",
    "title": "Machine Learning Engineer | AI/ML Systems Builder",
    "email": "chourasiavarun16@gmail.com",
    "location": "Indore, Madhya Pradesh, India",
    "degree": "B.Tech CSE (2022-2026)",
    "cgpa": "7.88 / 10",
    "github": "https://github.com/varun-choursiya",
    "linkedin": "https://www.linkedin.com/in/varun-choursiya-62b255266/",
    "skills": [
        "Deep Learning", "Generative AI", "TensorFlow", "OpenCV",
        "Power BI", "Tableau", "Python", "React.js", "SQL", "Flask", "FastAPI"
    ]
}

# Contact messages storage
CONTACT_MESSAGES = []

class PortfolioAPIHandler(BaseHTTPRequestHandler):
    def _send_response(self, data, status=200):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        parsed_path = urlparse(self.path).path
        if parsed_path in ['/api/health', '/health']:
            self._send_response({"status": "online", "service": "Varun Choursiya Portfolio Python Backend"})
        elif parsed_path in ['/api/profile', '/profile']:
            self._send_response(PROFILE_DATA)
        elif parsed_path in ['/api/messages', '/messages']:
            self._send_response({"messages": CONTACT_MESSAGES, "count": len(CONTACT_MESSAGES)})
        else:
            self._send_response({"error": "Endpoint not found"}, status=404)

    def do_POST(self):
        parsed_path = urlparse(self.path).path
        if parsed_path in ['/api/contact', '/contact']:
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            try:
                payload = json.loads(post_data.decode('utf-8'))
                name = payload.get('name', '').strip()
                email = payload.get('email', '').strip()
                message = payload.get('message', '').strip()

                if not name or not email or not message:
                    return self._send_response({"error": "All fields (name, email, message) are required."}, status=400)

                contact_entry = {
                    "id": len(CONTACT_MESSAGES) + 1,
                    "name": name,
                    "email": email,
                    "message": message
                }
                CONTACT_MESSAGES.append(contact_entry)
                print(f"[PORTFOLIO API] New message from {name} ({email}): {message}")

                self._send_response({
                    "success": True,
                    "delivered": False,
                    "message": "Your message was recorded in local memory only; email delivery is not configured.",
                    "entry": contact_entry
                })
            except Exception as e:
                self._send_response({"error": f"Invalid request body: {str(e)}"}, status=400)
        else:
            self._send_response({"error": "Endpoint not found"}, status=404)

def run(port=5000):
    server_address = ('', port)
    httpd = HTTPServer(server_address, PortfolioAPIHandler)
    print(f"[SUCCESS] Varun Choursiya Portfolio Python Backend running at http://localhost:{port}/")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping Python Backend API server...")
        httpd.server_close()

if __name__ == '__main__':
    run()

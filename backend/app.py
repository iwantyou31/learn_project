from flask import Flask, jsonify
from datetime import datetime

from flask_cors import CORS

app = Flask(__name__)

CORS(app)

@app.route('/')
def index():
    return jsonify({
        'status': 'ok',
        'message': 'API системы учета товаров',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

@app.route('/health')
def health():
    return jsonify({
        'status': 'healthy',
        'uptime': 'running'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
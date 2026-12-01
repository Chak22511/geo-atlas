from flask import Flask, render_template, request, redirect, url_for, session, jsonify
import sqlite3
import hashlib
import random
import string

app = Flask(__name__)
app.secret_key = 'super_secret_key_123'

# --- РАБОТА С БАЗОЙ ДАННЫХ ---
def get_db():
    conn = sqlite3.connect('geo_atlas.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with get_db() as conn:
        conn.execute('''CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE,
            password TEXT,
            role TEXT,
            class_code TEXT,
            xp INTEGER DEFAULT 0
        )''')
        conn.execute('''CREATE TABLE IF NOT EXISTS results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            score INTEGER,
            total INTEGER,
            test_type TEXT
        )''')

init_db()

def hash_pass(p):
    return hashlib.sha256(p.encode()).hexdigest()

# --- СТРАНИЦЫ (РОУТИНГ) ---

@app.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('menu'))
    return render_template('login.html')

@app.route('/login', methods=['POST'])
def login():
    name = request.form.get('name')
    password = hash_pass(request.form.get('password'))
    role = request.form.get('role')
   
    db = get_db()
    user = db.execute('SELECT * FROM users WHERE name = ?', (name,)).fetchone()
   
    # Если пользователь уже есть (вход)
    if user and user['password'] == password:
        session['user_id'] = user['id']
        session['name'] = user['name']
        session['role'] = user['role']
        session['class_code'] = user['class_code']
        return redirect(url_for('menu'))
   
    # Если пользователя нет (регистрация)
    if role == 'teacher':
        code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=5))
    else:
        code = request.form.get('class_code', 'PRO100').upper()

    db.execute('INSERT INTO users (name, password, role, class_code) VALUES (?, ?, ?, ?)',
               (name, password, role, code))
    db.commit()
   
    user = db.execute('SELECT * FROM users WHERE name = ?', (name,)).fetchone()
    session['user_id'] = user['id']
    session['name'] = user['name']
    session['role'] = user['role']
    session['class_code'] = user['class_code']
    return redirect(url_for('menu'))

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

@app.route('/menu')
def menu():
    if 'user_id' not in session:
        return redirect(url_for('index'))
    return render_template('menu.html', name=session['name'], role=session['role'])

@app.route('/reference')
def reference():
    if 'user_id' not in session:
        return redirect(url_for('index'))
    return render_template('reference.html')

@app.route('/profile')
def profile():
    if 'user_id' not in session:
        return redirect(url_for('index'))
    return render_template('profile.html')

# --- API ДЛЯ СОХРАНЕНИЯ РЕЗУЛЬТАТОВ ---
@app.route('/api/save_result', methods=['POST'])
def save_result():
    if 'user_id' not in session:
        return jsonify({"error": "Unauthorized"}), 401
    data = request.json
    db = get_db()
    db.execute('INSERT INTO results (user_id, score, total, test_type) VALUES (?, ?, ?, ?)',
               (session['user_id'], data['score'], data['total'], data['type']))
    db.execute('UPDATE users SET xp = xp + ? WHERE id = ?', (data['score'] * 10, session['user_id']))
    db.commit()
    return jsonify({"status": "ok"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
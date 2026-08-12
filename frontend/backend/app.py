from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

DATABASE = "database.db"


# -----------------------------
# DATABASE CONNECTION
# -----------------------------

def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# -----------------------------
# CREATE DATABASE TABLES
# -----------------------------

def create_tables():

    connection = get_db()
    cursor = connection.cursor()

    # Events table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            venue TEXT NOT NULL,
            seats INTEGER NOT NULL,
            description TEXT NOT NULL
        )
    """)

    # Registrations table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS registrations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            student_id TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            department TEXT NOT NULL,
            FOREIGN KEY (event_id) REFERENCES events(id)
        )
    """)

    connection.commit()

    connection.close()


# -----------------------------
# HOME API
# -----------------------------

@app.route("/")
def home():

    return jsonify({
        "message": "Online Event Registration System API is running!"
    })


# -----------------------------
# GET ALL EVENTS
# -----------------------------

@app.route("/api/events", methods=["GET"])
def get_events():

    connection = get_db()

    events = connection.execute(
        "SELECT * FROM events"
    ).fetchall()

    connection.close()

    return jsonify([
        dict(event)
        for event in events
    ])


# -----------------------------
# ADD EVENT
# -----------------------------

@app.route("/api/events", methods=["POST"])
def add_event():

    data = request.json

    required_fields = [
        "name",
        "category",
        "date",
        "time",
        "venue",
        "seats",
        "description"
    ]

    for field in required_fields:

        if field not in data:

            return jsonify({
                "error": f"{field} is required"
            }), 400


    connection = get_db()

    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO events
        (name, category, date, time, venue, seats, description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        data["name"],
        data["category"],
        data["date"],
        data["time"],
        data["venue"],
        data["seats"],
        data["description"]
    ))

    connection.commit()

    event_id = cursor.lastrowid

    connection.close()

    return jsonify({
        "message": "Event created successfully",
        "event_id": event_id
    }), 201


# -----------------------------
# REGISTER FOR EVENT
# -----------------------------

@app.route("/api/register", methods=["POST"])
def register():

    data = request.json

    required_fields = [
        "event_id",
        "name",
        "student_id",
        "email",
        "phone",
        "department"
    ]

    for field in required_fields:

        if field not in data:

            return jsonify({
                "error": f"{field} is required"
            }), 400


    connection = get_db()

    cursor = connection.cursor()


    # Check event

    event = cursor.execute(
        "SELECT * FROM events WHERE id = ?",
        (data["event_id"],)
    ).fetchone()


    if event is None:

        connection.close()

        return jsonify({
            "error": "Event not found"
        }), 404


    # Check duplicate registration

    existing = cursor.execute("""
        SELECT * FROM registrations
        WHERE event_id = ?
        AND student_id = ?
    """, (
        data["event_id"],
        data["student_id"]
    )).fetchone()


    if existing:

        connection.close()

        return jsonify({
            "error": "You are already registered for this event"
        }), 400


    # Check available seats

    registered_count = cursor.execute("""
        SELECT COUNT(*) AS total
        FROM registrations
        WHERE event_id = ?
    """, (
        data["event_id"],
    )).fetchone()["total"]


    if registered_count >= event["seats"]:

        connection.close()

        return jsonify({
            "error": "No seats available"
        }), 400


    # Save registration

    cursor.execute("""
        INSERT INTO registrations
        (
            event_id,
            name,
            student_id,
            email,
            phone,
            department
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        data["event_id"],
        data["name"],
        data["student_id"],
        data["email"],
        data["phone"],
        data["department"]
    ))


    connection.commit()

    registration_id = cursor.lastrowid

    connection.close()


    return jsonify({
        "message": "Registration successful",
        "registration_id": registration_id
    }), 201


# -----------------------------
# GET REGISTRATIONS
# -----------------------------

@app.route("/api/registrations", methods=["GET"])
def get_registrations():

    connection = get_db()

    registrations = connection.execute("""
        SELECT
            registrations.id,
            registrations.name,
            registrations.student_id,
            registrations.email,
            registrations.phone,
            registrations.department,
            events.name AS event_name,
            events.date,
            events.time,
            events.venue
        FROM registrations
        JOIN events
        ON registrations.event_id = events.id
    """).fetchall()

    connection.close()

    return jsonify([
        dict(registration)
        for registration in registrations
    ])


# -----------------------------
# ADMIN STATISTICS
# -----------------------------

@app.route("/api/admin/stats", methods=["GET"])
def admin_stats():

    connection = get_db()

    total_events = connection.execute(
        "SELECT COUNT(*) AS total FROM events"
    ).fetchone()["total"]


    total_registrations = connection.execute(
        "SELECT COUNT(*) AS total FROM registrations"
    ).fetchone()["total"]


    total_seats = connection.execute(
        "SELECT SUM(seats) AS total FROM events"
    ).fetchone()["total"]


    categories = connection.execute(
        "SELECT COUNT(DISTINCT category) AS total FROM events"
    ).fetchone()["total"]


    connection.close()


    return jsonify({
        "total_events": total_events,
        "total_registrations": total_registrations,
        "total_seats": total_seats or 0,
        "categories": categories
    })


# -----------------------------
# START SERVER
# -----------------------------

if __name__ == "__main__":

    create_tables()

    app.run(
        debug=True,
        port=5000
    )
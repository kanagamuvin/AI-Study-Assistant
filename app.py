
import os
import requests
from pathlib import Path
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

app = Flask(__name__)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

SYSTEM_INSTRUCTION = """
You are StudyBuddy, a friendly AI study assistant.
Answer in Tamil or English based on the student's language.
Explain concepts simply with examples.
Help with programming, maths, science and study tips.
"""

FAQ = {
    "hello": "Hello! I am StudyBuddy. How can I help you?",
    "hi": "Hi! What subject would you like to learn?",
    "what is python": "Python is a beginner-friendly programming language.",
    "what is html": "HTML is used to create web page structure."
}


def demo_answer(message):
    lower = message.lower().strip()

    for key, answer in FAQ.items():
        if key in lower:
            return answer

    return "Demo mode: Please configure your Gemini API key."


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()

    if not message:
        return jsonify({"reply": "Please type a question."}), 400

    if not GEMINI_API_KEY:
        return jsonify({
            "reply": demo_answer(message),
            "mode": "demo"
        })

    payload = {
        "systemInstruction": {
            "parts": [{"text": SYSTEM_INSTRUCTION}]
        },
        "contents": [
            {
                "role": "user",
                "parts": [{"text": message}]
            }
        ],
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 1200
        }
    }

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        + GEMINI_MODEL
        + ":generateContent"
    )

    try:
        response = requests.post(
            url,
            headers={
                "x-goog-api-key": GEMINI_API_KEY,
                "Content-Type": "application/json"
            },
            json=payload,
            timeout=35
        )

        if response.status_code != 200:
            print("GEMINI ERROR:", response.status_code, response.text)
            return jsonify({
                "reply": "Gemini API error. Check VS Code Terminal."
            }), 502

        result = response.json()

        reply = result["candidates"][0]["content"]["parts"][0]["text"]

        return jsonify({
            "reply": reply,
            "mode": "ai"
        })

    except requests.RequestException as e:
        print("CONNECTION ERROR:", str(e))
        return jsonify({
            "reply": "Internet connection problem."
        }), 502

    except (KeyError, IndexError, TypeError) as e:
        print("RESPONSE ERROR:", str(e))
        return jsonify({
            "reply": "Invalid response from Gemini."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)

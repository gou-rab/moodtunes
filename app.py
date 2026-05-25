import os, requests
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__, static_folder='static', template_folder='templates')

EMOTIONS = ["happy", "sad", "angry", "calm", "surprised", "neutral"]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/detect", methods=["POST"])
def detect():
    try:
        data = request.get_json()
        if not data or "image" not in data:
            return jsonify({"error": "No image provided"}), 400

        image_data = data["image"]
        if not image_data.startswith("data:"):
            image_data = f"data:image/jpeg;base64,{image_data}"

        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {os.getenv('GROQ_API_KEY')}",
                "Content-Type": "application/json"
            },
            json={
                "model": "meta-llama/llama-4-scout-17b-16e-instruct",
                "messages": [{
                    "role": "user",
                    "content": [
                        {
                            "type": "image_url",
                            "image_url": {"url": image_data}
                        },
                        {
                            "type": "text",
                            "text": """Look at the face in this image and detect the emotion.
Reply with ONLY one single word from this exact list:
happy, sad, angry, calm, surprised, neutral

No punctuation. No explanation. Just one word."""
                        }
                    ]
                }],
                "max_tokens": 10
            },
            timeout=30
        )

        result = response.json()

        if "error" in result:
            return jsonify({"error": result["error"].get("message", str(result["error"]))}), 400

        emotion = result["choices"][0]["message"]["content"].strip().lower()
        emotion = ''.join(c for c in emotion if c.isalpha())

        if emotion not in EMOTIONS:
            emotion = "neutral"

        return jsonify({"emotion": emotion})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/health")
def health():
    return jsonify({"status": "ok"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)

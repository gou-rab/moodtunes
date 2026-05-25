# 🎵 MoodTunes — Emotion Based Music Player

> Your face sets the vibe · মুখশ্রীই বলে দেয় মনের ভাষা।"

A Flask web application that uses **Groq AI Vision** to detect your facial emotion in real-time and plays matching music — in **English 🇬🇧** or **বাংলা 🇧🇩**.

![Python](https://img.shields.io/badge/Python-3.10+-blue?style=flat-square)
![Flask](https://img.shields.io/badge/Flask-3.1.0-green?style=flat-square)
![Groq AI](https://img.shields.io/badge/Groq-AI%20Vision-purple?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-orange?style=flat-square)

---

## ✨ Features

- 📷 **Live Camera Capture** — Point your face at the camera
- 🖼️ **Image Upload** — Upload any face photo
- 🤖 **AI Emotion Detection** — Powered by Groq + Llama 4 Vision
- 🎵 **Auto Music Playback** — Plays matching YouTube music instantly
- 🇬🇧 **English Music** — Embedded YouTube player
- 🇧🇩 **Bangla Music** — Song suggestions with YouTube search
- 🔄 **Next / Prev Song** — Skip through curated playlist
- 📋 **Session History** — Track all detected emotions
- 🎨 **Dark Nightclub UI** — Vinyl record animation + audio bars

---

## 🎭 Emotion → Music Mapping

| Emotion | 🇬🇧 English | 🇧🇩 বাংলা |
|---|---|---|
| 😊 Happy | Pharrell, Bruno Mars, Justin Timberlake | মন মাঝি রে, ভালোবাসা মানে |
| 😢 Sad | Adele, Passenger, Coldplay | রাত বিরাতে, সেই তুমি |
| 😠 Angry | Linkin Park, Imagine Dragons | অনিকেত প্রান্তর, বসে আছি |
| 😌 Calm | Marconi Union, Coldplay | একলা চলো রে, রবীন্দ্র সংগীত |
| 😲 Surprised | Imagine Dragons, OneRepublic | শাদা কালো, ফেরারি মন |
| 😐 Neutral | Lofi Girl Radio, Coldplay | ভুবন মাঝে আমি |

---

## 🗂️ Project Structure

```
moodtunes/
├── app.py                  ← Flask backend + Groq Vision API
├── requirements.txt        ← Python dependencies
├── Procfile                ← Render deployment config
├── .env.example            ← Environment variable template
├── .gitignore
├── README.md
├── templates/
│   └── index.html          ← Dark nightclub UI
└── static/
    ├── css/style.css       ← Vinyl + music player styling
    └── js/main.js          ← Camera, emotion, playlist logic
```

---

## ⚙️ Local Setup

### 1. Clone the repo
```bash
git clone https://github.com/gou-rab/moodtunes.git
cd moodtunes
```

### 2. Create virtual environment
```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Set up environment variables
```bash
cp .env.example .env
# Open .env and add your Groq API key
```

Your `.env` file:
```env
GROQ_API_KEY=gsk_your_actual_key_here
FLASK_ENV=development
```

### 5. Run the app
```bash
python app.py
```

Visit 👉 `http://localhost:5000`

---

## 🔑 Get Free Groq API Key

1. Go to 👉 [console.groq.com](https://console.groq.com)
2. Sign up free with Google
3. Click **API Keys** → **Create API Key**
4. Copy and paste into your `.env` file

---

## 🚀 Deploy on Render (Free)

1. Push code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your **gou-rab/moodtunes** GitHub repo
4. Fill settings:

| Field | Value |
|---|---|
| **Runtime** | Python 3 |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `gunicorn app:app --bind 0.0.0.0:$PORT --workers 2 --timeout 120` |
| **Instance Type** | Free |

5. Add environment variable:

| Key | Value |
|---|---|
| `GROQ_API_KEY` | `gsk_your_key_here` |

6. Click **Create Web Service** → wait 2-3 minutes ✅

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python + Flask |
| AI Vision | Groq + Llama 4 Scout Vision |
| Music | YouTube Embed + YouTube Search |
| Frontend | HTML5 + CSS3 + Vanilla JS |
| Font | Bebas Neue + Outfit + Space Mono |
| Deployment | Render |

---

## 📱 How to Use

1. Open the app in your browser
2. Select language — 🇬🇧 **English** or 🇧🇩 **বাংলা**
3. Click **Camera** → point your face → click **Detect Emotion**
   OR click **Upload Photo** → select a face photo
4. AI detects your emotion instantly
5. Matching music plays automatically 🎵
6. Use **Next ⏭** to skip to another song
7. Check **Session History** to see all detections

---

## 🔊 Sound Note

Browsers block autoplay sound by default. After the video loads, click the **🔊 unmute button** inside the player — it will remember your preference.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, open an issue first.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 👨‍💻 Author

**Gourab Bhadra** · [github.com/gou-rab](https://github.com/gou-rab)

---

*Built with ❤️ and Groq AI*

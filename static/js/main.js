/* ============================================================
   MoodTunes — Emotion Based Music Player
   Main Logic: Camera, Emotion Detection, Music Player
   ============================================================ */

(function () {
  "use strict";

  // ── Playlist ──
  // English: YouTube video IDs (confirmed)
  // Bangla: Song name + artist + YouTube search URL (opens in new tab)

  const PLAYLIST = {
    en: {
      happy: [
        { title: "Happy",              artist: "Pharrell Williams",   id: "ZbZSe6N_BXs" },
        { title: "Uptown Funk",        artist: "Bruno Mars",          id: "OPf0YbXqDm0" },
        { title: "Can't Stop the Feeling", artist: "Justin Timberlake", id: "ru0K8uYEZWw" },
      ],
      sad: [
        { title: "Someone Like You",   artist: "Adele",              id: "hLQl3WQQoQ0" },
        { title: "Let Her Go",         artist: "Passenger",          id: "RBumgq5yVrA" },
        { title: "Fix You",            artist: "Coldplay",           id: "k4V3Mo61fJM" },
      ],
      angry: [
        { title: "Numb",               artist: "Linkin Park",        id: "kXYiU_JCYtU" },
        { title: "Believer",           artist: "Imagine Dragons",    id: "5anLPw0Efmo" },
        { title: "In The End",         artist: "Linkin Park",        id: "eVTXPUF4Oz4" },
      ],
      calm: [
        { title: "Weightless",         artist: "Marconi Union",      id: "UfcAVejslrU" },
        { title: "Yellow",             artist: "Coldplay",           id: "yKNxeF4KMsY" },
        { title: "The Scientist",      artist: "Coldplay",           id: "RB-RcX5DS5A" },
      ],
      surprised: [
        { title: "Thunder",            artist: "Imagine Dragons",    id: "fKopy74weus" },
        { title: "Radioactive",        artist: "Imagine Dragons",    id: "ktvTqknDobU" },
        { title: "Counting Stars",     artist: "OneRepublic",        id: "hT_nvWreIhg" },
      ],
      neutral: [
        { title: "Lofi Hip Hop Radio", artist: "Lofi Girl",          id: "5qap5aO4i9A" },
        { title: "Clocks",             artist: "Coldplay",           id: "d020hcWA_Wg" },
        { title: "Yellow",             artist: "Coldplay",           id: "yKNxeF4KMsY" },
      ],
    },
    bn: {
      // Bangla songs: open YouTube search in new tab
      happy: [
        { title: "মন মাঝি রে",         artist: "হাবিব ওয়াহিদ",   search: "Mon Majhi Re Habib Wahid" },
        { title: "ভালোবাসা মানে",       artist: "ফুয়াদ",           search: "Bhalobasha Mane Fuad" },
        { title: "শোনো একটা মেয়ে",      artist: "তাহসান",           search: "Shono Ekta Meye Tahsan" },
      ],
      sad: [
        { title: "রাত বিরাতে",          artist: "আইয়ুব বাচ্চু",    search: "Raat Birate Ayub Bachchu" },
        { title: "সেই তুমি",            artist: "জেমস",             search: "Sei Tumi James Bangladesh" },
        { title: "বলো না",              artist: "হৃদয় খান",         search: "Bolo Na Hridoy Khan" },
      ],
      angry: [
        { title: "অনিকেত প্রান্তর",     artist: "আর্টসেল",          search: "Oniket Prantor Artcell" },
        { title: "বসে আছি",             artist: "ওয়ারফেজ",          search: "Boshe Achi Warfaze" },
        { title: "জল",                  artist: "ব্ল্যাক",           search: "Jol Black Bangladesh" },
      ],
      calm: [
        { title: "একলা চলো রে",         artist: "রবীন্দ্র সংগীত",   search: "Ekla Cholo Re Rabindra Sangeet" },
        { title: "আমার সোনার বাংলা",    artist: "রবীন্দ্রনাথ",      search: "Amar Sonar Bangla Rabindranath" },
        { title: "বৃষ্টি তোমাকে দিলাম", artist: "মিনার",             search: "Brishti Tomake Dilam Minar" },
      ],
      surprised: [
        { title: "শাদা কালো",           artist: "আর্টসেল",          search: "Shada Kalo Artcell" },
        { title: "ফেরারি মন",           artist: "হাবিব ওয়াহিদ",   search: "Ferari Mon Habib Wahid" },
        { title: "তোমাকে চাই",          artist: "ফুয়াদ",           search: "Tomake Chai Fuad" },
      ],
      neutral: [
        { title: "ভুবন মাঝে আমি",       artist: "জেমস",             search: "Bhuban Majhe Ami James Bangladesh" },
        { title: "আমি বৃষ্টির কাছ থেকে", artist: "মিনার",             search: "Ami Brishti Minar Rahman" },
        { title: "কেন পিরিতি বাড়াইলারে", artist: "লোক সংগীত",       search: "Keno Piriti Baraila Folk Bangla" },
      ],
    },
  };

  const EMOTION_META = {
    happy:     { emoji: "😊", color: "#fbbf24", label: "HAPPY",     desc: "You look joyful! Here's some upbeat music 🎉" },
    sad:       { emoji: "😢", color: "#60a5fa", label: "SAD",       desc: "Feeling down? Music can help 💙" },
    angry:     { emoji: "😠", color: "#f87171", label: "ANGRY",     desc: "Let it out with some intense tracks 🔥" },
    calm:      { emoji: "😌", color: "#4ade80", label: "CALM",      desc: "Zen mode on. Soothing sounds for you 🌿" },
    surprised: { emoji: "😲", color: "#a78bfa", label: "SURPRISED", desc: "Whoa! Energetic music incoming ⚡" },
    neutral:   { emoji: "😐", color: "#94a3b8", label: "NEUTRAL",   desc: "Just chilling? Here's some ambient music 🎵" },
  };

  // ── DOM ──
  const videoFeed     = document.getElementById("videoFeed");
  const captureCanvas = document.getElementById("captureCanvas");
  const camPlaceholder= document.getElementById("camPlaceholder");
  const previewImg    = document.getElementById("previewImg");
  const btnCamera     = document.getElementById("btnCamera");
  const btnDetect     = document.getElementById("btnDetect");
  const fileInput     = document.getElementById("fileInput");
  const statusDot     = document.getElementById("statusDot");
  const statusText    = document.getElementById("statusText");
  const loadingOverlay= document.getElementById("loadingOverlay");
  const vinyl         = document.getElementById("vinyl");
  const emotionEmoji  = document.getElementById("emotionEmoji");
  const emotionLabel  = document.getElementById("emotionLabel");
  const emotionDesc   = document.getElementById("emotionDesc");
  const emotionBadge  = document.getElementById("emotionBadge");
  const songTitle     = document.getElementById("songTitle");
  const songArtist    = document.getElementById("songArtist");
  const ytPlayer      = document.getElementById("ytPlayer");
  const ytPlaceholder = document.getElementById("ytPlaceholder");
  const bnFallback    = document.getElementById("bnFallback");
  const bnSongName    = document.getElementById("bnSongName");
  const bnArtistName  = document.getElementById("bnArtistName");
  const btnYTSearch   = document.getElementById("btnYTSearch");
  const historyList   = document.getElementById("historyList");
  const bars          = document.querySelectorAll(".bar");

  // ── State ──
  let stream       = null;
  let isCameraOn   = false;
  let uploadedData = null;
  let selectedLang = "en";
  let currentEmotion = null;
  let currentSongs   = [];
  let currentSongIdx = 0;

  // ── Language Toggle ──
  window.setLang = function (lang) {
    selectedLang = lang;
    document.getElementById("btnEN").classList.toggle("active", lang === "en");
    document.getElementById("btnBN").classList.toggle("active", lang === "bn");
    setStatus(lang === "en" ? "Language: English 🇬🇧" : "ভাষা: বাংলা 🇧🇩");
    if (currentEmotion) loadSongsForEmotion(currentEmotion);
  };

  // ── Status ──
  function setStatus(text, type = "idle") {
    statusText.textContent = text;
    statusDot.className = "status-dot" + (type !== "idle" ? " " + type : "");
  }

  function showLoading() { loadingOverlay.classList.add("active"); loadingOverlay.setAttribute("aria-hidden","false"); }
  function hideLoading() { loadingOverlay.classList.remove("active"); loadingOverlay.setAttribute("aria-hidden","true"); }

  // ── Camera ──
  btnCamera.addEventListener("click", async () => {
    if (isCameraOn) stopCamera(); else await startCamera();
  });

  async function startCamera() {
    try {
      setStatus("Requesting camera…", "loading");
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      videoFeed.srcObject = stream;
      videoFeed.style.display = "block";
      previewImg.style.display = "none";
      camPlaceholder.style.display = "none";
      isCameraOn = true;
      btnCamera.textContent = "✕ Stop Camera";
      btnDetect.disabled = false;
      uploadedData = null;
      setStatus("Camera active — click Detect Emotion", "success");
    } catch (err) {
      setStatus("Camera access denied", "error");
    }
  }

  function stopCamera() {
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null;
    videoFeed.style.display = "none";
    camPlaceholder.style.display = "flex";
    isCameraOn = false;
    btnCamera.textContent = "◎ Camera";
    if (!uploadedData) btnDetect.disabled = true;
    setStatus("Camera stopped");
  }

  // ── Detect Button ──
  btnDetect.addEventListener("click", () => {
    if (uploadedData) { detectEmotion(uploadedData); return; }
    if (!isCameraOn) return;
    captureCanvas.width  = videoFeed.videoWidth  || 640;
    captureCanvas.height = videoFeed.videoHeight || 480;
    captureCanvas.getContext("2d").drawImage(videoFeed, 0, 0);
    const dataURL = captureCanvas.toDataURL("image/jpeg", 0.85);
    previewImg.src = dataURL;
    previewImg.style.display = "block";
    videoFeed.style.display  = "none";
    detectEmotion(dataURL);
  });

  // ── File Upload ──
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedData = ev.target.result;
      previewImg.src = uploadedData;
      previewImg.style.display = "block";
      camPlaceholder.style.display = "none";
      videoFeed.style.display = "none";
      btnDetect.disabled = false;
      setStatus("Photo uploaded — click Detect Emotion", "success");
    };
    reader.readAsDataURL(file);
  });

  // ── Detect Emotion ──
  async function detectEmotion(imageData) {
    showLoading();
    setStatus("Analyzing your emotion…", "loading");
    stopBars();

    try {
      const res = await fetch("/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageData }),
      });
      const data = await res.json();

      if (!res.ok || data.error) throw new Error(data.error || "Detection failed");

      currentEmotion = data.emotion;
      applyEmotion(currentEmotion);
      loadSongsForEmotion(currentEmotion);
      addToHistory(currentEmotion);
      setStatus(`Emotion detected: ${currentEmotion.toUpperCase()} ✓`, "success");

    } catch (err) {
      setStatus("Error: " + err.message, "error");
    } finally {
      hideLoading();
    }
  }

  // ── Apply Emotion UI ──
  function applyEmotion(emotion) {
    const meta = EMOTION_META[emotion] || EMOTION_META.neutral;
    emotionEmoji.textContent = meta.emoji;
    emotionLabel.textContent = meta.label;
    emotionDesc.textContent  = meta.desc;
    emotionBadge.style.borderColor = meta.color + "66";
    startBars();
  }

  // ── Load Songs ──
  function loadSongsForEmotion(emotion) {
    currentSongs   = PLAYLIST[selectedLang][emotion] || PLAYLIST[selectedLang].neutral;
    currentSongIdx = Math.floor(Math.random() * currentSongs.length);
    playSong(currentSongIdx);
  }

  function playSong(idx) {
    const song = currentSongs[idx];
    if (!song) return;

    songTitle.textContent  = song.title;
    songArtist.textContent = song.artist || "—";

    if (selectedLang === "en" && song.id) {
      // English: embed YouTube
      ytPlaceholder.style.display = "none";
      bnFallback.style.display    = "none";
      ytPlayer.style.display      = "block";
      ytPlayer.src = `https://www.youtube-nocookie.com/embed/${song.id}?autoplay=1&mute=0&modestbranding=1&rel=0`;
      vinyl.classList.add("playing");
      startBars();
    } else if (selectedLang === "bn" && song.search) {
      // Bangla: search fallback
      ytPlayer.style.display      = "none";
      ytPlaceholder.style.display = "none";
      bnFallback.style.display    = "flex";
      bnSongName.textContent      = song.title;
      bnArtistName.textContent    = song.artist;
      btnYTSearch.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(song.search)}`;
      vinyl.classList.add("playing");
      startBars();
    }
  }

  // ── Prev / Next ──
  window.prevSong = function () {
    currentSongIdx = (currentSongIdx - 1 + currentSongs.length) % currentSongs.length;
    playSong(currentSongIdx);
  };

  window.nextSong = function () {
    currentSongIdx = (currentSongIdx + 1) % currentSongs.length;
    playSong(currentSongIdx);
  };

  // ── Audio Bars ──
  function startBars() {
    bars.forEach(b => b.classList.add("active"));
  }
  function stopBars() {
    bars.forEach(b => b.classList.remove("active"));
  }

  // ── History ──
  function addToHistory(emotion) {
    const meta = EMOTION_META[emotion] || EMOTION_META.neutral;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const song = currentSongs[currentSongIdx];

    if (historyList.querySelector(".muted")) historyList.innerHTML = "";

    const item = document.createElement("div");
    item.className = "history-item";
    item.innerHTML = `
      <span class="h-emoji">${meta.emoji}</span>
      <div class="h-info">
        <div class="h-emotion">${meta.label}</div>
        <div class="h-song">${song ? song.title + " · " + song.artist : "—"}</div>
      </div>
      <span class="h-time">${time}</span>
    `;
    historyList.prepend(item);
    while (historyList.children.length > 8) historyList.removeChild(historyList.lastChild);
  }

  // ── Init ──
  document.querySelector(".btn-capture.upload").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); }
  });

  setStatus("Ready — activate camera or upload a photo");
})();

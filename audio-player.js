// Audio Player for Murattal Al-Quran
class AudioPlayer {
  constructor() {
    console.log("AudioPlayer: constructor called");
    this.audio = new Audio();
    this.currentTrackIndex = 0;
    this.isPlaying = false;
    this.isShuffled = false;
    this.isRepeated = false;
    this.volume = 0.7;

    // Initialize elements
    this.initializeElements();
    this.setupEventListeners();
    this.loadPlaylist();
    this.loadTrack(0);
  }

  initializeElements() {
    this.playBtn = document.getElementById("play-btn");
    this.prevBtn = document.getElementById("prev-btn");
    this.nextBtn = document.getElementById("next-btn");
    this.shuffleBtn = document.getElementById("shuffle-btn");
    this.repeatBtn = document.getElementById("repeat-btn");

    this.audioTitle = document.getElementById("audio-title");
    this.audioArtist = document.getElementById("audio-artist");
    this.audioCover = document.getElementById("audio-cover");

    this.currentTimeEl = document.getElementById("current-time");
    this.durationEl = document.getElementById("duration");
    this.progressFill = document.getElementById("progress-fill");
    this.progressBar = document.querySelector(".progress-bar");

    this.volumeIcon = document.getElementById("volume-icon");
    this.volumeFill = document.getElementById("volume-fill");
    this.volumeBar = document.querySelector(".volume-bar");

    this.playlistItems = document.getElementById("playlist-items");
  }

  setupEventListeners() {
    // Play/Pause button
    this.playBtn.addEventListener("click", () => this.togglePlay());

    // Previous/Next buttons
    this.prevBtn.addEventListener("click", () => this.prevTrack());
    this.nextBtn.addEventListener("click", () => this.nextTrack());

    // Shuffle and Repeat buttons
    this.shuffleBtn.addEventListener("click", () => this.toggleShuffle());
    this.repeatBtn.addEventListener("click", () => this.toggleRepeat());

    // Progress bar
    this.progressBar.addEventListener("click", (e) => this.seek(e));

    // Volume control
    this.volumeBar.addEventListener("click", (e) => this.setVolume(e));

    // Audio events
    this.audio.addEventListener("timeupdate", () => this.updateProgress());
    this.audio.addEventListener("loadedmetadata", () => this.updateDuration());
    this.audio.addEventListener("ended", () => this.onTrackEnd());
    this.audio.addEventListener("play", () => this.onPlay());
    this.audio.addEventListener("pause", () => this.onPause());

    // Volume
    this.audio.volume = this.volume;
    this.updateVolumeDisplay();
  }

  loadPlaylist() {
    // Sample playlist - replace with actual audio files
    this.playlist = [
      {
        title: "Al-Fatihah",
        artist: "Qari Muhammad Taha Al Junayd",
        src: "Murratal/Q.S Al-Fatihah (Muhammad Taha Al Junaid).mp3",
        cover: "assets/image/Muhammad Thaha.jpeg",
      },
      {
        title: "Q.S Ghafir 1-58",
        artist: "Qari Salman Al Utaybi",
        src: "Murratal/Q.S Ghafir 1-58 (Salman Al Utaybi).mp3",
        cover: "assets/image/Salman al utaybi.jpeg",
      },
      {
        title: "Q.S Al-Furqan",
        artist: "Qari Ibrahim Idris",
        src: "Murratal/Q.S Al-Furqan 61 - 77 (Ibrahim Idris).mp3",
        cover: "assets/image/Ibrahim idris.jpeg",
      },
      {
        title: "Q.S Al-Araf 40-47",
        artist: "Qari Ziyad Patel",
        src: "Murratal/Q.S Al-Araf 40-47 (Ziyad Patel).mp3",
        cover: "assets/image/Ziyad Patel.jpeg",
      },
      {
        title: "An Najm",
        artist: "Qari Salah Musally",
        src: "Murratal/Q.S An Najm (Salah Musally).mp3",
        cover: "assets/image/Salah Musally.jpeg",
      },
    ];

    this.renderPlaylist();
  }

  renderPlaylist() {
    this.playlistItems.innerHTML = "";

    this.playlist.forEach((track, index) => {
      const item = document.createElement("div");
      item.className = `playlist-item ${
        index === this.currentTrackIndex ? "active" : ""
      }`;
      item.innerHTML = `
        <div class="playlist-info">
          <span class="playlist-title">${track.title}</span>
          <span class="playlist-artist">${track.artist}</span>
        </div>
        <div class="playlist-duration">3:24</div>
      `;

      item.addEventListener("click", () => this.loadTrack(index));
      this.playlistItems.appendChild(item);
    });
  }

  loadTrack(index) {
    console.log("AudioPlayer: loadTrack called with index", index);
    if (index < 0 || index >= this.playlist.length) return;

    this.currentTrackIndex = index;
    const track = this.playlist[index];

    this.audio.src = track.src;
    this.audioTitle.textContent = track.title;
    this.audioArtist.textContent = track.artist;
    this.audioCover.src = track.cover;

    this.updatePlaylistActive();

    // Reset progress
    this.progressFill.style.width = "0%";
    this.currentTimeEl.textContent = "0:00";
  }

  updatePlaylistActive() {
    const items = this.playlistItems.querySelectorAll(".playlist-item");
    items.forEach((item, index) => {
      item.classList.toggle("active", index === this.currentTrackIndex);
    });
  }

  togglePlay() {
    console.log("AudioPlayer: togglePlay called, isPlaying =", this.isPlaying);
    if (this.isPlaying) {
      this.audio.pause();
    } else {
      this.audio.play();
    }
  }

  prevTrack() {
    let newIndex = this.currentTrackIndex - 1;
    if (newIndex < 0) {
      newIndex = this.playlist.length - 1;
    }
    this.loadTrack(newIndex);
    if (this.isPlaying) {
      this.audio.play();
    }
  }

  nextTrack() {
    let newIndex;
    if (this.isShuffled) {
      newIndex = Math.floor(Math.random() * this.playlist.length);
    } else {
      newIndex = (this.currentTrackIndex + 1) % this.playlist.length;
    }
    this.loadTrack(newIndex);
    if (this.isPlaying) {
      this.audio.play();
    }
  }

  toggleShuffle() {
    this.isShuffled = !this.isShuffled;
    this.shuffleBtn.classList.toggle("active", this.isShuffled);
  }

  toggleRepeat() {
    this.isRepeated = !this.isRepeated;
    this.repeatBtn.classList.toggle("active", this.isRepeated);
  }

  seek(e) {
    const rect = this.progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const time = percent * this.audio.duration;

    this.audio.currentTime = time;
    this.updateProgress();
  }

  setVolume(e) {
    const rect = this.volumeBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    this.volume = Math.max(0, Math.min(1, percent));

    this.audio.volume = this.volume;
    this.updateVolumeDisplay();
  }

  updateProgress() {
    if (this.audio.duration) {
      const percent = (this.audio.currentTime / this.audio.duration) * 100;
      this.progressFill.style.width = `${percent}%`;
      this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
    }
  }

  updateDuration() {
    this.durationEl.textContent = this.formatTime(this.audio.duration);
  }

  updateVolumeDisplay() {
    this.volumeFill.style.width = `${this.volume * 100}%`;

    if (this.volume === 0) {
      this.volumeIcon.className = "bx bx-volume-mute";
    } else if (this.volume < 0.5) {
      this.volumeIcon.className = "bx bx-volume-low";
    } else {
      this.volumeIcon.className = "bx bx-volume-full";
    }
  }

  onTrackEnd() {
    if (this.isRepeated) {
      this.audio.currentTime = 0;
      this.audio.play();
    } else {
      this.nextTrack();
    }
  }

  onPlay() {
    this.isPlaying = true;
    this.playBtn.innerHTML = '<i class="bx bx-pause"></i>';
    this.playBtn.classList.add("playing");
  }

  onPause() {
    this.isPlaying = false;
    this.playBtn.innerHTML = '<i class="bx bx-play"></i>';
    this.playBtn.classList.remove("playing");
  }

  formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }
}

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (!window.audioPlayer) return;

  switch (e.code) {
    case "Space":
      e.preventDefault();
      window.audioPlayer.togglePlay();
      break;
    case "ArrowLeft":
      if (e.ctrlKey) {
        e.preventDefault();
        window.audioPlayer.prevTrack();
      }
      break;
    case "ArrowRight":
      if (e.ctrlKey) {
        e.preventDefault();
        window.audioPlayer.nextTrack();
      }
      break;
  }
});

// Initialize audio player when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.audioPlayer = new AudioPlayer();
});

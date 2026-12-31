/* ==========================================================================
   LISTA DE MÚSICAS (Adicione os novos arquivos MP3 da pasta "audio/" aqui)
   ========================================================================== */
const tracks = [
  {
    title: "Someone you loved",
    artist: "Lewis Capaldi",
    file: "audio/someone-you-loved.mp3"
  },
  {
    title: "Thinking out load",
    artist: "Ed Sheeran",
    file: "audio/ed-sheeran-thinking-out-load.mp3"
  },
   {
    title: "A thousand years",
    artist: "Christina Perri",
    file: "audio/a-thousand-years-christina-perri.mp3"
  },
    {
    title: "Ordinary",
    artist: "Alex Warren",
    file: "audio/alex-warren-ordinary.mp3"
   },
 {
    title: "How long will i love you",
    artist: "Ellie Goulding",
    file: "audio/ellie-goulding-how-long-will-i-love-you.mp3"
   },
  {
    title: "Jesus meu esposo",
    artist: "Colo de Deus",
    file: "audio/colo-de-Deus-Jesus-meu-esposo.mp3"
  },
  {
    title: "Jesus meu esposo (Instrumental)",
    artist: "Colo de Deus",
    file: "audio/colo-de-Deus-Jesus-meu-esposo.mp3"
  },
  {
    title: "Instrumental violino",
    artist: "Instrumental",
    file: "audio/instrumental-violino.mp3"
  },
   {
    title: "Divenire",
    artist: "Einaudi",
    file: "audio/einaudi-divenire.mp3"
   },
   {
    title: "Hallelujah",
    artist: "Instrumental",
    file: "audio/ellie-goulding-how-long-will-i-love-you.mp3"
   } 
];

const audioPlayer = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const currentTitleEl = document.getElementById("currentTitle");
const currentArtistEl = document.getElementById("currentArtist");
const playlistEl = document.getElementById("playlist");
const musicDisc = document.getElementById("musicDisc");

let currentTrackIndex = 0;

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function renderPlaylist() {
  playlistEl.innerHTML = "";

  tracks.forEach((track, index) => {
    const li = document.createElement("li");
    li.className = `playlist-item ${index === currentTrackIndex ? "active" : ""}`;
    li.innerHTML = `
      <div class="item-left">
        <div class="item-index">${index + 1}</div>
        <div class="item-texts">
          <span class="item-title">${track.title}</span>
          <span class="item-artist">${track.artist}</span>
        </div>
      </div>
      <i class="fa-solid ${index === currentTrackIndex && !audioPlayer.paused ? "fa-pause" : "fa-play"} item-icon"></i>
    `;

    li.addEventListener("click", () => {
      if (currentTrackIndex === index) {
        togglePlay();
      } else {
        loadTrack(index, true);
      }
    });

    playlistEl.appendChild(li);
  });
}

function loadTrack(index, autoPlay = false) {
  if (!tracks.length) return;
  currentTrackIndex = index;
  const track = tracks[currentTrackIndex];

  audioPlayer.src = track.file;
  currentTitleEl.textContent = track.title;
  currentArtistEl.textContent = track.artist;
  progressBar.value = 0;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";

  if (autoPlay) {
    audioPlayer.play().catch((err) => {
      console.error("Erro ao reproduzir:", err);
      alert(`Não foi possível tocar "${track.file}". Verifique se o arquivo está dentro da pasta audio/.`);
    });
  }

  updatePlayState();
}

function togglePlay() {
  if (!audioPlayer.src) {
    loadTrack(currentTrackIndex, true);
    return;
  }

  if (audioPlayer.paused) {
    audioPlayer.play().catch((err) => {
      console.error("Erro ao reproduzir:", err);
      alert(`Não foi possível tocar "${tracks[currentTrackIndex].file}". Verifique se o arquivo está na pasta audio/.`);
    });
  } else {
    audioPlayer.pause();
  }
}

function updatePlayState() {
  const icon = playPauseBtn.querySelector("i");
  if (!audioPlayer.paused) {
    icon.className = "fa-solid fa-pause";
    musicDisc.classList.add("playing");
  } else {
    icon.className = "fa-solid fa-play";
    musicDisc.classList.remove("playing");
  }
  renderPlaylist();
}

function nextTrack() {
  const nextIndex = (currentTrackIndex + 1) % tracks.length;
  loadTrack(nextIndex, true);
}

function prevTrack() {
  const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(prevIndex, true);
}

// Eventos
playPauseBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);

audioPlayer.addEventListener("play", updatePlayState);
audioPlayer.addEventListener("pause", updatePlayState);
audioPlayer.addEventListener("ended", nextTrack);

audioPlayer.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
  if (audioPlayer.duration) {
    progressBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  }
});

progressBar.addEventListener("input", () => {
  if (audioPlayer.duration) {
    audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
  }
});

// Inicializa com a primeira música carregada (sem autoplay bloqueado)
loadTrack(0, false);

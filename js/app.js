// js/app.js
// Catálogo de 15 videos (13 Monumentos históricos + 2 Podcasts filosóficos)
const VIDEOS_DATA = [
  {
    id: "orPBSJPzPj0",
    titulo: "Faro de Conchupata",
    autor: "Daira Medieta",
    categoria: "Monumentos históricos",
    youtubeId: "orPBSJPzPj0"
  },
  {
    id: "vQ-aBWctV48",
    titulo: "Monumento Histórico 02",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "vQ-aBWctV48"
  },
  {
    id: "kDr9rhifyCI",
    titulo: "Monumento Histórico 03",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "kDr9rhifyCI"
  },
  {
    id: "qWWoimPHAEE",
    titulo: "Monumento Histórico 04",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "qWWoimPHAEE"
  },
  {
    id: "hDzfyFEZroA",
    titulo: "Monumento Histórico 05",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "hDzfyFEZroA"
  },
  {
    id: "0I7i1bI65fk",
    titulo: "Monumento Histórico 06",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "0I7i1bI65fk"
  },
  {
    id: "1AmsIO8GZaI",
    titulo: "Monumento Histórico 07",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "1AmsIO8GZaI"
  },
  {
    id: "RtWBiiaY8bo",
    titulo: "Monumento Histórico 08",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "RtWBiiaY8bo"
  },
  {
    id: "xvtcwlh4z5Q",
    titulo: "Monumento Histórico 09",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "xvtcwlh4z5Q"
  },
  {
    id: "NEngCoo7YT8",
    titulo: "Monumento Histórico 10",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "NEngCoo7YT8"
  },
  {
    id: "E2PmV89-KUU",
    titulo: "Monumento Histórico 11",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "E2PmV89-KUU"
  },
  {
    id: "9JAURoOI-MY",
    titulo: "Monumento Histórico 12",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "9JAURoOI-MY"
  },
  {
    id: "1PprLGyVfXE",
    titulo: "Monumento Histórico 13",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Monumentos históricos",
    youtubeId: "1PprLGyVfXE"
  },
  {
    id: "ZaTyBn5UX8Q",
    titulo: "Podcast Filosófico 01",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Podcast filosófico",
    youtubeId: "ZaTyBn5UX8Q"
  },
  {
    id: "4mSnCednAb8",
    titulo: "Podcast Filosófico 02",
    autor: "Estudiante 5.º Secundaria",
    categoria: "Podcast filosófico",
    youtubeId: "4mSnCednAb8"
  }
];

const LOCAL_VOTES_KEY = "uevm3_votos_backup_v1";
const VOTED_PREFIX = "uevm3_ya_voto_";
const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("uevm3_votos_channel") : null;

let votosState = {};
let activeFilter = "all";
let useFirebase = false;
let dbRef = null;
let authRef = null;

// Elementos del DOM
const videosGrid = document.getElementById("videosGrid");
const totalVotesText = document.getElementById("totalVotesText");
const leaderText = document.getElementById("leaderText");
const statusBanner = document.getElementById("statusBanner");

function getLocalVotes() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_VOTES_KEY)) || {};
  } catch {
    return {};
  }
}

function saveLocalVotes(map) {
  localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(map));
  if (channel) {
    channel.postMessage({ type: "votes-updated", votos: map });
  }
}

function hasUserVoted(videoId) {
  return localStorage.getItem(`${VOTED_PREFIX}${videoId}`) === "true";
}

function markUserVoted(videoId) {
  localStorage.setItem(`${VOTED_PREFIX}${videoId}`, "true");
}

function updateCategoryCounts() {
  const monumentos = VIDEOS_DATA.filter((v) => v.categoria === "Monumentos históricos").length;
  const podcasts = VIDEOS_DATA.filter((v) => v.categoria === "Podcast filosófico").length;
  document.getElementById("countAll").textContent = VIDEOS_DATA.length;
  document.getElementById("countMonumentos").textContent = monumentos;
  document.getElementById("countPodcast").textContent = podcasts;
}

function renderCards() {
  const filteredVideos =
    activeFilter === "all"
      ? VIDEOS_DATA
      : VIDEOS_DATA.filter((video) => video.categoria === activeFilter);

  videosGrid.innerHTML = filteredVideos
    .map((video) => {
      const voted = hasUserVoted(video.id);
      const isPodcast = video.categoria === "Podcast filosófico";

      return `
        <article class="video-card" data-id="${video.id}">
          <div class="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/${video.youtubeId}"
              title="${escapeHtml(video.titulo)} — ${escapeHtml(video.autor)}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy">
            </iframe>
          </div>

          <div class="card-meta">
            <span class="category-tag ${isPodcast ? "is-podcast" : ""}">
              ${escapeHtml(video.categoria)}
            </span>
            <h2 class="video-title">${escapeHtml(video.titulo)}</h2>
            <p class="video-author">Autoría: ${escapeHtml(video.autor)}</p>
          </div>

          <div class="vote-panel">
            <div class="vote-row">
              <button
                type="button"
                class="vote-btn"
                data-vote-id="${video.id}"
                aria-label="Votar por ${escapeHtml(video.titulo)}"
                ${voted ? "disabled" : ""}
              >
                ${voted ? "✓ Ya votaste" : "❤️ Votar"}
              </button>
              <span id="count-${video.id}" class="vote-count">❤️ 0 votos</span>
            </div>

            <div class="progress-container">
              <div class="progress-labels">
                <span>Participación en votación</span>
                <span id="pct-${video.id}">0%</span>
              </div>
              <div class="progress-track">
                <div id="bar-${video.id}" class="progress-fill" style="width: 0%;"></div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Vincular eventos de voto
  videosGrid.querySelectorAll(".vote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const videoId = btn.getAttribute("data-vote-id");
      handleVote(videoId);
    });
  });

  refreshVoteUI();
}

function refreshVoteUI() {
  const totalVotes = VIDEOS_DATA.reduce((acc, v) => acc + (Number(votosState[v.id]) || 0), 0);
  totalVotesText.textContent = `Total de votos: ${totalVotes}`;

  let topVideo = null;
  let maxVotes = 0;

  VIDEOS_DATA.forEach((video) => {
    const count = Number(votosState[video.id]) || 0;
    if (count > maxVotes) {
      maxVotes = count;
      topVideo = video;
    }

    const pct = totalVotes > 0 ? ((count / totalVotes) * 100).toFixed(1) : "0.0";
    const pctDisplay = Number(pct) % 1 === 0 ? `${parseInt(pct, 10)}%` : `${pct}%`;

    const countEl = document.getElementById(`count-${video.id}`);
    const pctEl = document.getElementById(`pct-${video.id}`);
    const barEl = document.getElementById(`bar-${video.id}`);
    const btnEl = document.querySelector(`.vote-btn[data-vote-id="${video.id}"]`);

    if (countEl) {
      countEl.textContent = `❤️ ${count} ${count === 1 ? "voto" : "votos"}`;
    }
    if (pctEl) {
      pctEl.textContent = pctDisplay;
    }
    if (barEl) {
      barEl.style.width = `${totalVotes > 0 ? (count / totalVotes) * 100 : 0}%`;
    }
    if (btnEl && hasUserVoted(video.id)) {
      btnEl.disabled = true;
      btnEl.textContent = "✓ Ya votaste";
    }
  });

  if (topVideo && maxVotes > 0) {
    leaderText.textContent = `Líder: ${topVideo.titulo} (${maxVotes})`;
  } else {
    leaderText.textContent = "Líder: Sin votos aún";
  }
}

async function handleVote(videoId) {
  if (hasUserVoted(videoId)) return;

  const btnEl = document.querySelector(`.vote-btn[data-vote-id="${videoId}"]`);
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = "Registrando...";
  }

  if (useFirebase && dbRef) {
    try {
      if (authRef && !authRef.currentUser) {
        await authRef.signInAnonymously();
      }
      const videoVoteRef = dbRef.child(`votos/${videoId}`);
      await videoVoteRef.transaction((current) => (Number(current) || 0) + 1);
      markUserVoted(videoId);
      refreshVoteUI();
      return;
    } catch (err) {
      console.warn("Error al votar en Firebase, usando respaldo local:", err);
      setStatus("Votación no disponible en nube (modo local activo)", true);
    }
  }

  // Respaldo local + sincronización entre pestañas
  const currentMap = getLocalVotes();
  currentMap[videoId] = (Number(currentMap[videoId]) || 0) + 1;
  saveLocalVotes(currentMap);
  markUserVoted(videoId);
  votosState = currentMap;
  refreshVoteUI();
}

function setStatus(message, isWarning = false) {
  statusBanner.textContent = message;
  statusBanner.classList.toggle("is-warning", isWarning);
}

function initVotingBackend() {
  const hasFirebaseGlobal =
    typeof window.firebase !== "undefined" &&
    !window.__FIREBASE_CONFIG_MISSING__ &&
    window.firebase.apps &&
    window.firebase.apps.length > 0;

  if (hasFirebaseGlobal) {
    try {
      dbRef = window.firebase.database().ref();
      authRef = window.firebase.auth();
      useFirebase = true;

      authRef
        .signInAnonymously()
        .then(() => {
          setStatus("En vivo • Firebase Realtime Database + Auth Anónima");
        })
        .catch(() => {
          setStatus("En vivo • Firebase conectado (verifica Anonymous Auth)", true);
        });

      dbRef.child("votos").on(
        "value",
        (snapshot) => {
          votosState = snapshot.val() || {};
          saveLocalVotes(votosState);
          refreshVoteUI();
        },
        (error) => {
          console.error("Error leyendo votos de Firebase:", error);
          setStatus("Votación no disponible", true);
        }
      );
      return;
    } catch (error) {
      console.error("Fallo inicializando Firebase:", error);
    }
  }

  // Modo sin credenciales de Firebase configuradas aún
  votosState = getLocalVotes();
  setStatus("Modo local activo • Configura js/firebase-config.js para nube global", true);
  refreshVoteUI();

  if (channel) {
    channel.onmessage = (event) => {
      if (event.data && event.data.type === "votes-updated") {
        votosState = event.data.votos || {};
        refreshVoteUI();
      }
    };
  }

  window.addEventListener("storage", (event) => {
    if (event.key === LOCAL_VOTES_KEY) {
      votosState = getLocalVotes();
      refreshVoteUI();
    }
  });
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.getAttribute("data-filter");
      renderCards();
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Arranque de la aplicación
updateCategoryCounts();
initFilters();
renderCards();
initVotingBackend();
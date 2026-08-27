/**
 * ==========================================================================
 * MUSIQA PORTALI - DUNYODAGI BARCHA MUSIQALAR UCHUN ASOSIY DASTUR
 * HTML5, CSS3, Vanilla JS
 * ==========================================================================
 */

// KATTA STANDART BAZA (O'ZBEK VA JAHON XITLARI)
const SONG_CATALOG = [
  // O'ZBEKCHA XITLAR
  { id: "uz_1", title: "O'zbekistonlik", artist: "Konsta", genre: "O'zbek Rap", cat: "uzbek", duration: "3:12", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Konsta Ozbekistonlik" },
  { id: "uz_2", title: "Asragin meni", artist: "Konsta & Sevara Nazarkhan", genre: "O'zbek Pop", cat: "uzbek", duration: "3:52", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Konsta Sevara Nazarkhan Asragin meni" },
  { id: "uz_3", title: "Qaddi baland", artist: "Jahongir Otajonov", genre: "O'zbek Pop", cat: "uzbek", duration: "4:15", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Jahongir Otajonov Qaddi baland" },
  { id: "uz_4", title: "Kerak emas", artist: "Tohir Sodiqov (Bolalar)", genre: "O'zbek Retro", cat: "uzbek", duration: "4:05", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Tohir Sodiqov Kerak emas Bolalar" },
  { id: "uz_5", title: "Tomchi", artist: "Rayhon", genre: "O'zbek Pop", cat: "uzbek", duration: "3:40", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Rayhon Tomchi" },
  { id: "uz_6", title: "Xayolimdasan", artist: "Shoxrux", genre: "O'zbek Rap", cat: "uzbek", duration: "3:30", cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80", query: "Shoxrux Xayolimdasan" },
  { id: "uz_7", title: "Yomon ekan", artist: "Xamdam Sobirov", genre: "O'zbek Pop", cat: "uzbek", duration: "3:25", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&auto=format&fit=crop&q=80", query: "Xamdam Sobirov Yomon ekan" },
  { id: "uz_8", title: "Yonar", artist: "Munisa Rizayeva", genre: "O'zbek Pop", cat: "uzbek", duration: "3:18", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Munisa Rizayeva Yonar" },
  { id: "uz_9", title: "Muhabbat", artist: "Yulduz Usmonova", genre: "O'zbek Klassika", cat: "uzbek", duration: "4:30", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Yulduz Usmonova Muhabbat" },
  { id: "uz_10", title: "Qirmizi olma", artist: "Ulug'bek Rahmatullayev", genre: "O'zbek Pop", cat: "uzbek", duration: "3:45", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&auto=format&fit=crop&q=80", query: "Ulugbek Rahmatullayev Qirmizi olma" },
  { id: "uz_11", title: "Eslamading", artist: "Benom guruhi", genre: "O'zbek Pop", cat: "uzbek", duration: "4:10", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Benom guruhi Eslamading" },
  { id: "uz_12", title: "Hiyonat", artist: "Ummon guruhi", genre: "O'zbek Pop", cat: "uzbek", duration: "3:55", cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80", query: "Ummon guruhi Hiyonat" },

  // JAHON POP VA XITLARI
  { id: "w_1", title: "Blinding Lights", artist: "The Weeknd", genre: "Pop / Synthwave", cat: "world", duration: "3:20", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "The Weeknd Blinding Lights" },
  { id: "w_2", title: "Blank Space", artist: "Taylor Swift", genre: "Pop", cat: "world", duration: "3:51", cover: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", query: "Taylor Swift Blank Space" },
  { id: "w_3", title: "Bad Guy", artist: "Billie Eilish", genre: "Alt Pop", cat: "world", duration: "3:14", cover: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", query: "Billie Eilish Bad Guy" },
  { id: "w_4", title: "Shape of You", artist: "Ed Sheeran", genre: "Pop", cat: "world", duration: "3:53", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Ed Sheeran Shape of You" },
  { id: "w_5", title: "Levitating", artist: "Dua Lipa", genre: "Dance Pop", cat: "world", duration: "3:23", cover: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", query: "Dua Lipa Levitating" },
  { id: "w_6", title: "Stay", artist: "The Kid LAROI & Justin Bieber", genre: "Pop", cat: "world", duration: "2:21", cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", query: "The Kid LAROI Justin Bieber Stay" },
  { id: "w_7", title: "Billie Jean", artist: "Michael Jackson", genre: "Pop Legend", cat: "world", duration: "4:54", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Michael Jackson Billie Jean" },
  { id: "w_8", title: "Rolling in the Deep", artist: "Adele", genre: "Soul / Pop", cat: "world", duration: "3:48", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Adele Rolling in the Deep" },

  // HIP-HOP & RAP
  { id: "r_1", title: "Without Me", artist: "Eminem", genre: "Hip-Hop", cat: "rap", duration: "4:50", cover: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80", query: "Eminem Without Me" },
  { id: "r_2", title: "Lose Yourself", artist: "Eminem", genre: "Hip-Hop", cat: "rap", duration: "5:26", cover: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80", query: "Eminem Lose Yourself" },
  { id: "r_3", title: "God's Plan", artist: "Drake", genre: "Rap", cat: "rap", duration: "3:18", cover: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", query: "Drake Gods Plan" },
  { id: "r_4", title: "Goosebumps", artist: "Travis Scott", genre: "Trap / Rap", cat: "rap", duration: "4:03", cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80", query: "Travis Scott Goosebumps" },
  { id: "r_5", title: "In Da Club", artist: "50 Cent", genre: "Hip-Hop", cat: "rap", duration: "3:13", cover: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80", query: "50 Cent In Da Club" },
  { id: "r_6", title: "Circles", artist: "Post Malone", genre: "Hip-Hop / Pop", cat: "rap", duration: "3:35", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Post Malone Circles" },

  // ROCK & LEGENDS
  { id: "rk_1", title: "Believer", artist: "Imagine Dragons", genre: "Rock", cat: "rock", duration: "3:24", cover: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&auto=format&fit=crop&q=80", query: "Imagine Dragons Believer" },
  { id: "rk_2", title: "In The End", artist: "Linkin Park", genre: "Nu Metal / Rock", cat: "rock", duration: "3:36", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Linkin Park In The End" },
  { id: "rk_3", title: "Numb", artist: "Linkin Park", genre: "Rock", cat: "rock", duration: "3:07", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Linkin Park Numb" },
  { id: "rk_4", title: "Bohemian Rhapsody", artist: "Queen", genre: "Classic Rock", cat: "rock", duration: "5:55", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Queen Bohemian Rhapsody" },
  { id: "rk_5", title: "Radioactive", artist: "Imagine Dragons", genre: "Rock", cat: "rock", duration: "3:06", cover: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&auto=format&fit=crop&q=80", query: "Imagine Dragons Radioactive" },

  // EDM & DANCE
  { id: "e_1", title: "Faded", artist: "Alan Walker", genre: "EDM", cat: "edm", duration: "3:32", cover: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80", query: "Alan Walker Faded" },
  { id: "e_2", title: "Wake Me Up", artist: "Avicii", genre: "EDM / Dance", cat: "edm", duration: "4:09", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80", query: "Avicii Wake Me Up" },
  { id: "e_3", title: "Titanium", artist: "David Guetta ft. Sia", genre: "EDM", cat: "edm", duration: "4:05", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "David Guetta Sia Titanium" },
  { id: "e_4", title: "Happier", artist: "Marshmello ft. Bastille", genre: "Dance", cat: "edm", duration: "3:34", cover: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80", query: "Marshmello Bastille Happier" },

  // RUSCHA XITLAR
  { id: "ru_1", title: "Cadillac", artist: "Morgenshtern & Eldzhey", genre: "Ruscha Rap", cat: "russian", duration: "2:57", cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80", query: "Morgenshtern Eldzhey Cadillac" },
  { id: "ru_2", title: "Minor", artist: "Miyagi & Andy Panda", genre: "Hip-Hop", cat: "russian", duration: "2:54", cover: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80", query: "Miyagi Andy Panda Minor" },
  { id: "ru_3", title: "Комета", artist: "JONY", genre: "Ruscha Pop", cat: "russian", duration: "2:38", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "JONY Комета" },
  { id: "ru_4", title: "Медина", artist: "Jah Khalib", genre: "Rap / Pop", cat: "russian", duration: "3:58", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&auto=format&fit=crop&q=80", query: "Jah Khalib Медина" },
  { id: "ru_5", title: "Детство", artist: "Rauf & Faik", genre: "Pop", cat: "russian", duration: "3:08", cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", query: "Rauf Faik Детство" },

  // TURKCHA
  { id: "tr_1", title: "Dudu", artist: "Tarkan", genre: "Turkcha Pop", cat: "turkish", duration: "4:35", cover: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", query: "Tarkan Dudu" },
  { id: "tr_2", title: "Mühür", artist: "Mustafa Ceceli & Irmak Arıcı", genre: "Turkcha", cat: "turkish", duration: "3:10", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80", query: "Mustafa Ceceli Mühür" },
  { id: "tr_3", title: "Nabız", artist: "Burak Bulut & Kurtuluş Kuş", genre: "Turkcha Pop", cat: "turkish", duration: "2:45", cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80", query: "Burak Bulut Kurtulus Kus Nabiz" },

  // RELAX & LO-FI
  { id: "rl_1", title: "Lo-Fi Beats for Study / Relax", artist: "Chillhop Music", genre: "Lo-Fi", cat: "relax", duration: "3:00", cover: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=150&auto=format&fit=crop&q=80", query: "Lofi hip hop chill beats" },
  { id: "rl_2", title: "Time (Inception Theme)", artist: "Hans Zimmer", genre: "Klassik / Soundtrack", cat: "relax", duration: "4:35", cover: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80", query: "Hans Zimmer Time Inception" },
  { id: "rl_3", title: "River Flows In You", artist: "Yiruma", genre: "Piano / Klassik", cat: "relax", duration: "3:40", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80", query: "Yiruma River Flows In You" }
];

// Mashhur ijrochilar tugmalari
const ARTIST_SHORTCUTS = [
  "Konsta", "Eminem", "Jahongir Otajonov", "The Weeknd", "Taylor Swift", 
  "Rayhon", "Drake", "Tohir Sodiqov", "Alan Walker", "Billie Eilish", 
  "Miyagi", "Linkin Park", "Imagine Dragons", "Munisa Rizayeva", "JONY"
];

// Ilova Holati (State)
const State = {
  currentTrack: null,
  currentList: [...SONG_CATALOG],
  currentIndex: -1,
  isPlaying: false,
  isShuffle: false,
  repeatMode: false,
  volume: 0.8,
  isMuted: false,
  isVideoOpen: false,
  currentCat: 'all',
  
  // Storage
  favorites: JSON.parse(localStorage.getItem('mp_favorites') || '[]'),
  history: JSON.parse(localStorage.getItem('mp_history') || '[]'),
  localSongs: []
};

// DOM ELEMENTLARI
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');
const localFileInput = document.getElementById('localFileInput');
const favToggleViewBtn = document.getElementById('favToggleViewBtn');
const historyToggleViewBtn = document.getElementById('historyToggleViewBtn');
const favCountEl = document.getElementById('favCount');
const historyCountEl = document.getElementById('historyCount');
const localCatBtn = document.getElementById('localCatBtn');

const nowCover = document.getElementById('nowCover');
const nowTitle = document.getElementById('nowTitle');
const nowArtist = document.getElementById('nowArtist');
const nowGenre = document.getElementById('nowGenre');
const soundIndicator = document.getElementById('soundIndicator');

const playPauseBtn = document.getElementById('playPauseBtn');
const playPauseIcon = document.getElementById('playPauseIcon');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');

const seekSlider = document.getElementById('seekSlider');
const seekFill = document.getElementById('seekFill');
const currentTimeEl = document.getElementById('currentTime');
const totalDurationEl = document.getElementById('totalDuration');

const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const volumeIcon = document.getElementById('volumeIcon');
const likeCurrentBtn = document.getElementById('likeCurrentBtn');
const likeCurrentIcon = document.getElementById('likeCurrentIcon');
const videoToggleBtn = document.getElementById('videoToggleBtn');

const streamScreenContainer = document.getElementById('streamScreenContainer');
const playerFrameHolder = document.getElementById('playerFrameHolder');
const nativeAudio = document.getElementById('nativeAudio');

const categoriesBar = document.getElementById('categoriesBar');
const artistsPills = document.getElementById('artistsPills');
const sectionTitle = document.getElementById('sectionTitle');
const sectionSubtitle = document.getElementById('sectionSubtitle');
const songsCount = document.getElementById('songsCount');
const songsListBody = document.getElementById('songsListBody');
const noResultsBox = document.getElementById('noResultsBox');
const toastBox = document.getElementById('toastBox');

let trackTimer = null;
let currentSeconds = 0;
let totalSeconds = 200;

// ==========================================================================
// DASTURNI ISHGA TUSHIRISH (INIT)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  renderArtistsPills();
  updateBadges();
  renderSongsList(SONG_CATALOG);
  setupEvents();

  // Boshlang'ich birinchi qo'shiqni tayyorlash
  loadTrack(SONG_CATALOG[0], false);
});

// Mashhur ijrochilar tugmalarini chiqarish
function renderArtistsPills() {
  artistsPills.innerHTML = '';
  ARTIST_SHORTCUTS.forEach(artist => {
    const btn = document.createElement('button');
    btn.className = 'artist-chip';
    btn.textContent = artist;
    btn.addEventListener('click', () => {
      searchInput.value = artist;
      clearBtn.style.display = 'block';
      searchAndPlay(artist);
    });
    artistsPills.appendChild(btn);
  });
}

// ==========================================================================
// MUSIQALARNI JADVALDA CHIQARISH (RENDER)
// ==========================================================================

function renderSongsList(list) {
  State.currentList = list;
  songsListBody.innerHTML = '';
  songsCount.textContent = `${list.length} ta musiqa`;

  if (list.length === 0) {
    noResultsBox.style.display = 'block';
    return;
  }
  noResultsBox.style.display = 'none';

  list.forEach((song, index) => {
    const isPlaying = State.currentTrack && State.currentTrack.id === song.id;
    const isLiked = State.favorites.some(f => f.id === song.id);

    const tr = document.createElement('tr');
    tr.className = `song-row ${isPlaying ? 'playing' : ''}`;
    tr.dataset.id = song.id;

    tr.innerHTML = `
      <td style="color:#64748b; font-weight:600;">${index + 1}</td>
      <td>
        <div class="song-cell-info">
          <img src="${song.cover}" alt="Cover" class="song-thumb">
          <div class="song-name-box">
            <h4>${escapeHtml(song.title)}</h4>
            <p>${escapeHtml(song.artist)}</p>
          </div>
        </div>
      </td>
      <td><span class="badge">${song.genre}</span></td>
      <td style="color:#94a3b8;">${song.duration || '3:30'}</td>
      <td>
        <div class="song-actions" onclick="event.stopPropagation();">
          <button class="btn-table-action ${isLiked ? 'liked' : ''}" title="Sevimli" onclick="toggleFavById('${song.id}')">
            <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <button class="btn-table-action" title="Ijro etish" onclick="playByIndex(${index})">
            <i class="fa-solid fa-play" style="color:#3b82f6;"></i>
          </button>
        </div>
      </td>
    `;

    tr.addEventListener('click', () => {
      playByIndex(index);
    });

    songsListBody.appendChild(tr);
  });
}

// ==========================================================================
// UNIVERSAL QIDIRUV VA TINGLASH (HAR QANDAY MUSIQA CHIQADI)
// ==========================================================================

function searchAndPlay(queryText) {
  const q = queryText.trim();
  if (!q) return;

  // 1. Avval mavjud katalogdan qidirish
  const lowerQ = q.toLowerCase();
  const filtered = SONG_CATALOG.filter(s => 
    s.title.toLowerCase().includes(lowerQ) || 
    s.artist.toLowerCase().includes(lowerQ) ||
    s.genre.toLowerCase().includes(lowerQ)
  );

  sectionTitle.textContent = `Qidiruv natijalari: "${q}"`;
  sectionSubtitle.textContent = `Dunyodagi barcha musiqalar bazasi bo'yicha`;

  // 2. Agar mavjud ro'yxatda topilsa
  if (filtered.length > 0) {
    renderSongsList(filtered);
    loadTrack(filtered[0], true);
    showToast(`"${filtered[0].title}" topildi va ijro etilmoqda! 🎵`);
  } else {
    // 3. Agar mavjud ro'yxatda bo'lmasa, dunyodagi istalgan qo'shiq uchun darhol dinamik musiqa yaratish
    const customSong = {
      id: "search_" + Date.now(),
      title: q,
      artist: "Qidirilgan tarona",
      genre: "Jahon Musiqasi",
      cat: "world",
      duration: "To'liq klip",
      cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80",
      query: q
    };

    // Yangi qo'shiqni ro'yxat boshiga qo'shish
    const dynamicList = [customSong, ...SONG_CATALOG];
    renderSongsList(dynamicList);
    loadTrack(customSong, true);
    showToast(`"${q}" dunyo musiqalari oqimidan topildi va boshlandi! 🚀`);
  }
}

// ==========================================================================
// PLEYER BOSHQARUVI (PLAY, PAUSE, SEEK, VOLUME)
// ==========================================================================

function loadTrack(song, autoPlay = true) {
  if (!song) return;

  State.currentTrack = song;
  State.currentIndex = State.currentList.findIndex(s => s.id === song.id);

  // UI Yangilash
  nowTitle.textContent = song.title;
  nowArtist.textContent = song.artist;
  nowGenre.textContent = song.genre;
  nowCover.src = song.cover;
  
  const isLiked = State.favorites.some(f => f.id === song.id);
  likeCurrentIcon.className = `fa-${isLiked ? 'solid' : 'regular'} fa-heart`;
  likeCurrentBtn.classList.toggle('liked', isLiked);

  // Parse duration
  totalDurationEl.textContent = song.duration || '3:30';
  totalSeconds = parseDurationToSeconds(song.duration || '3:30');
  currentSeconds = 0;
  updateSeekUI();

  // Local MP3 yoki YouTube oqimini aniqlash
  if (song.isLocal && song.localUrl) {
    playerFrameHolder.innerHTML = '';
    nativeAudio.src = song.localUrl;
    nativeAudio.volume = State.isMuted ? 0 : State.volume;
    if (autoPlay) {
      nativeAudio.play().then(() => {
        setPlayingState(true);
      }).catch(e => console.log(e));
    }
  } else {
    // YouTube Universal Audio/Video Stream Embed
    nativeAudio.pause();
    nativeAudio.src = '';
    const searchQuery = encodeURIComponent(song.query || `${song.artist} ${song.title}`);
    
    // Iframe orqali to'g'ridan-to'g'ri ijro etish
    playerFrameHolder.innerHTML = `
      <iframe 
        id="ytIframe" 
        src="https://www.youtube.com/embed?listType=search&list=${searchQuery}&autoplay=${autoPlay ? 1 : 0}&enablejsapi=1" 
        allow="autoplay; encrypted-media" 
        allowfullscreen>
      </iframe>
    `;

    if (autoPlay) {
      setPlayingState(true);
    } else {
      setPlayingState(false);
    }
  }

  // Highlight active row in table
  document.querySelectorAll('.song-row').forEach(row => {
    row.classList.toggle('playing', row.dataset.id === song.id);
  });

  // Tarixga qo'shish
  addToHistory(song);
}

function setPlayingState(playing) {
  State.isPlaying = playing;
  if (playing) {
    playPauseIcon.className = 'fa-solid fa-pause';
    soundIndicator.style.display = 'flex';
    startProgressTimer();
  } else {
    playPauseIcon.className = 'fa-solid fa-play';
    soundIndicator.style.display = 'none';
    stopProgressTimer();
  }
}

function togglePlay() {
  if (!State.currentTrack) {
    if (State.currentList.length > 0) loadTrack(State.currentList[0], true);
    return;
  }

  if (State.currentTrack.isLocal) {
    if (nativeAudio.paused) {
      nativeAudio.play();
      setPlayingState(true);
    } else {
      nativeAudio.pause();
      setPlayingState(false);
    }
  } else {
    // YouTube toggle
    if (State.isPlaying) {
      setPlayingState(false);
      const iframe = document.getElementById('ytIframe');
      if (iframe) iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    } else {
      setPlayingState(true);
      const iframe = document.getElementById('ytIframe');
      if (iframe) iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    }
  }
}

function playByIndex(index) {
  if (index < 0 || index >= State.currentList.length) return;
  loadTrack(State.currentList[index], true);
}

function playNext() {
  if (State.currentList.length === 0) return;

  if (State.isShuffle) {
    const rand = Math.floor(Math.random() * State.currentList.length);
    playByIndex(rand);
    return;
  }

  let nextIdx = State.currentIndex + 1;
  if (nextIdx >= State.currentList.length) {
    nextIdx = 0;
  }
  playByIndex(nextIdx);
}

function playPrev() {
  if (State.currentList.length === 0) return;
  let prevIdx = State.currentIndex - 1;
  if (prevIdx < 0) {
    prevIdx = State.currentList.length - 1;
  }
  playByIndex(prevIdx);
}

// ==========================================================================
// VAQT VA PROGRESS BOSHQARUVI
// ==========================================================================

function startProgressTimer() {
  stopProgressTimer();
  trackTimer = setInterval(() => {
    if (State.currentTrack && State.currentTrack.isLocal) {
      currentSeconds = nativeAudio.currentTime;
      totalSeconds = nativeAudio.duration || 200;
    } else {
      currentSeconds++;
      if (currentSeconds >= totalSeconds) {
        if (State.repeatMode) {
          currentSeconds = 0;
        } else {
          playNext();
          return;
        }
      }
    }
    updateSeekUI();
  }, 1000);
}

function stopProgressTimer() {
  if (trackTimer) clearInterval(trackTimer);
}

function updateSeekUI() {
  currentTimeEl.textContent = formatSeconds(currentSeconds);
  const percent = totalSeconds > 0 ? (currentSeconds / totalSeconds) * 100 : 0;
  seekSlider.value = percent;
  seekFill.style.width = `${percent}%`;
}

// Seek slider interaction
seekSlider.addEventListener('input', (e) => {
  const percent = e.target.value;
  currentSeconds = (percent / 100) * totalSeconds;
  if (State.currentTrack && State.currentTrack.isLocal) {
    nativeAudio.currentTime = currentSeconds;
  }
  updateSeekUI();
});

// Native audio time update
nativeAudio.addEventListener('timeupdate', () => {
  currentSeconds = nativeAudio.currentTime;
  totalSeconds = nativeAudio.duration || 200;
  totalDurationEl.textContent = formatSeconds(totalSeconds);
  updateSeekUI();
});

nativeAudio.addEventListener('ended', () => {
  if (State.repeatMode) {
    nativeAudio.currentTime = 0;
    nativeAudio.play();
  } else {
    playNext();
  }
});

// ==========================================================================
// SEVIMLILAR VA TARIX (LOCALSTORAGE)
// ==========================================================================

function toggleFavById(id) {
  const song = State.currentList.find(s => s.id === id) || SONG_CATALOG.find(s => s.id === id);
  if (!song) return;

  const idx = State.favorites.findIndex(f => f.id === song.id);
  if (idx > -1) {
    State.favorites.splice(idx, 1);
    showToast(`"${song.title}" sevimlilardan olib tashlandi.`);
  } else {
    State.favorites.unshift(song);
    showToast(`"${song.title}" sevimlilarga qo'shildi! ❤️`);
  }

  localStorage.setItem('mp_favorites', JSON.stringify(State.favorites));
  updateBadges();

  if (State.currentTrack && State.currentTrack.id === song.id) {
    const isLiked = idx === -1;
    likeCurrentIcon.className = `fa-${isLiked ? 'solid' : 'regular'} fa-heart`;
    likeCurrentBtn.classList.toggle('liked', isLiked);
  }

  // Agar hozir Sevimlilar bo'limida bo'lsa, qayta render qilish
  if (State.currentCat === 'favorites') {
    renderSongsList(State.favorites);
  } else {
    // Jadvaldagi yurakcha holatini yangilash
    document.querySelectorAll('.song-row').forEach(row => {
      if (row.dataset.id === song.id) {
        const btn = row.querySelector('.btn-table-action[title="Sevimli"]');
        const icon = btn.querySelector('i');
        const isLikedNow = idx === -1;
        btn.classList.toggle('liked', isLikedNow);
        icon.className = `fa-${isLikedNow ? 'solid' : 'regular'} fa-heart`;
      }
    });
  }
}

function addToHistory(song) {
  if (!song) return;
  State.history = State.history.filter(h => h.id !== song.id);
  State.history.unshift(song);
  if (State.history.length > 50) State.history.pop();
  localStorage.setItem('mp_history', JSON.stringify(State.history));
  updateBadges();
}

function updateBadges() {
  favCountEl.textContent = State.favorites.length;
  historyCountEl.textContent = State.history.length;
}

// ==========================================================================
// KOMPYUTERDAN MP3 YUKLASH
// ==========================================================================

localFileInput.addEventListener('change', (e) => {
  const files = e.target.files;
  if (!files || files.length === 0) return;

  const newLocalSongs = [];
  Array.from(files).forEach((file, i) => {
    const url = URL.createObjectURL(file);
    const songName = file.name.replace(/\.[^/.]+$/, ""); // fayl kengaytmasini olib tashlash

    const localSong = {
      id: "local_" + Date.now() + "_" + i,
      title: songName,
      artist: "Mening Musiqam (Lokal)",
      genre: "MP3 Fayl",
      cat: "local",
      duration: "Lokal",
      cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80",
      isLocal: true,
      localUrl: url
    };
    newLocalSongs.push(localSong);
  });

  State.localSongs = [...newLocalSongs, ...State.localSongs];
  localCatBtn.style.display = 'inline-flex';
  
  // Darhol lokal qo'shiqlar bo'limiga o'tish va birinchisini ijro etish
  setActiveCategory('local');
  renderSongsList(State.localSongs);
  loadTrack(newLocalSongs[0], true);
  showToast(`${files.length} ta MP3 musiqa muvaffaqiyatli yuklandi! 📁`);
});

// ==========================================================================
// HODISALAR (EVENT LISTENERS)
// ==========================================================================

function setupEvents() {
  // Qidiruv shakli
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    searchAndPlay(searchInput.value);
  });

  searchInput.addEventListener('input', (e) => {
    clearBtn.style.display = e.target.value ? 'block' : 'none';
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    renderSongsList(SONG_CATALOG);
    sectionTitle.textContent = "Tavsiya etilgan musiqalar";
    sectionSubtitle.textContent = "Istalgan musiqa ustiga bosing — u darhol ijro etiladi";
  });

  // Pleyer boshqaruv tugmalari
  playPauseBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', playPrev);
  nextBtn.addEventListener('click', playNext);
  
  shuffleBtn.addEventListener('click', () => {
    State.isShuffle = !State.isShuffle;
    shuffleBtn.classList.toggle('active', State.isShuffle);
    showToast(State.isShuffle ? "Aralashtirib ijro yoqildi" : "Aralashtirib ijro o'chirildi");
  });

  repeatBtn.addEventListener('click', () => {
    State.repeatMode = !State.repeatMode;
    repeatBtn.classList.toggle('active', State.repeatMode);
    showToast(State.repeatMode ? "Qo'shiqni qaytarish yoqildi" : "Qaytarish o'chirildi");
  });

  likeCurrentBtn.addEventListener('click', () => {
    if (State.currentTrack) toggleFavById(State.currentTrack.id);
  });

  // Ovoz
  volumeSlider.addEventListener('input', (e) => {
    State.volume = parseFloat(e.target.value);
    State.isMuted = false;
    nativeAudio.volume = State.volume;
    updateVolumeIcon();
  });

  muteBtn.addEventListener('click', () => {
    State.isMuted = !State.isMuted;
    nativeAudio.volume = State.isMuted ? 0 : State.volume;
    updateVolumeIcon();
  });

  // Video Ekranni ko'rsatish/yashirish
  videoToggleBtn.addEventListener('click', () => {
    State.isVideoOpen = !State.isVideoOpen;
    streamScreenContainer.classList.toggle('open', State.isVideoOpen);
    videoToggleBtn.classList.toggle('active', State.isVideoOpen);
  });

  // Janrlar filtr paneli
  categoriesBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;

    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.cat;
    State.currentCat = cat;

    if (cat === 'all') {
      sectionTitle.textContent = "Barcha Musiqalar";
      renderSongsList(SONG_CATALOG);
    } else if (cat === 'local') {
      sectionTitle.textContent = "Kompyuterdan Yuklangan Musiqalar";
      renderSongsList(State.localSongs);
    } else {
      const filtered = SONG_CATALOG.filter(s => s.cat === cat);
      sectionTitle.textContent = btn.textContent.trim() + " Musiqalari";
      renderSongsList(filtered);
    }
  });

  // Sevimlilar va Tarix tugmalari
  favToggleViewBtn.addEventListener('click', () => {
    State.currentCat = 'favorites';
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    sectionTitle.textContent = "Sevimli Musiqalar";
    renderSongsList(State.favorites);
  });

  historyToggleViewBtn.addEventListener('click', () => {
    State.currentCat = 'history';
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    sectionTitle.textContent = "Oxirgi Tinglangan Musiqalar";
    renderSongsList(State.history);
  });

  // KLAVIATURA TUGMALARI (HOTKEYS)
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowRight' && e.shiftKey) {
      playNext();
    } else if (e.code === 'ArrowLeft' && e.shiftKey) {
      playPrev();
    } else if (e.code === 'KeyM') {
      muteBtn.click();
    } else if (e.code === 'KeyL') {
      if (State.currentTrack) toggleFavById(State.currentTrack.id);
    }
  });
}

function setActiveCategory(cat) {
  State.currentCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });
}

function updateVolumeIcon() {
  const vol = State.isMuted ? 0 : State.volume;
  volumeSlider.value = vol;
  if (vol === 0 || State.isMuted) {
    volumeIcon.className = 'fa-solid fa-volume-xmark';
  } else if (vol < 0.5) {
    volumeIcon.className = 'fa-solid fa-volume-low';
  } else {
    volumeIcon.className = 'fa-solid fa-volume-high';
  }
}

// ==========================================================================
// YORDAMCHI FUNKSIYALAR (UTILS)
// ==========================================================================

function parseDurationToSeconds(durStr) {
  if (!durStr || !durStr.includes(':')) return 200;
  const parts = durStr.split(':');
  return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
}

function formatSeconds(secs) {
  if (isNaN(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#3b82f6;"></i> <span>${escapeHtml(msg)}</span>`;
  toastBox.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    setTimeout(() => t.remove(), 300);
  }, 2800);
}

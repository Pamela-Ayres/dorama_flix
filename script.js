// Dados dos doramas
const doramas = [
    {
        id: 1,
        title: "I Hear Your Voice",
        genre: "Romance, Drama",
        year: "2013",
        description: "Uma história emocionante sobre uma defensora pública que pode ler mentes e um jovem que pode prever o futuro.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 2,
        title: "Cruel City",
        genre: "Ação, Crime",
        year: "2013",
        description: "Um thriller policial intenso sobre um detetive infiltrado no mundo do crime organizado.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 3,
        title: "Bridal Mask",
        genre: "Histórico, Ação",
        year: "2012",
        description: "Durante a ocupação japonesa, um policial se torna um herói mascarado para lutar pela independência.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 4,
        title: "Reply 1997",
        genre: "Romance, Comédia",
        year: "2012",
        description: "Uma nostálgica história sobre amizade e primeiro amor ambientada nos anos 90.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 5,
        title: "Good Doctor",
        genre: "Drama, Médico",
        year: "2013",
        description: "Um jovem cirurgião com síndrome de savant enfrenta preconceitos enquanto salva vidas.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 6,
        title: "Queen Inhyun's Man",
        genre: "Romance, Fantasia",
        year: "2012",
        description: "Um nobre da dinastia Joseon viaja no tempo e se apaixona por uma atriz moderna.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 7,
        title: "City Hunter",
        genre: "Ação, Romance",
        year: "2011",
        description: "Um jovem busca vingança contra os responsáveis pela morte de seu pai.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 8,
        title: "The Princess' Man",
        genre: "Histórico, Romance",
        year: "2011",
        description: "Uma história de amor proibido durante a dinastia Joseon.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 9,
        title: "Nine: Nine Times Time Travel",
        genre: "Fantasia, Drama",
        year: "2013",
        description: "Um homem usa incensos mágicos para viajar no tempo e mudar o passado.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 10,
        title: "White Christmas",
        genre: "Thriller, Psicológico",
        year: "2011",
        description: "Estudantes ficam presos na escola durante o inverno e enfrentam eventos perturbadores.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 11,
        title: "Secret Garden",
        genre: "Romance, Fantasia",
        year: "2010",
        description: "Um CEO arrogante e uma dublê trocam de corpos magicamente.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 12,
        title: "Vampire Prosecutor 2",
        genre: "Fantasia, Crime",
        year: "2012",
        description: "Um promotor vampiro usa seus poderes para resolver crimes.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 13,
        title: "Queen Seon Deok",
        genre: "Histórico, Drama",
        year: "2009",
        description: "A história da primeira rainha de Silla e sua luta pelo poder.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 14,
        title: "Jewel in the Palace",
        genre: "Histórico, Drama",
        year: "2003",
        description: "A jornada de uma jovem para se tornar a primeira médica real da Coreia.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 15,
        title: "Two Weeks",
        genre: "Ação, Drama",
        year: "2013",
        description: "Um homem tem duas semanas para salvar sua filha doente.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 16,
        title: "Special Affairs Team TEN",
        genre: "Crime, Mistério",
        year: "2011",
        description: "Uma equipe especial investiga crimes não resolvidos.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 17,
        title: "The Moon That Embraces the Sun",
        genre: "Histórico, Romance",
        year: "2012",
        description: "Uma história de amor entre um rei e uma xamã durante a dinastia Joseon.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 18,
        title: "A Gentleman's Dignity",
        genre: "Romance, Comédia",
        year: "2012",
        description: "Quatro amigos de meia-idade navegam pelo amor e pela vida.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 19,
        title: "Gu Family Book",
        genre: "Fantasia, Romance",
        year: "2013",
        description: "Um meio-gumiho busca se tornar humano através do amor.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    },
    {
        id: 20,
        title: "Ghost",
        genre: "Crime, Romance",
        year: "2012",
        description: "Uma equipe de hackers trabalha para combater crimes cibernéticos.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        telegramLink: "https://t.me/doramaflix_channel"
    }
];

// Gerar mais 80 doramas para completar 100
for (let i = 21; i <= 100; i++) {
    const genres = ["Romance", "Drama", "Comédia", "Ação", "Histórico", "Fantasia", "Crime", "Thriller"];
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];
    const randomYear = 2010 + Math.floor(Math.random() * 15);
    const imageIndex = (i % 2) + 1;
    
    doramas.push({
        id: i,
        title: `Dorama ${i}`,
        genre: randomGenre,
        year: randomYear.toString(),
        description: `Uma história envolvente de ${randomGenre.toLowerCase()} que vai te emocionar do início ao fim.`,
        image: `https://images.unsplash.com/photo-${imageIndex === 1 ? '1578662996442-48f60103fc96' : '1574375927938-d5a98e8ffe85'}?w=400&h=600&fit=crop`,
        telegramLink: "https://t.me/doramaflix_channel"
    });
}

// Playlist de OSTs
const ostPlaylist = [
    {
        id: 1,
        title: "Spring Day",
        artist: "BTS",
        drama: "Descendentes do Sol OST",
        image: "https://via.placeholder.com/40x40/ff6b6b/ffffff?text=OST",
        duration: "3:45"
    },
    {
        id: 2,
        title: "Always",
        artist: "Yoon Mirae",
        drama: "Descendentes do Sol OST",
        image: "https://via.placeholder.com/40x40/4ecdc4/ffffff?text=OST",
        duration: "4:12"
    },
    {
        id: 3,
        title: "You Are",
        artist: "GOT7",
        drama: "Pousando no Amor OST",
        image: "https://via.placeholder.com/40x40/45b7d1/ffffff?text=OST",
        duration: "3:28"
    },
    {
        id: 4,
        title: "Breath",
        artist: "Lee Hi",
        drama: "Hotel Del Luna OST",
        image: "https://via.placeholder.com/40x40/ff6b6b/ffffff?text=OST",
        duration: "3:55"
    },
    {
        id: 5,
        title: "My Love",
        artist: "Davichi",
        drama: "Goblin OST",
        image: "https://via.placeholder.com/40x40/4ecdc4/ffffff?text=OST",
        duration: "4:02"
    },
    {
        id: 6,
        title: "Stay With Me",
        artist: "Chanyeol & Punch",
        drama: "Goblin OST",
        image: "https://via.placeholder.com/40x40/45b7d1/ffffff?text=OST",
        duration: "3:33"
    },
    {
        id: 7,
        title: "Through the Night",
        artist: "IU",
        drama: "Hotel Del Luna OST",
        image: "https://via.placeholder.com/40x40/ff6b6b/ffffff?text=OST",
        duration: "3:47"
    },
    {
        id: 8,
        title: "Love Story",
        artist: "Epik High",
        drama: "Secret Garden OST",
        image: "https://via.placeholder.com/40x40/4ecdc4/ffffff?text=OST",
        duration: "4:15"
    }
];

// Estado da aplicação
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentTrack = 0;
let isPlaying = false;
let currentTime = 0;
let duration = 225; // 3:45 em segundos

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    renderDoramas();
    renderPlaylist();
    setupEventListeners();
    updateFavorites();
});

// Renderizar doramas
function renderDoramas(doramasToRender = doramas) {
    const gallery = document.getElementById('doramasGallery');
    gallery.innerHTML = '';

    doramasToRender.forEach(dorama => {
        const isLiked = favorites.includes(dorama.id);
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image">
                <img src="${dorama.image}" alt="${dorama.title}" loading="lazy">
                <div class="card-overlay">
                    <button class="btn btn-primary" onclick="watchDorama('${dorama.telegramLink}')">
                        <i class="fas fa-play"></i> Assistir
                    </button>
                </div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${dorama.title}</h3>
                <p class="card-genre">${dorama.genre}</p>
                <p class="card-year">${dorama.year}</p>
                <p class="card-description">${dorama.description}</p>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="watchDorama('${dorama.telegramLink}')">
                        <i class="fas fa-play"></i> Assistir
                    </button>
                    <button class="btn-like ${isLiked ? 'liked' : ''}" onclick="toggleLike(${dorama.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        gallery.appendChild(card);
    });
}

// Renderizar playlist
function renderPlaylist() {
    const playlistContainer = document.getElementById('playlistItems');
    playlistContainer.innerHTML = '';

    ostPlaylist.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = `playlist-item ${index === currentTrack ? 'active' : ''}`;
        item.onclick = () => playTrack(index);
        item.innerHTML = `
            <img src="${track.image}" alt="${track.title}">
            <div class="playlist-item-info">
                <h4>${track.title}</h4>
                <p>${track.artist} - ${track.drama}</p>
            </div>
            <span style="margin-left: auto; color: var(--text-gray); font-size: 0.8rem;">${track.duration}</span>
        `;
        playlistContainer.appendChild(item);
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Busca
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // Filtro de gênero
    const genreFilter = document.getElementById('genreFilter');
    genreFilter.addEventListener('change', handleGenreFilter);

    // Controles do player
    document.getElementById('playBtn').addEventListener('click', togglePlay);
    document.getElementById('prevBtn').addEventListener('click', previousTrack);
    document.getElementById('nextBtn').addEventListener('click', nextTrack);
    document.getElementById('volumeSlider').addEventListener('input', handleVolumeChange);

    // Smooth scroll para navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Função de busca
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredDoramas = doramas.filter(dorama => 
        dorama.title.toLowerCase().includes(searchTerm) ||
        dorama.genre.toLowerCase().includes(searchTerm)
    );
    renderDoramas(filteredDoramas);
}

// Filtro por gênero
function handleGenreFilter(e) {
    const selectedGenre = e.target.value.toLowerCase();
    if (selectedGenre === '') {
        renderDoramas();
    } else {
        const filteredDoramas = doramas.filter(dorama => 
            dorama.genre.toLowerCase().includes(selectedGenre)
        );
        renderDoramas(filteredDoramas);
    }
}

// Toggle like
function toggleLike(doramaId) {
    const index = favorites.indexOf(doramaId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(doramaId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderDoramas();
    updateFavorites();
}

// Atualizar seção de favoritos
function updateFavorites() {
    const favoritosGrid = document.getElementById('favoritosGrid');
    
    if (favorites.length === 0) {
        favoritosGrid.innerHTML = '<p class="empty-favorites">Você ainda não tem favoritos. Comece curtindo alguns doramas!</p>';
        return;
    }

    const favoriteDoramas = doramas.filter(dorama => favorites.includes(dorama.id));
    favoritosGrid.innerHTML = '';

    favoriteDoramas.forEach(dorama => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image">
                <img src="${dorama.image}" alt="${dorama.title}" loading="lazy">
            </div>
            <div class="card-content">
                <h3 class="card-title">${dorama.title}</h3>
                <p class="card-genre">${dorama.genre}</p>
                <p class="card-year">${dorama.year}</p>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="watchDorama('${dorama.telegramLink}')">
                        <i class="fas fa-play"></i> Assistir
                    </button>
                    <button class="btn-like liked" onclick="toggleLike(${dorama.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        favoritosGrid.appendChild(card);
    });
}

// Assistir dorama (redirecionar para Telegram)
function watchDorama(telegramLink) {
    window.open(telegramLink, '_blank');
}

// Controles do player de música
function togglePlay() {
    const playBtn = document.getElementById('playBtn');
    const icon = playBtn.querySelector('i');
    
    isPlaying = !isPlaying;
    
    if (isPlaying) {
        icon.className = 'fas fa-pause';
        startProgress();
    } else {
        icon.className = 'fas fa-play';
        stopProgress();
    }
}

function playTrack(index) {
    currentTrack = index;
    const track = ostPlaylist[currentTrack];
    
    // Atualizar informações da música
    document.getElementById('trackTitle').textContent = track.title;
    document.getElementById('trackArtist').textContent = `${track.artist} - ${track.drama}`;
    document.getElementById('albumArt').src = track.image;
    document.getElementById('duration').textContent = track.duration;
    
    // Atualizar playlist visual
    renderPlaylist();
    
    // Resetar progresso
    currentTime = 0;
    updateProgress();
    
    // Auto-play se não estiver tocando
    if (!isPlaying) {
        togglePlay();
    }
}

function previousTrack() {
    currentTrack = currentTrack > 0 ? currentTrack - 1 : ostPlaylist.length - 1;
    playTrack(currentTrack);
}

function nextTrack() {
    currentTrack = currentTrack < ostPlaylist.length - 1 ? currentTrack + 1 : 0;
    playTrack(currentTrack);
}

function handleVolumeChange(e) {
    const volume = e.target.value;
    // Aqui você implementaria o controle de volume real
    console.log('Volume:', volume);
}

// Simulação de progresso da música
let progressInterval;

function startProgress() {
    progressInterval = setInterval(() => {
        currentTime += 1;
        if (currentTime >= duration) {
            nextTrack();
        } else {
            updateProgress();
        }
    }, 1000);
}

function stopProgress() {
    clearInterval(progressInterval);
}

function updateProgress() {
    const progress = (currentTime / duration) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
    document.getElementById('currentTime').textContent = formatTime(currentTime);
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Função para scroll suave
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Animações de entrada
function animateOnScroll() {
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        observer.observe(card);
    });
}

// Inicializar animações quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateOnScroll, 100);
});

// Efeito parallax no hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-bg');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Inicializar primeira música
document.addEventListener('DOMContentLoaded', () => {
    playTrack(0);
    // Pausar automaticamente
    setTimeout(() => {
        if (isPlaying) {
            togglePlay();
        }
    }, 100);
});


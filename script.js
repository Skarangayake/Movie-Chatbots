const GENRES = [
    {
        id: 'horror',
        name: 'Horror',
        icon: 'skull', // Lucide icon name
        desc: 'Fear into the void.',
        theme: {
            '--primary-color': '#e5e5e5',
            '--accent-color': '#ff0000',
            '--bg-color': '#050000',
            '--panel-bg': '#1a0000',
            '--font-heading': "'Creepster', cursive",
            '--font-body': "'Inter', sans-serif",
            '--glow-strength': '15px'
        },
        responses: [
            "I'm watching you...",
            "Did you hear that noise just now?",
            "They mostly come at night... mostly.",
            "Do you like scary movies?",
            "Whatever you do, don't fall asleep.",
            "7 days...",
            "Here's Johnny!"
        ]
    },
    {
        id: 'sci-fi',
        name: 'Sci-Fi',
        icon: 'bot', 
        desc: 'The future is now.',
        theme: {
            '--primary-color': '#e0f7fa',
            '--accent-color': '#00e5ff',
            '--bg-color': '#000510',
            '--panel-bg': 'rgba(0, 229, 255, 0.05)',
            '--font-heading': "'Orbitron', sans-serif",
            '--font-body': "'Inter', sans-serif",
            '--glow-strength': '10px'
        },
        responses: [
            "I'm sorry, Dave. I'm afraid I can't do that.",
            "Resistance is futile.",
            "I have seen things you people wouldn't believe.",
            "May the Force be with you.",
            "Live long and prosper.",
            "System status: Online. Awaiting command."
        ]
    },
    {
        id: 'action',
        name: 'Action',
        icon: 'zap', 
        desc: 'Adrenaline rush.',
        theme: {
            '--primary-color': '#ffffff',
            '--accent-color': '#fbbf24', // Amber/Gold
            '--bg-color': '#11100f',
            '--panel-bg': '#2b261b',
            '--font-heading': "'Russo One', sans-serif",
            '--font-body': "'Inter', sans-serif",
            '--glow-strength': '5px'
        },
        responses: [
            "I'll be back.",
            "Yippee-ki-yay.",
            "Say hello to my little friend!",
            "I don't have time to bleed.",
            "Come with me if you want to live.",
            "Are you not entertained?!"
        ]
    },
    {
        id: 'fantasy',
        name: 'Fantasy',
        icon: 'wand', 
        desc: 'Magic awaits.',
        theme: {
            '--primary-color': '#f3e8ff',
            '--accent-color': '#a855f7', // Purple
            '--bg-color': '#0f0518',
            '--panel-bg': '#1e0b2e',
            '--font-heading': "'Cinzel', serif",
            '--font-body': "'Inter', sans-serif",
            '--glow-strength': '12px'
        },
        responses: [
            "You shall not pass!",
            "One Ring to rule them all.",
            "Winter is coming.",
            "Yer a wizard, Harry.",
            "Not all those who wander are lost.",
            "My precious..."
        ]
    }
];

// DOM Elements
const app = document.getElementById('app');
const genreGrid = document.querySelector('.genre-grid');
const genreScreen = document.getElementById('genre-screen');
const chatScreen = document.getElementById('chat-screen');
const chatTitle = document.getElementById('chat-title');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const backBtn = document.getElementById('back-btn');

// State
let currentGenre = null;

// Initialize
function init() {
    renderGenres();
    setupEventListeners();
}

// Render Genre Cards
function renderGenres() {
    genreGrid.innerHTML = '';
    GENRES.forEach(genre => {
        const card = document.createElement('div');
        card.className = 'genre-card';
        card.style.setProperty('--card-accent', genre.theme['--accent-color']);
        card.style.setProperty('--card-font', genre.theme['--font-heading']);
        
        card.innerHTML = `
            <i data-lucide="${genre.icon}"></i>
            <h3>${genre.name}</h3>
            <p style="opacity: 0.7; margin-top: 0.5rem; font-size: 0.9rem;">${genre.desc}</p>
        `;
        
        card.addEventListener('click', () => selectGenre(genre));
        genreGrid.appendChild(card);
    });
    lucide.createIcons();
}

// Handle Genre Selection
function selectGenre(genre) {
    currentGenre = genre;
    
    // Apply Theme
    const root = document.documentElement;
    Object.entries(genre.theme).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });

    // Update Chat UI
    chatTitle.innerText = genre.name;
    chatMessages.innerHTML = ''; // Clear history
    
    // Switch Screens
    genreScreen.classList.remove('active');
    setTimeout(() => {
        genreScreen.style.display = 'none';
        chatScreen.style.display = 'flex';
        chatScreen.classList.add('active');
        
        // Initial Bot Message
        addMessage(`Welcome to the ${genre.name} zone.`, 'bot');
    }, 500);
}

// Go Back to Menu
function goBack() {
    chatScreen.classList.remove('active');
    setTimeout(() => {
        chatScreen.style.display = 'none';
        genreScreen.style.display = 'flex';
        // Reset Theme to Default (Optional, or keep last theme)
        // For now, let's keep the vibe of the last visited world or reset to neutral
        document.documentElement.style.setProperty('--accent-color', '#333');
        document.documentElement.style.setProperty('--bg-color', '#0a0a0a');
        document.documentElement.style.setProperty('--font-heading', "'Inter', sans-serif");
        
        genreScreen.classList.add('active');
    }, 500);
}

// Chat Logic
function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // User Message
    addMessage(text, 'user');
    userInput.value = '';

    // Bot Response
    setTimeout(() => {
        const responses = currentGenre.responses;
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'bot');
    }, 1000 + Math.random() * 1000); // Random delay 1-2s
}

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}

// Event Listeners
function setupEventListeners() {
    backBtn.addEventListener('click', goBack);
    
    sendBtn.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

// Run
init();

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        // Only remove if we aren't on about/contact pages which should stay scrolled
        if (!window.location.pathname.includes('about.html') && !window.location.pathname.includes('contact.html')) {
            nav.classList.remove('scrolled');
        }
    }
});

// Destination Data
const destinations = [
    {
        name: "Bora Bora, French Polynesia",
        vibe: "beach",
        budget: "luxury",
        tag: "Beach",
        img: "images/beach1.jpg",
        desc: "Overwater bungalows and turquoise lagoons."
    },
    {
        name: "Goa, India",
        vibe: "beach",
        budget: "budget",
        tag: "Beach",
        img: "images/beach2.jpg",
        desc: "Lively beaches, historic churches, and amazing seafood."
    },
    {
        name: "Bali, Indonesia",
        vibe: "temple",
        budget: "budget",
        tag: "Temple",
        img: "images/temple 1.jpg",
        desc: "Spiritual retreats and lush rice terraces."
    },
    {
        name: "Kyoto, Japan",
        vibe: "temple",
        budget: "mid",
        tag: "Temple",
        img: "images/temple 2.jpg",
        desc: "Serene temples and beautiful bamboo forests."
    },
    {
        name: "Paris, France",
        vibe: "city",
        budget: "luxury",
        tag: "City",
        img: "images/paris.jpg",
        desc: "The city of lights, love, and world-class architecture."
    },
    {
        name: "London, UK",
        vibe: "city",
        budget: "mid",
        tag: "City",
        img: "images/london.jpg",
        desc: "Historic landmarks, modern skyscrapers, and vibrant culture."
    }
];

// Recommendation Logic
function getRecommendation() {
    const vibe = document.getElementById('vibe').value;
    const budget = document.getElementById('budget').value;
    const resultsSection = document.getElementById('results-section');
    const grid = document.getElementById('recommendations-grid');

    if (!vibe || !budget) {
        alert("Please select both a vibe and a budget!");
        return;
    }

    // Filter destinations
    const filtered = destinations.filter(d => d.vibe === vibe && d.budget === budget);

    // If no perfect match, show vibe matches
    const displayList = filtered.length > 0 ? filtered : destinations.filter(d => d.vibe === vibe);

    // Clear and Show
    grid.innerHTML = '';
    resultsSection.style.display = 'block';
    
    displayList.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'card glass';
        card.innerHTML = `
            <img src="${dest.img}" alt="${dest.name}" class="card-img">
            <div class="card-content">
                <span class="card-tag">${dest.tag}</span>
                <h3>${dest.name}</h3>
                <p>${dest.desc}</p>
            </div>
        `;
        grid.appendChild(card);
    });

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Simple reveal animation on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

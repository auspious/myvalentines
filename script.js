/**
 * ============================================
 * ELITE ROMANTIC - Valentine's Proposal
 * Enhanced Edition with ALL Photos
 * ============================================
 */

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
    particleCount: 80,
    confettiCount: 200,
    transitionDuration: 1000,
    celebrationDuration: 4000,
    evadeDistance: 150,
    evadeAttempts: 5,
    preloaderMinTime: 2000
};

// ============================================
// ALL COUPLE PHOTOS (31 photos)
// ============================================
const couplePhotos = [
    { src: 'images/couple/01_couple_garden_matching_poses.jpg', caption: 'Where it all began—our beautiful garden moments', featured: true },
    { src: 'images/couple/07_couple_romantic_carry_pose.jpg', caption: 'You swept me off my feet—literally! 💕', featured: true },
    { src: 'images/couple/08_couple_garden_embrace_smiling.jpg', caption: 'That perfect smile that melts my heart', tall: true },
    { src: 'images/couple/09_couple_garden_hug_from_behind.jpg', caption: 'Wrapped in your love' },
    { src: 'images/couple/11_couple_garden_loving_embrace.jpg', caption: 'In your arms, I found my home' },
    { src: 'images/couple/12_couple_playful_airplane_pose.jpg', caption: 'Being silly together is our superpower! ✈️' },
    { src: 'images/couple/13_couple_hugging_garden_romantic.jpg', caption: 'Every hug tells our story' },
    { src: 'images/couple/14_couple_bridal_carry_garden.jpg', caption: 'Practicing for the big day? Maybe... 💍' },
    { src: 'images/couple/15_couple_elegant_blue_outfits.jpg', caption: 'Looking elegant together, always', tall: true },
    { src: 'images/couple/16_couple_couch_selfie_relaxed.jpg', caption: 'Cozy moments at home' },
    { src: 'images/couple/17_couple_outdoor_tree_romantic.jpg', caption: 'Under the shade of our favorite tree' },
    { src: 'images/couple/18_couple_outdoor_tree_smiling.jpg', caption: 'Your smile lights up my world' },
    { src: 'images/couple/19_couple_night_selfie_smiling.jpg', caption: 'Late night adventures with my favorite person 🌙' },
    { src: 'images/couple/20_couple_night_embrace_romantic.jpg', caption: 'Nighttime magic with you' },
    { src: 'images/couple/21_couple_thatched_roof_selfie.jpg', caption: 'That perfect getaway we\'ll never forget' },
    { src: 'images/couple/22_couple_thatched_roof_relaxed.jpg', caption: 'Peace and tranquility, together' },
    { src: 'images/couple/23_couple_thatched_roof_tender.jpg', caption: 'Tender moments that mean everything', tall: true },
    { src: 'images/couple/24_couple_office_casual_selfie.jpg', caption: 'Even work is better with you nearby' },
    { src: 'images/couple/25_couple_station_terminal_smiling.jpg', caption: 'Every journey is better with you by my side' },
    { src: 'images/couple/26_couple_station_terminal_playful.jpg', caption: 'Playful moments, endless memories' },
    { src: 'images/couple/27_couple_closeup_affectionate.jpg', caption: 'Close to you is where I belong 💖' },
    { src: 'images/couple/28_couple_office_work_together.jpg', caption: 'Partners in everything we do' },
    { src: 'images/couple/29_couple_office_smiling.jpg', caption: 'Those office moments that brighten my day' },
    { src: 'images/couple/30_couple_staircase_sweet_selfie.jpg', caption: 'Every step of life, together' },
    { src: 'images/couple/31_couple_intimate_moment_cafe.jpg', caption: 'Quiet, intimate moments I treasure most' },
    { src: 'images/couple/02_couple_family_food_gathering.jpg', caption: 'Making memories with loved ones' },
    { src: 'images/couple/03_couple_garden_casual_pose.jpg', caption: 'Casual days, extraordinary love' },
    { src: 'images/couple/04_couple_backyard_arms_crossed.jpg', caption: 'Standing strong together' },
    { src: 'images/couple/05_couple_outdoor_matching_shirts.jpg', caption: 'Twinning because we\'re winning! 👯' },
    { src: 'images/couple/06_couple_outdoor_casual_pose.jpg', caption: 'Just us, just perfect' },
    { src: 'images/couple/10_group_kitchen_food_preparation.jpg', caption: 'Cooking up love and memories' }
];

// ============================================
// ALL SOLO PHOTOS (42 photos) - "This is Why I Love You"
// ============================================
const soloPhotos = [
    { src: 'images/solo/01_woman_teal_outfit_grassy_field.jpg', caption: 'Your radiant beauty in nature 🌿', featured: true },
    { src: 'images/solo/15_woman_red_dress_red_hat_sunny.jpg', caption: 'Red is definitely your color! ❤️', featured: true },
    { src: 'images/solo/20_woman_red_dress_black_car.jpg', caption: 'Elegant and stunning, always', tall: true },
    { src: 'images/solo/21_woman_floral_top_jeans_garden.jpg', caption: 'Natural beauty in the garden' },
    { src: 'images/solo/02_woman_white_top_black_pants_outdoors.jpg', caption: 'Effortlessly gorgeous' },
    { src: 'images/solo/03_woman_beige_top_smiling_garden.jpg', caption: 'That smile that stops my heart 💕' },
    { src: 'images/solo/04_woman_denim_jacket_white_dress_event.jpg', caption: 'Stylish at every event' },
    { src: 'images/solo/05_woman_newspaper_print_dress_park.jpg', caption: 'Making headlines with your beauty', tall: true },
    { src: 'images/solo/06_woman_mustard_top_near_truck.jpg', caption: 'Golden like sunshine' },
    { src: 'images/solo/07_woman_white_blouse_bucket_hat_park.jpg', caption: 'Summer vibes and beautiful eyes' },
    { src: 'images/solo/08_woman_selfie_with_dried_flowers.jpg', caption: 'Pretty as a flower 🌸' },
    { src: 'images/solo/09_woman_pink_hoodie_selfie_car.jpg', caption: 'Cozy and cute' },
    { src: 'images/solo/10_woman_selfie_resting_on_pillow.jpg', caption: 'Peaceful and perfect' },
    { src: 'images/solo/11_woman_restaurant_with_food_peace_sign.jpg', caption: 'Living your best life ✌️' },
    { src: 'images/solo/12_woman_selfie_eyes_closed_headwrap.jpg', caption: 'Serene beauty' },
    { src: 'images/solo/13_woman_floral_print_top_outdoors.jpg', caption: 'Blooming with grace', tall: true },
    { src: 'images/solo/14_woman_striped_shirt_smiling_blue_sky.jpg', caption: 'Blue skies match your bright spirit' },
    { src: 'images/solo/16_woman_playful_selfie_striped_top.jpg', caption: 'Playful and adorable' },
    { src: 'images/solo/17_woman_pink_shirt_sitting_outdoors.jpg', caption: 'Pretty in pink' },
    { src: 'images/solo/18_woman_striped_cardigan_pink_top.jpg', caption: 'Stylish in stripes' },
    { src: 'images/solo/19_woman_teal_blouse_selfie_crowd.jpg', caption: 'Standing out in any crowd' },
    { src: 'images/solo/22_woman_denim_jacket_floral_dress.jpg', caption: 'Fashion icon vibes 👗' },
    { src: 'images/solo/23_woman_orange_top_selfie.jpg', caption: 'Vibrant like your personality' },
    { src: 'images/solo/24_woman_striped_top_braids_posing.jpg', caption: 'Fierce and fabulous', tall: true },
    { src: 'images/solo/25_woman_car_selfie_white_sweater.jpg', caption: 'Car selfie queen' },
    { src: 'images/solo/26_woman_river_waterfall_peace_sign.jpg', caption: 'Adventure looks good on you' },
    { src: 'images/solo/27_woman_car_grey_hoodie_peace_sign.jpg', caption: 'Cool and collected ✌️' },
    { src: 'images/solo/28_woman_white_top_brown_skirt_garden.jpg', caption: 'Classic and classy' },
    { src: 'images/solo/29_woman_white_top_brown_skirt_garden_2.jpg', caption: 'Every angle is your best angle' },
    { src: 'images/solo/30_woman_white_truck_drink_posing.jpg', caption: 'Living life refreshingly' },
    { src: 'images/solo/31_woman_brown_outfit_park_drink.jpg', caption: 'Autumn beauty 🍂' },
    { src: 'images/solo/32_woman_brown_outfit_park_posing.jpg', caption: 'Earth tones for an angel' },
    { src: 'images/solo/33_woman_brown_outfit_walkway.jpg', caption: 'Walking into my heart', tall: true },
    { src: 'images/solo/34_woman_purple_dress_night_event.jpg', caption: 'Royalty in purple 👑' },
    { src: 'images/solo/35_woman_polka_dots_gift_bags_garden.jpg', caption: 'You are the greatest gift' },
    { src: 'images/solo/36_woman_outdoor_field_uniform.jpg', caption: 'Dedicated and beautiful' },
    { src: 'images/solo/37_woman_car_beige_sweater_smiling.jpg', caption: 'That genuine smile I adore' },
    { src: 'images/solo/38_woman_car_beige_sweater_thoughtful.jpg', caption: 'Lost in thought, still beautiful' },
    { src: 'images/solo/39_woman_orphanage_sign_posing.jpg', caption: 'A heart of gold 💛' },
    { src: 'images/solo/40_woman_blue_top_couch_selfie.jpg', caption: 'Home is wherever you are' },
    { src: 'images/solo/41_woman_staircase_robe_pajamas.jpg', caption: 'Cute even in pajamas! 💤' },
    { src: 'images/solo/42_woman_bedroom_eating_snack.jpg', caption: 'Real moments, real love' }
];

// ============================================
// STATE
// ============================================
let state = {
    isMusicPlaying: false,
    evadeCount: 0,
    hasAnsweredYes: false,
    isLoaded: false
};

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initElements();
    initParticles();
    initPreloader();
});

function initElements() {
    elements.preloader = document.getElementById('preloader');
    elements.particleCanvas = document.getElementById('particleCanvas');
    elements.confettiCanvas = document.getElementById('confettiCanvas');
    elements.musicToggle = document.getElementById('musicToggle');
    elements.bgMusic = document.getElementById('bgMusic');
    elements.btnYes = document.getElementById('btnYes');
    elements.btnNo = document.getElementById('btnNo');
    elements.rejectionMessage = document.getElementById('rejectionMessage');
    elements.celebrationOverlay = document.getElementById('celebrationOverlay');
    elements.gallerySection = document.getElementById('gallerySection');
    elements.soloSection = document.getElementById('soloSection');
    elements.coupleGallery = document.getElementById('coupleGallery');
    elements.soloGallery = document.getElementById('soloGallery');
    elements.scrollIndicator = document.getElementById('scrollIndicator');
    elements.finale = document.getElementById('finale');
    elements.questionContainer = document.querySelector('.question-container');
    elements.buttonsContainer = document.querySelector('.buttons-container');
    elements.revealTexts = document.querySelectorAll('.reveal-text');
}

function initPreloader() {
    // Preload some images
    preloadCriticalImages();

    setTimeout(() => {
        elements.preloader.classList.add('fade-out');
        setTimeout(() => {
            elements.preloader.style.display = 'none';
            initAnimations();
            initEventListeners();
            initGalleries();
            initScrollReveal();
        }, 800);
    }, CONFIG.preloaderMinTime);
}

function preloadCriticalImages() {
    const criticalImages = [
        ...couplePhotos.slice(0, 6).map(p => p.src),
        ...soloPhotos.slice(0, 6).map(p => p.src)
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ============================================
// PARTICLE SYSTEM (Rose Petals / Stardust)
// ============================================
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height - this.canvas.height;
        this.size = Math.random() * 5 + 2;
        this.speedY = Math.random() * 1.2 + 0.4;
        this.speedX = Math.random() * 0.6 - 0.3;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.6 + 0.2;

        const colors = [
            'rgba(163, 22, 33,',    // Crimson
            'rgba(201, 60, 80,',    // Light crimson
            'rgba(201, 169, 98,',   // Gold
            'rgba(232, 160, 160,',  // Rose
            'rgba(245, 209, 209,',  // Blush
            'rgba(255, 107, 138,'   // Rose petal
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.4;
        this.rotation += this.rotationSpeed;

        if (this.y > this.canvas.height) {
            this.reset();
            this.y = -10;
        }
    }

    draw() {
        this.ctx.save();
        this.ctx.translate(this.x, this.y);
        this.ctx.rotate(this.rotation * Math.PI / 180);

        // Draw petal shape
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, this.size, this.size * 1.5, 0, 0, Math.PI * 2);
        this.ctx.fillStyle = `${this.color}${this.opacity})`;
        this.ctx.fill();

        this.ctx.restore();
    }
}

let particles = [];

function initParticles() {
    const canvas = elements.particleCanvas;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < CONFIG.particleCount; i++) {
        particles.push(new Particle(canvas));
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ============================================
// CONFETTI SYSTEM
// ============================================
class Confetti {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = canvas.width / 2 + (Math.random() - 0.5) * 200;
        this.y = canvas.height / 2;
        this.size = Math.random() * 12 + 5;
        this.speedX = (Math.random() - 0.5) * 25;
        this.speedY = Math.random() * -25 - 10;
        this.gravity = 0.4;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 15 - 7.5;
        this.opacity = 1;

        const colors = ['#A31621', '#C9A962', '#E8A0A0', '#F5D1D1', '#FFD700', '#FF69B4', '#FF6B8A', '#E8D5A3'];
        this.color = colors[Math.floor(Math.random() * colors.length)];

        this.shape = Math.random() > 0.4 ? 'heart' : 'circle';
    }

    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.opacity -= 0.006;
        this.speedX *= 0.99;
    }

    draw() {
        if (this.opacity <= 0) return;

        this.ctx.save();
        this.ctx.translate(this.x, this.y);
        this.ctx.rotate(this.rotation * Math.PI / 180);
        this.ctx.globalAlpha = this.opacity;

        if (this.shape === 'heart') {
            this.drawHeart();
        } else {
            this.ctx.beginPath();
            this.ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            this.ctx.fillStyle = this.color;
            this.ctx.fill();
        }

        this.ctx.restore();
    }

    drawHeart() {
        const size = this.size;
        this.ctx.beginPath();
        this.ctx.moveTo(0, size / 4);
        this.ctx.bezierCurveTo(size / 2, -size / 4, size, size / 4, 0, size);
        this.ctx.bezierCurveTo(-size, size / 4, -size / 2, -size / 4, 0, size / 4);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();
    }

    isAlive() {
        return this.opacity > 0 && this.y < this.canvas.height + 50;
    }
}

function launchConfetti() {
    const canvas = elements.confettiCanvas;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let confetti = [];

    for (let i = 0; i < CONFIG.confettiCount; i++) {
        setTimeout(() => {
            confetti.push(new Confetti(canvas));
        }, i * 10);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti = confetti.filter(c => c.isAlive());

        confetti.forEach(c => {
            c.update();
            c.draw();
        });

        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// ============================================
// TEXT ANIMATIONS
// ============================================
function initAnimations() {
    setTimeout(() => {
        animateText(elements.revealTexts[0], () => {
            setTimeout(() => {
                animateText(elements.revealTexts[1], () => {
                    setTimeout(showQuestion, 1000);
                });
            }, 600);
        });
    }, 500);
}

function animateText(element, callback) {
    element.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';

    setTimeout(callback, 1500);
}

function showQuestion() {
    elements.questionContainer.classList.remove('hidden');
    elements.questionContainer.style.transition = 'opacity 1s ease, transform 1s ease';
    elements.questionContainer.style.opacity = '1';
    elements.questionContainer.style.transform = 'scale(1)';

    setTimeout(() => {
        elements.buttonsContainer.classList.remove('hidden');
        elements.buttonsContainer.style.transition = 'opacity 0.8s ease';
        elements.buttonsContainer.style.opacity = '1';
    }, 800);
}

// ============================================
// EVENT LISTENERS
// ============================================
function initEventListeners() {
    elements.musicToggle.addEventListener('click', toggleMusic);
    elements.btnYes.addEventListener('click', handleYesClick);
    elements.btnNo.addEventListener('mouseenter', handleNoHover);
    elements.btnNo.addEventListener('click', handleNoClick);
    elements.btnNo.addEventListener('touchstart', handleNoHover);
    document.addEventListener('keydown', handleKeyboard);
}

function toggleMusic() {
    const iconOn = elements.musicToggle.querySelector('.icon-music-on');
    const iconOff = elements.musicToggle.querySelector('.icon-music-off');

    if (state.isMusicPlaying) {
        elements.bgMusic.pause();
        iconOn.classList.remove('hidden');
        iconOff.classList.add('hidden');
    } else {
        elements.bgMusic.volume = 0.3;
        elements.bgMusic.play().catch(e => console.log('Audio play failed:', e));
        iconOn.classList.add('hidden');
        iconOff.classList.remove('hidden');
    }

    state.isMusicPlaying = !state.isMusicPlaying;
}

function handleYesClick() {
    if (state.hasAnsweredYes) return;
    state.hasAnsweredYes = true;

    // Show celebration
    elements.celebrationOverlay.classList.remove('hidden');
    elements.celebrationOverlay.style.opacity = '1';
    elements.celebrationOverlay.style.visibility = 'visible';

    // Launch confetti
    launchConfetti();

    // Auto-play music
    if (!state.isMusicPlaying) {
        toggleMusic();
    }

    // Transition after celebration
    setTimeout(() => {
        elements.celebrationOverlay.style.opacity = '0';

        setTimeout(() => {
            elements.celebrationOverlay.classList.add('hidden');

            // Show all sections
            showSection(elements.gallerySection);
            showSection(elements.soloSection);
            showSection(elements.finale);

            // Show scroll indicator
            elements.scrollIndicator.classList.remove('hidden');
            elements.scrollIndicator.style.opacity = '1';
            elements.scrollIndicator.style.visibility = 'visible';

            // Smooth scroll
            setTimeout(() => {
                elements.gallerySection.scrollIntoView({ behavior: 'smooth' });
            }, 600);

        }, 1000);
    }, CONFIG.celebrationDuration);
}

function showSection(section) {
    section.classList.remove('hidden');
    section.style.opacity = '1';
    section.style.visibility = 'visible';
}

function handleNoHover(e) {
    if (state.evadeCount >= CONFIG.evadeAttempts) return;

    const btn = elements.btnNo;
    const container = elements.buttonsContainer;
    const containerRect = container.getBoundingClientRect();

    const maxX = containerRect.width - btn.offsetWidth;
    const maxY = 120;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    btn.classList.add('evading');
    btn.style.transform = `translate(${newX}px, ${newY}px)`;

    state.evadeCount++;

    if (state.evadeCount >= CONFIG.evadeAttempts) {
        setTimeout(() => {
            elements.rejectionMessage.classList.remove('hidden');
            elements.rejectionMessage.style.opacity = '1';
            elements.rejectionMessage.style.visibility = 'visible';
            btn.style.transform = 'translate(0, 0)';
        }, 500);
    }
}

function handleNoClick(e) {
    e.preventDefault();
    handleNoHover(e);
}

function handleKeyboard(e) {
    if (e.key === 'm' || e.key === 'M') {
        toggleMusic();
    }
}

// ============================================
// GALLERY SYSTEM
// ============================================
function initGalleries() {
    createGallery(elements.coupleGallery, couplePhotos, false);
    createGallery(elements.soloGallery, soloPhotos, true);
}

function createGallery(container, photos, isSolo) {
    const heartSVG = `<svg class="photo-card-heart-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>`;

    photos.forEach((photo, index) => {
        const card = document.createElement('div');
        card.className = 'photo-card reveal-on-scroll';

        if (photo.featured) card.classList.add('featured');
        if (photo.tall) card.classList.add('tall');

        // Add staggered delay
        card.classList.add(`delay-${(index % 5) + 1}`);

        card.innerHTML = `
            <div class="photo-card-inner">
                <div class="photo-card-image-wrapper">
                    <img 
                        src="${photo.src}" 
                        alt="${photo.caption}" 
                        class="photo-card-image"
                        loading="lazy"
                    >
                    <div class="photo-card-overlay">
                        <span class="photo-card-heart">${heartSVG}</span>
                    </div>
                </div>
                <p class="photo-card-caption">${photo.caption}</p>
            </div>
        `;

        container.appendChild(card);
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// LAZY LOAD REMAINING IMAGES
// ============================================
function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '100px'
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading after galleries are created
setTimeout(lazyLoadImages, 100);

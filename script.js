// Hero Section - Background Image Slider
const heroImages = [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1566847438217-76e82d383f84?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&h=800&fit=crop'
];

let currentImageIndex = 0;
const heroBackground = document.getElementById('heroBackground');

function changeHeroBackground() {
    currentImageIndex = (currentImageIndex + 1) % heroImages.length;
    heroBackground.style.backgroundImage = `url(${heroImages[currentImageIndex]})`;
}

// Change background every 4 seconds
setInterval(changeHeroBackground, 4000);

// Hero Section - Floating Particles
function createParticles() {
    const particlesContainer = document.getElementById('heroParticles');
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 8px;
            height: 8px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
        `;
        
        particlesContainer.appendChild(particle);
        
        // Animate particle
        animateParticle(particle);
    }
}

function animateParticle(particle) {
    const duration = 3000 + Math.random() * 2000;
    const delay = Math.random() * 5000;
    
    function animate() {
        particle.style.transform = `translateY(-100px)`;
        particle.style.opacity = '1';
        
        setTimeout(() => {
            particle.style.transform = `translateY(-200px)`;
            particle.style.opacity = '0';
        }, duration / 2);
        
        setTimeout(() => {
            particle.style.transform = `translateY(0px)`;
            particle.style.opacity = '0';
            animate();
        }, duration);
    }
    
    setTimeout(animate, delay);
}

// Initialize particles
createParticles();

// Stats Animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                const suffix = entry.target.parentElement.querySelector('.stat-suffix').textContent;
                
                let current = 0;
                const increment = target / 100;
                const duration = 2000;
                const stepTime = duration / 100;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    if (suffix === 'M') {
                        entry.target.textContent = (current / 1000).toFixed(1);
                    } else {
                        entry.target.textContent = Math.floor(current).toLocaleString();
                    }
                }, stepTime);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Sports Cards Animation
function initializeSportsCards() {
    const sportCards = document.querySelectorAll('.sport-card');
    
    sportCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Workout Tracker Functionality
class WorkoutTracker {
    constructor() {
        this.workouts = {
            'pushups': { name: 'Push-ups', duration: 60, target: 20, emoji: '💪' },
            'squats': { name: 'Squats', duration: 90, target: 25, emoji: '🦵' },
            'plank': { name: 'Plank', duration: 60, target: 60, emoji: '🔥' },
            'jumping-jacks': { name: 'Jumping Jacks', duration: 45, target: 30, emoji: '⚡' }
        };
        
        this.currentWorkout = 'pushups';
        this.isActive = false;
        this.timeLeft = this.workouts[this.currentWorkout].duration;
        this.reps = 0;
        this.timer = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateDisplay();
    }
    
    bindEvents() {
        // Workout selection
        document.querySelectorAll('.workout-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const workout = e.currentTarget.dataset.workout;
                this.selectWorkout(workout);
            });
        });
        
        // Control buttons
        document.getElementById('startBtn').addEventListener('click', () => {
            this.toggleTimer();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetTimer();
        });
        
        document.getElementById('addRepBtn').addEventListener('click', () => {
            this.addRep();
        });
    }
    
    selectWorkout(workoutKey) {
        document.querySelectorAll('.workout-option').forEach(option => {
            option.classList.remove('active');
        });
        document.querySelector(`[data-workout="${workoutKey}"]`).classList.add('active');
        
        this.currentWorkout = workoutKey;
        this.isActive = false;
        this.timeLeft = this.workouts[workoutKey].duration;
        this.reps = 0;
        
        this.updateDisplay();
    }
    
    toggleTimer() {
        this.isActive = !this.isActive;
        
        if (this.isActive) {
            this.startTimer();
        } else {
            this.pauseTimer();
        }
        
        this.updateDisplay();
    }
    
    startTimer() {
        const startBtn = document.getElementById('startBtn');
        startBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        startBtn.classList.add('pause');
        
        document.getElementById('addRepBtn').style.display = 'inline-block';
        document.getElementById('completionBadge').style.display = 'none';
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.completeWorkout();
            }
        }, 1000);
    }
    
    pauseTimer() {
        clearInterval(this.timer);
        
        const startBtn = document.getElementById('startBtn');
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        startBtn.classList.remove('pause');
        
        document.getElementById('addRepBtn').style.display = 'none';
    }
    
    resetTimer() {
        this.isActive = false;
        this.timeLeft = this.workouts[this.currentWorkout].duration;
        this.reps = 0;
        
        clearInterval(this.timer);
        
        const startBtn = document.getElementById('startBtn');
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        startBtn.classList.remove('pause');
        
        document.getElementById('addRepBtn').style.display = 'none';
        document.getElementById('completionBadge').style.display = 'none';
        
        this.updateDisplay();
    }
    
    addRep() {
        if (this.isActive) {
            this.reps++;
            this.updateDisplay();
        }
    }
    
    completeWorkout() {
        this.isActive = false;
        clearInterval(this.timer);
        
        const startBtn = document.getElementById('startBtn');
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        startBtn.classList.remove('pause');
        
        document.getElementById('addRepBtn').style.display = 'none';
        document.getElementById('completionBadge').style.display = 'block';
        
        this.updateDisplay();
    }
    
    updateDisplay() {
        const workout = this.workouts[this.currentWorkout];
        document.getElementById('currentWorkoutEmoji').textContent = workout.emoji;
        document.getElementById('currentWorkoutName').textContent = workout.name;
        
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        document.getElementById('timerText').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        const progress = ((workout.duration - this.timeLeft) / workout.duration) * 100;
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (progress / 100) * circumference;
        document.getElementById('progressCircle').style.strokeDashoffset = offset;
        
        document.getElementById('currentReps').textContent = this.reps;
        document.getElementById('targetReps').textContent = workout.target;
    }
}

// Smooth Scroll, Parallax, Button Effects & Initialization
document.addEventListener('DOMContentLoaded', function() {
    animateStats();
    initializeSportsCards();
    new WorkoutTracker();
    initializeScrollAnimations();
    initializeParallax();
    initializeButtonEffects();
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });
});

function handleResize() {
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.stat-card').forEach(card => {
            card.style.marginBottom = '1rem';
        });
    }
}

window.addEventListener('resize', handleResize);
handleResize();

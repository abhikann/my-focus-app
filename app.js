const appBody = document.getElementById('app-body');
const goalInput = document.getElementById('goal-input');
const goalDisplay = document.getElementById('goal-display');
const timeDisplay = document.getElementById('time-display');
const toggleBtn = document.getElementById('toggle-btn');
const resetBtn = document.getElementById('reset-btn');
const toggleText = document.getElementById('toggle-text');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const customTimeInput = document.getElementById('custom-time-input');
const presetTimeSelect = document.getElementById('preset-time-select');
const setTimeBtn = document.getElementById('set-time-btn');

// Timer State
let POMODORO_TIME_SEC = 25 * 60;
let timeRemaining = POMODORO_TIME_SEC;
let timerInterval = null;
let isRunning = false;

// Format time as MM:SS
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

// Update DOM
function updateTimeDisplay() {
    timeDisplay.textContent = formatTime(timeRemaining);
}

// Goal Input Logic
goalInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && this.value.trim() !== '') {
        const goal = this.value.trim();
        this.classList.add('hidden');
        goalDisplay.textContent = `Focusing on: ${goal}`;
        goalDisplay.classList.remove('hidden');
    }
});

goalDisplay.addEventListener('click', function () {
    // Allow editing goal by clicking on it
    this.classList.add('hidden');
    goalInput.classList.remove('hidden');
    goalInput.focus();
});

// Timer Logic
function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    appBody.classList.replace('bg-slate-900', 'bg-emerald-900');
    toggleText.textContent = 'Pause';
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    toggleBtn.classList.replace('bg-indigo-600', 'bg-amber-500');
    toggleBtn.classList.replace('hover:bg-indigo-500', 'hover:bg-amber-400');
    toggleBtn.classList.replace('hover:shadow-indigo-500/25', 'hover:shadow-amber-500/25');

    timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateTimeDisplay();
        } else {
            handleTimerComplete();
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    isRunning = false;
    appBody.classList.replace('bg-emerald-900', 'bg-slate-900');
    clearInterval(timerInterval);
    toggleText.textContent = 'Resume';
    pauseIcon.classList.add('hidden');
    playIcon.classList.remove('hidden');
    toggleBtn.classList.replace('bg-amber-500', 'bg-indigo-600');
    toggleBtn.classList.replace('hover:bg-amber-400', 'hover:bg-indigo-500');
    toggleBtn.classList.replace('hover:shadow-amber-500/25', 'hover:shadow-indigo-500/25');
}

function resetTimer() {
    pauseTimer();
    timeRemaining = POMODORO_TIME_SEC;
    updateTimeDisplay();
    toggleText.textContent = 'Start';
}

function handleTimerComplete() {
    pauseTimer();
    // Play a gentle success sound using Web Audio API
    playSuccessSound();
}

function playSuccessSound() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const context = new AudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, i) => {
        const osc = context.createOscillator();
        const gainNode = context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, context.currentTime + i * 0.15);
        
        gainNode.gain.setValueAtTime(0, context.currentTime + i * 0.15);
        gainNode.gain.linearRampToValueAtTime(0.3, context.currentTime + i * 0.15 + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + i * 0.15 + 1);

        osc.connect(gainNode);
        gainNode.connect(context.destination);

        osc.start(context.currentTime + i * 0.15);
        osc.stop(context.currentTime + i * 0.15 + 1.5);
    });
}

// Event Listeners
toggleBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

resetBtn.addEventListener('click', resetTimer);

setTimeBtn.addEventListener('click', () => {
    if (isRunning) return; // Prevent changing time while active

    let newMinutes = 25;

    // Use custom input if provided and > 0, otherwise fallback to preset dropdown
    if (customTimeInput.value && parseInt(customTimeInput.value) > 0) {
        newMinutes = parseInt(customTimeInput.value);
    } else {
        newMinutes = parseInt(presetTimeSelect.value);
    }

    POMODORO_TIME_SEC = newMinutes * 60;
    timeRemaining = POMODORO_TIME_SEC;
    updateTimeDisplay();
    
    // Clear custom input to reset UI state
    customTimeInput.value = '';
});

// Initialize
updateTimeDisplay();

// Ensure video plays automatically
const video = document.getElementById('main-video');
const startButton = document.getElementById('start-button');

// Try to autoplay with sound, fallback to muted if blocked
video.addEventListener('loadeddata', () => {
    video.muted = false;
    video.play().catch(e => {
        console.log('Autoplay with sound prevented, trying muted:', e);
        video.muted = true;
        video.play().catch(err => {
            console.log('All autoplay prevented:', err);
        });
    });
});

// Unmute on any user interaction
document.addEventListener('click', () => {
    if (video.muted) {
        video.muted = false;
        console.log('Video unmuted after user interaction');
    }
}, { once: true });

// Get close button and text box
const closeButton = document.getElementById('close-button');
const textBox = document.getElementById('text-box');

// Start button functionality
startButton.addEventListener('click', () => {
    console.log('Start button clicked!');
    // Pause the video when entering text mode
    video.pause();
    
    // Hide the video and start button
    video.style.display = 'none';
    startButton.style.display = 'none';
    
    // Show the background image, close button, and text box
    document.body.style.backgroundImage = 'url("./assets/images/BG - HOLOBOX SAMPLE.jpg")';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    closeButton.style.display = 'flex';
    textBox.style.display = 'block';
});

// Close button functionality
closeButton.addEventListener('click', () => {
    console.log('Close button clicked!');
    // Hide the background image, close button, and text box
    document.body.style.backgroundImage = 'none';
    closeButton.style.display = 'none';
    textBox.style.display = 'none';
    
    // Show the video and start button again
    video.style.display = 'block';
    startButton.style.display = 'flex';
    
    // Restart the video from the beginning with a small delay
    setTimeout(() => {
        video.currentTime = 0;
        video.muted = false;
        video.volume = 1.0;
        video.play().then(() => {
            console.log('Video restarted successfully');
        }).catch(e => {
            console.log('Video restart failed:', e);
        });
    }, 100);
    
    console.log('Returning to video view');
});
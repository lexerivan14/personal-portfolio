// Wrapping everything in DOMContentLoaded guarantees every element below
// (menu icon, live-time, timeline items, cursor preview box) already
// exists in the DOM before we try to grab it with getElementById/querySelector.
document.addEventListener('DOMContentLoaded', () => {

    // --- 0. MOBILE MENU TOGGLE ---
    const menuIcon = document.querySelector('#menu-icon');
    const navLinks = document.querySelector('.nav-links');

    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- 1. LIVE CLOCK LOGIC (Philippines Timezone) ---
    function updateLiveTime() {
        const timeElement = document.getElementById('live-time');
        const dateElement = document.getElementById('live-date');
        if (!timeElement && !dateElement) return;

        const now = new Date();

        if (timeElement) {
            const timeParts = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Manila',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).formatToParts(now);
            const hh = timeParts.find(p => p.type === 'hour').value;
            const mm = timeParts.find(p => p.type === 'minute').value;
            timeElement.innerHTML = `${hh}<br>${mm}`;
        }

        if (dateElement) {
            const dateParts = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Manila',
                day: '2-digit',
                month: 'short'
            }).formatToParts(now);
            const day = dateParts.find(p => p.type === 'day').value;
            const month = dateParts.find(p => p.type === 'month').value.toUpperCase();
            dateElement.textContent = `${day}.${month}`;
        }
    }
    updateLiveTime();
    setInterval(updateLiveTime, 1000);

    // --- 2. FLOATING CURSOR VIDEO PREVIEW LOGIC ---
    const previewBox = document.getElementById('cursor-video-preview');
    const previewVideo = document.getElementById('preview-video');

    // Bail out gracefully if the preview markup isn't present, instead of
    // throwing and breaking the rest of the script.
    if (previewBox && previewVideo) {

        let mouseX = 0;
        let mouseY = 0;

        // Keeps the (now larger) preview box from being cut off at screen edges
        function positionPreview() {
            const offset = 20;
            const rect = previewBox.getBoundingClientRect();
            let x = mouseX + offset;
            let y = mouseY + offset;

            if (x + rect.width > window.innerWidth) {
                x = mouseX - rect.width - offset;
            }
            if (y + rect.height > window.innerHeight) {
                y = mouseY - rect.height - offset;
            }

            previewBox.style.left = `${Math.max(0, x)}px`;
            previewBox.style.top = `${Math.max(0, y)}px`;
        }

        // Continuously track mouse coordinates globally
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (previewBox.classList.contains('active')) {
                positionPreview();
            }
        });

        // Attach hover events to every project card that contains a video
        document.querySelectorAll('.timeline-item').forEach(item => {
            const video = item.querySelector('video');
            if (!video) return;

            item.addEventListener('mouseenter', () => {
                const videoSrc = video.getAttribute('src');
                if (!videoSrc) return;

                // Only swap the source (and restart playback) if it's actually changing
                if (!previewVideo.src.endsWith(videoSrc)) {
                    previewVideo.src = videoSrc;
                }
                previewVideo.currentTime = 0;
                previewVideo.play().catch(error => console.log('Playback error:', error));

                // Snap the preview box to the current cursor position instantly
                previewBox.classList.add('active');
                positionPreview();
            });

            item.addEventListener('mouseleave', () => {
                previewVideo.pause();
                previewVideo.currentTime = 0;
                previewBox.classList.remove('active');
            });
        });

        // Also hide the preview if the cursor leaves the browser window entirely
        document.addEventListener('mouseleave', () => {
            previewVideo.pause();
            previewBox.classList.remove('active');
        });
    }

});

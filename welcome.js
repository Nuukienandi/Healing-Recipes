
const startBtn = document.getElementById('startBtn');
const learnBtn = document.getElementById('learnBtn');
const closeBtn = document.getElementById('closeBtn');
const drawerOverlay = document.getElementById('drawerOverlay');
const chevronIcon = document.querySelector('.chevron-icon');


startBtn.addEventListener('click', function() {
    // Add a nice exit animation before navigating
    document.querySelector('.welcome-container').style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        window.location.href = 'onboarding.html';
    }, 500);
});


learnBtn.addEventListener('click', function() {
    drawerOverlay.classList.add('active');
    chevronIcon.classList.add('rotated');
    document.body.style.overflow = 'hidden';
});


closeBtn.addEventListener('click', function() {
    closeDrawer();
});


drawerOverlay.addEventListener('click', function(e) {
    if (e.target === drawerOverlay) {
        closeDrawer();
    }
});


function closeDrawer() {
    drawerOverlay.classList.remove('active');
    chevronIcon.classList.remove('rotated');
    document.body.style.overflow = '';
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(style);


document.getElementById('drawerContent').addEventListener('click', function(e) {
    e.stopPropagation();
});
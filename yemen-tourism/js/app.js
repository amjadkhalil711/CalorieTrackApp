document.addEventListener('DOMContentLoaded', () => {
    console.log('Yemen Tourism App Initialized');

    const modal = document.getElementById('modal-placeholder');
    const closeModalBtn = document.querySelector('.close-modal');
    const ctaButton = document.querySelector('.cta-button');

    // Example Modal Interaction
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            if (modal) {
                modal.style.display = 'flex';
                modal.setAttribute('aria-hidden', 'false');
                const modalBody = document.getElementById('modal-body');
                if (modalBody) {
                    modalBody.innerHTML = '<h3>مرحباً بكم في اليمن</h3><p>استعد لتجربة لا تنسى!</p>';
                }
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modal) {
                modal.style.display = 'none';
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    });

    // Close Landmark Detail
    const closeDetailBtn = document.querySelector('.close-detail');
    const landmarkSection = document.getElementById('landmark-detail');

    if (closeDetailBtn && landmarkSection) {
        closeDetailBtn.addEventListener('click', () => {
            landmarkSection.style.display = 'none';
            landmarkSection.setAttribute('aria-hidden', 'true');
        });
    }
});

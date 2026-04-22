document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openRsvp');
    const closeBtn = document.getElementById('closeRsvp');
    const modal = document.getElementById('rsvpModal');
    const form = document.getElementById('rsvpForm');

    // Open logic
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }

    // Close logic
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Close on out-click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // Capture form submission to simple redirect (in a real app, this would be an AJAX call)
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Redirect to thank you page
            window.location.href = form.getAttribute('action');
        });
    }
});

let toastTimeout;

function showToast(message, type = 'success') {
    let toast = document.querySelector('.toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.setAttribute('aria-atomic', 'true');
        document.body.append(toast);
    }

    window.clearTimeout(toastTimeout);
    toast.className = type === 'error' ? 'toast toast-error' : 'toast';
    toast.textContent = message;
    toast.hidden = false;
    toastTimeout = window.setTimeout(() => {
        toast.hidden = true;
    }, 3500);
}

document.addEventListener('click', (event) => {
    const bookLink = event.target.closest('a[href="#booking"]');

    if (!bookLink) {
        return;
    }

    const bookingSection = document.querySelector('#booking');

    if (!bookingSection) {
        return;
    }

    event.preventDefault();
    bookingSection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
    });
    bookingSection.focus({ preventScroll: true });
    showToast('Taking you to the ticket booking form.');
});

document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        showToast('Your details are valid. This demo does not submit a real booking.');
    });
});

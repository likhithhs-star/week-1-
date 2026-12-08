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

const navigationToggle = document.querySelector('.nav-toggle');
const navigationLinks = document.querySelector('#primary-navigation');

if (navigationToggle && navigationLinks) {
    function closeNavigation() {
        navigationLinks.classList.remove('is-open');
        navigationToggle.setAttribute('aria-expanded', 'false');
        navigationToggle.setAttribute('aria-label', 'Open navigation menu');
    }

    navigationToggle.addEventListener('click', () => {
        const isOpen = navigationToggle.getAttribute('aria-expanded') === 'true';
        navigationToggle.setAttribute('aria-expanded', String(!isOpen));
        navigationToggle.setAttribute(
            'aria-label',
            isOpen ? 'Open navigation menu' : 'Close navigation menu'
        );
        navigationLinks.classList.toggle('is-open', !isOpen);
    });

    navigationLinks.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeNavigation();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeNavigation();
        }
    });
}

const teamFilter = document.querySelector('#team-filter');
const matchCards = [...document.querySelectorAll('.match-card')];
const noMatchesMessage = document.querySelector('#no-matches');
const matchCardsContainer = document.querySelector('#match-cards');
const viewButtons = document.querySelectorAll('[data-view]');

if (teamFilter && matchCards.length && noMatchesMessage && matchCardsContainer) {
    teamFilter.addEventListener('change', () => {
        const team = teamFilter.value;
        let visibleCount = 0;

        matchCards.forEach((card) => {
            const isVisible = team === 'all' || card.dataset.teams.split(' ').includes(team);
            card.hidden = !isVisible;
            visibleCount += Number(isVisible);
        });

        noMatchesMessage.hidden = visibleCount > 0;
    });

    viewButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const view = button.dataset.view;
            matchCardsContainer.classList.toggle('is-list-view', view === 'list');
            viewButtons.forEach((viewButton) => {
                viewButton.setAttribute(
                    'aria-pressed',
                    String(viewButton === button)
                );
            });
        });
    });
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

const bookingForm = document.querySelector('#booking-form');
const bookingSummary = document.querySelector('#booking-summary');

if (bookingForm && bookingSummary) {
    const matchSelect = bookingForm.querySelector('#match');
    const standSelect = bookingForm.querySelector('#stand');
    const ticketInput = bookingForm.querySelector('#tickets');
    const summaryMatch = bookingSummary.querySelector('#summary-match');
    const summaryStand = bookingSummary.querySelector('#summary-stand');
    const summaryQuantity = bookingSummary.querySelector('#summary-quantity');
    const summaryUnitPrice = bookingSummary.querySelector('#summary-unit-price');
    const summaryTotal = bookingSummary.querySelector('#summary-total');
    const currency = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    });

    function updateBookingSummary(showConfirmation = false) {
        const selectedMatch = matchSelect.selectedOptions[0];
        const selectedStand = standSelect.selectedOptions[0];
        const quantity = Number(ticketInput.value);
        const hasMatch = Boolean(matchSelect.value);
        const hasStand = Boolean(standSelect.value);
        const validQuantity = ticketInput.value !== ''
            && Number.isInteger(quantity)
            && quantity >= Number(ticketInput.min)
            && quantity <= Number(ticketInput.max);
        const unitPrice = Number(selectedStand.dataset.price);

        summaryMatch.textContent = hasMatch ? selectedMatch.textContent.trim() : 'Not selected';
        summaryStand.textContent = hasStand ? selectedStand.textContent.trim() : 'Not selected';
        summaryQuantity.textContent = validQuantity ? String(quantity) : '—';
        summaryUnitPrice.textContent = hasStand && unitPrice > 0
            ? currency.format(unitPrice)
            : '—';
        summaryTotal.textContent = hasStand && validQuantity && unitPrice > 0
            ? currency.format(unitPrice * quantity)
            : '—';

        if (showConfirmation) {
            showToast('Booking summary updated.');
        }
    }

    matchSelect.addEventListener('change', () => updateBookingSummary(true));
    standSelect.addEventListener('change', () => updateBookingSummary(true));
    ticketInput.addEventListener('input', () => updateBookingSummary());
    ticketInput.addEventListener('change', () => updateBookingSummary(true));
    bookingForm.addEventListener('reset', () => {
        window.setTimeout(() => updateBookingSummary(), 0);
    });

    updateBookingSummary();
}

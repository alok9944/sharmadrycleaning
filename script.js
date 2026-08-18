const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu && nav) {
    menu.addEventListener('click', () => {
        nav.classList.toggle('open');
        menu.textContent = nav.classList.contains('open') ? '×' : '☰';
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menu.textContent = '☰';
        });
    });
}

const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    }),
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const bookingForm = document.querySelector('#booking-form');
const formMessage = document.querySelector('#form-message');

if (bookingForm) {
    bookingForm.addEventListener('submit', event => {
        event.preventDefault();

        const name = document.querySelector('#name').value.trim();
        const phone = document.querySelector('#phone').value.trim();
        const date = document.querySelector('#date').value;
        const service = document.querySelector('#service').value;
        const address = document.querySelector('#address').value.trim();

        const whatsappNumber = '919999999999';

        const message =
            `Hello Sharma Drycleaning,%0A%0A` +
            `I would like to book a pickup.%0A%0A` +
            `Name: ${encodeURIComponent(name)}%0A` +
            `Mobile: ${encodeURIComponent(phone)}%0A` +
            `Pickup Date: ${encodeURIComponent(date)}%0A` +
            `Service: ${encodeURIComponent(service)}%0A` +
            `Address: ${encodeURIComponent(address)}`;

        if (formMessage) {
            formMessage.textContent = 'Opening WhatsApp to confirm your pickup request...';
        }

        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    });
}

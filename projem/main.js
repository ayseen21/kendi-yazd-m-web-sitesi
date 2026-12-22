function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

function sendToWhatsApp(event) {
    event.preventDefault();

    const adInput = document.getElementById('adSoyad');
    const konuInput = document.getElementById('konu');
    const mesajInput = document.getElementById('mesaj');

    if (!adInput || !konuInput || !mesajInput) {
        return;
    }

    const ad = adInput.value.trim();
    const konu = konuInput.value.trim();
    const mesaj = mesajInput.value.trim();

    const metin = `Merhaba Av. Ayşen Doğhan,%0A%0A*Ad Soyad:* ${encodeURIComponent(ad)}%0A*Konu:* ${encodeURIComponent(konu)}%0A*Mesaj:* ${encodeURIComponent(mesaj)}`;
    window.open(`https://wa.me/905511821343?text=${metin}`, '_blank', 'noopener,noreferrer');
}

function filterTariff() {
    const input = document.getElementById('tariffSearch');
    const table = document.getElementById('tariffTable');
    if (!input || !table) {
        return;
    }

    const filter = input.value.toLocaleLowerCase('tr').trim();
    const rows = table.querySelectorAll('tbody tr');

    rows.forEach((row) => {
        if (row.classList.contains('section-row')) {
            row.style.display = filter ? 'none' : '';
            return;
        }

        const text = row.textContent.toLocaleLowerCase('tr');
        row.style.display = text.includes(filter) ? '' : 'none';
    });
}
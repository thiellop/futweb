function iniciarBusca() {
    const termoBusca = document.querySelector('header div input').value.toLowerCase();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const nomeTime = card.querySelector('h2').textContent.toLowerCase();

        if (nomeTime.includes(termoBusca)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

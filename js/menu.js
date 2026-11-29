document.querySelectorAll('.menu-toggle').forEach((botaoMenu) => {
    const menuId = botaoMenu.getAttribute('aria-controls');
    const menu = (menuId && document.getElementById(menuId)) || botaoMenu.nextElementSibling;

    if (!menu || !menu.classList.contains('menu')) {
        return;
    }

    botaoMenu.addEventListener('click', () => {
        const aberto = botaoMenu.getAttribute('aria-expanded') !== 'true';
        menu.classList.toggle('aberto', aberto);
        botaoMenu.classList.toggle('aberto', aberto);
        botaoMenu.setAttribute('aria-expanded', String(aberto));
        botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
});
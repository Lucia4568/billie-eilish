
document.addEventListener('DOMContentLoaded', function () {

    const menuButton = document.querySelector('.menu-button');
    const nav = document.querySelector('.nav');

    if (!menuButton || !nav) {
        return;
    }

    function closeMenu() {

        nav.classList.remove('open');

        menuButton.setAttribute(
            'aria-expanded',
            'false'
        );

        menuButton.setAttribute(
            'aria-label',
            'Открыть меню'
        );

    }

    menuButton.addEventListener('click', function () {

        const isOpen = nav.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Закрыть меню' : 'Открыть меню'
        );

    });

    nav.addEventListener('click', function (event) {

        if (event.target.closest('a')) {
            closeMenu();
        }

    });

    document.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {
            closeMenu();
        }

    });

    document.addEventListener('click', function (event) {

        if (
            !nav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }

    });

});

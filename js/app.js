window.addEventListener('load', () => {
    function updateTheme() {
        userTheme = document.documentElement.getAttribute('data-theme');
        if (userTheme == 'dark') {
            //все изменения для темной темы
            phonePicture.src = 'image/phone-dark-theme.png';
            themeButtonIcon.src = 'image/sun.png';
        }
        else {
            //все изменения для светлой темы
            phonePicture.src = 'image/phone.png';
            themeButtonIcon.src = 'image/moon.png';
        }
    }

    function updateMenu() {
        menuState = !menuState;
        menu.style.display = menuState ? 'block' : 'none';
    }

    //бургер меню
    const burgerMenu = document.getElementById('header__burger');
    const menu = document.getElementById('header__phone__menu');
    const menuElements = document.querySelectorAll('.header__phone__menu__element');
    let menuState = false;

    //картинка телефона (для смены темы)
    let userTheme = document.documentElement.getAttribute('data-theme');
    const phonePicture = document.getElementById('phone__image');

    //кнопка смена меню
    const themeButton = document.getElementById('header__theme-switch-button');
    const themeButtonIcon = document.getElementById('header__theme-switch-image');

    //кнопка вверх
    const topScrollButton = document.getElementById('top-scroll');
    if (window.scrollY > 400) {topScrollButton.style.display = 'block';}
    else {topScrollButton.style.display = 'none';}

    updateTheme();

    burgerMenu.addEventListener('click', () => {
        updateMenu();
    });

    menuElements.forEach((element, index) => {
        element.addEventListener('click', () => {menu.style.display = 'none';});
    });

    themeButton.addEventListener('click', () => {
        userTheme = document.documentElement.getAttribute('data-theme');
        document.documentElement.setAttribute('data-theme', userTheme == 'dark' ? 'light' : 'dark');

        updateTheme();
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {topScrollButton.style.display = 'block';}
        else {topScrollButton.style.display = 'none';}
    });

    topScrollButton.addEventListener('click', () => {
        window.scrollTo({top: 0, behavior: 'smooth'})
    });
});


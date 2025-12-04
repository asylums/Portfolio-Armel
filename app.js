const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

// Toggle mobile menu open/close
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobile_menu.classList.toggle('active');
});

// Change header background on scroll
document.addEventListener('scroll', () => {
    let scroll_position = window.scrollY;
    header.style.backgroundColor = scroll_position > 250 ? "#29323c" : "transparent";
});

// Close menu when clicking a link
menu_item.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobile_menu.classList.remove('active');
    });
});
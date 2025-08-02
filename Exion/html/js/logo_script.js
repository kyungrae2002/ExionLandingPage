document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.fa-youtube')) {
        var style = document.createElement('style');
        style.innerHTML = '.fab, .fa-solid { font-family: "Font Awesome 6 Brands", "Font Awesome 6 Free"; }';
        document.head.appendChild(style);
    }
});


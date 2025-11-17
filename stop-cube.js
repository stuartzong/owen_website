// Stop cube animation completely
document.addEventListener('DOMContentLoaded', function() {
    const cube = document.querySelector('.cube');
    if (cube) {
        cube.style.animation = 'none';
        cube.style.transform = 'rotateX(-15deg) rotateY(25deg)';
    }
});
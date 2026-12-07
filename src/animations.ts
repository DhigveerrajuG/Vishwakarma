export function initAnimations(): void {
    initMobileNav();
}

function initMobileNav(): void {
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navLinksList = document.getElementById('nav-links');
    if (mobileNavToggle && navLinksList) {
        mobileNavToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('open');
        });
        navLinksList.querySelectorAll('.nav-link-item').forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('open');
            });
        });
    }
}

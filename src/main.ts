import { initTheme } from './theme';
import { initAnimations } from './animations';
import { initProjects } from './projects';

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAnimations();
    initProjects();
});

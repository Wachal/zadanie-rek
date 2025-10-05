import initInlineSVG from './inline-svg.js';
import { initTeamList } from './components/team-list.js';

document.addEventListener("DOMContentLoaded", () => {
    initInlineSVG();
    
    initTeamList('[data-team-container]');
});

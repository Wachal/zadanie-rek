import { 
  generateTeamCardHTML, 
  generateSkeletonHTML, 
  generateErrorHTML, 
  generateEmptyHTML 
} from './team-card.js';
import { getTableData } from '../services/api.js';
import { APP_CONFIG } from '../constants/config.js';

let teams = [];
let filteredTeams = [];
let isLoading = false;
let hasLoaded = false;
let container = null;

const showSkeleton = () => {
  const skeletonHTML = Array(5).fill(generateSkeletonHTML()).join('');
  container.innerHTML = skeletonHTML;
};

const renderTeams = (searchTerm = '') => {
  if (filteredTeams.length === 0) {
    showEmpty(searchTerm);
    return;
  }

  const teamsHTML = filteredTeams
    .map(team => generateTeamCardHTML(team))
    .join('');

  container.innerHTML = teamsHTML;
};

const showError = (message) => {
  container.innerHTML = generateErrorHTML(message);
};

const showEmpty = (searchTerm = '') => {
  container.innerHTML = generateEmptyHTML(searchTerm);
};

const loadTeams = async () => {
  if (isLoading) return;
  
  isLoading = true;
  
  try {
    const response = await getTableData();
    
    if (response.success) {
      teams = response.data;
      filteredTeams = [...teams];
      hasLoaded = true;
      renderTeams();
    } else {
      showError(response.error.message);
    }
  } catch (error) {
    console.error('Error loading teams:', error);
    showError('An unexpected error occurred');
  } finally {
    isLoading = false;
  }
};

const searchTeams = (searchTerm) => {
  if (!hasLoaded) return;

  const term = searchTerm.toLowerCase().trim();
  
  if (term === '') {
    filteredTeams = [...teams];
  } else {
    filteredTeams = teams.filter(team => 
      team.strTeam.toLowerCase().includes(term)
    );
  }
  
  renderTeams(searchTerm);
};

const setupScrollListener = () => {
  let scrollTimeout;
  
  window.addEventListener('scroll', () => {
    if (hasLoaded || isLoading) return;
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (window.scrollY > APP_CONFIG.MIN_SCROLL_DISTANCE) {
        loadTeams();
      }
    }, 100);
  });
};

const setupSearchListener = () => {
  const searchInput = document.getElementById('team-search');
  const searchIcon = document.querySelector('.search__icon');
  if (!searchInput || !searchIcon) return;

  let searchTimeout;
  
  const updateSearchIcon = (hasValue) => {
    if (hasValue) {
      searchIcon.src = 'assets/icons/x.svg';
    } else {
      searchIcon.src = 'assets/icons/loupe.svg';
    }
  };

  searchInput.addEventListener('input', (e) => {
    let value = e.target.value;
    value = value.replace(/[^a-zA-Z\s\-']/g, '');
    if (e.target.value !== value) {
      e.target.value = value;
    }
    
    const hasValue = value.trim().length > 0;
    updateSearchIcon(hasValue);
    
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchTeams(value);
    }, APP_CONFIG.DEBOUNCE_DELAY);
  });

  searchInput.addEventListener('keypress', (e) => {
    if (!/[a-zA-Z\s\-']/.test(e.key)) {
      e.preventDefault();
    }
  });

  searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (searchInput.value.trim().length > 0) {
      searchInput.value = '';
      updateSearchIcon(false);
      searchTeams('');
    }
  });
};

export const initTeamList = (containerSelector) => {
  container = document.querySelector(containerSelector);
  
  if (!container) {
    console.error('Element not found:', containerSelector);
    return;
  }

  teams = [];
  filteredTeams = [];
  isLoading = false;
  hasLoaded = false;

  showSkeleton();
  setupScrollListener();
  setupSearchListener();

  return {
    loadTeams,
    searchTeams
  };
};

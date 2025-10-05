const cleanLogoUrl = (logoUrl) => {
    if (!logoUrl) return '';
    return logoUrl.replace(/\/tiny$/, '');
  };
  
  const getFormClass = (result) => {
    switch (result.toUpperCase()) {
      case 'W': return 'shadow-box__form-badge--win';
      case 'D': return 'shadow-box__form-badge--draw';
      case 'L': return 'shadow-box__form-badge--loss';
      default: return '';
    }
  };
  
  const getPositionClass = (teamData) => {
    const position = teamData.intRank || 1;
    if (position <= 3) return 'top-three';
    return 'other-positions';
  };
  
  const generateFormBadges = (form) => {
    if (!form || form.length === 0) return '';
    
    return form.split('').reverse().map(result => {
      const className = getFormClass(result);
      return `<span class="shadow-box__form-badge ${className}">${result}</span>`;
    }).join('');
  };
  
const generateStatsBarHTML = (win, draw, loss) => {
    const totalGames = parseInt(win, 10) + parseInt(draw, 10) + parseInt(loss, 10);
    
    if (totalGames === 0) {
      return `<div class="shadow-box__stats-line"></div>`;
    }
  
    const winPercentage = (win / totalGames) * 100;
    const drawPercentage = (draw / totalGames) * 100;
    const lossPercentage = (loss / totalGames) * 100;
  
    return `
      <div class="shadow-box__stats-line">
        <div class="shadow-box__stats-line-segment shadow-box__stats-line-segment--win" style="width: ${winPercentage}%;"></div>
        <div class="shadow-box__stats-line-segment shadow-box__stats-line-segment--draw" style="width: ${drawPercentage}%;"></div>
        <div class="shadow-box__stats-line-segment shadow-box__stats-line-segment--loss" style="width: ${lossPercentage}%;"></div>
      </div>
    `;
  };
  
  export const generateTeamCardHTML = (teamData) => {
    const { 
      strTeam, 
      strBadge, 
      intPoints, 
      intWin, 
      intLoss, 
      intDraw, 
      strForm, 
      intGoalsFor, 
      intGoalsAgainst 
    } = teamData;
  
    return `
      <div class="shadow-box" data-team="${strTeam}">
        <div class="shadow-box__container">
            <div class="shadow-box__element">
                <div class="shadow-box__tag shadow-box__tag--${getPositionClass(teamData)}">${teamData.intRank}</div>
            </div>
            <div class="shadow-box__element shadow-box__element--second">
                <div class="shadow-box__content">
                  <div class="shadow-box__header">
                      <div class="shadow-box__avatar">
                          <img src="${cleanLogoUrl(strBadge)}" alt="${strTeam} logo" class="shadow-box__logo" />
                      </div>
                      <div class="shadow-box__title">
                          <h3 class="shadow-box__team-name">${strTeam}</h3>
                      </div>
                  </div>
                  
                  <div class="shadow-box__body">
                      ${generateStatsBarHTML(intWin, intDraw, intLoss)}
                      <div class="shadow-box__stats">
                          <div class="shadow-box__stat">
                              <span class="shadow-box__stat-label">W:</span>
                              <span class="shadow-box__stat-value">${intWin}</span>
                          </div>
                          <div class="shadow-box__stat">
                              <span class="shadow-box__stat-label">D:</span>
                              <span class="shadow-box__stat-value">${intDraw}</span>
                          </div>
                          <div class="shadow-box__stat">
                              <span class="shadow-box__stat-label">L:</span>
                              <span class="shadow-box__stat-value">${intLoss}</span>
                          </div>
                      </div>
                  </div>
              </div>
            
                <div class="shadow-box__footer">
                    <button class="shadow-box__button shadow-box__button--primary">
                        ${intPoints} PTS
                    </button>
                </div>
             </div>
        </div>
        
        <div class="shadow-box__container shadow-box__container--bottom">
          <div class="shadow-box__form">
              <span class="shadow-box__form-label">Form:</span>
              <div class="shadow-box__form-badges">
                  ${generateFormBadges(strForm)}
              </div>
          </div>

          <div class="shadow-box__form shadow-box__form--metric">
              <span class="shadow-box__form-label">Goals for:</span>
              <span class="shadow-box__metric-value">${intGoalsFor}</span>
          </div>
          <div class="shadow-box__form shadow-box__form--metric"> 
              <span class="shadow-box__form-label">Goals against:</span>
              <span class="shadow-box__metric-value">${intGoalsAgainst}</span>
          </div>
          <div class="shadow-box__form shadow-box__form--metric">
              <span class="shadow-box__form-label">Goals difference:</span>
              <span class="shadow-box__metric-value">${intGoalsFor - intGoalsAgainst}</span>
          </div>
        </div>
      </div>
    `;
  };
  
  export const generateSkeletonHTML = () => {
    return `
      <div class="shadow-box shadow-box--loading">
        <div class="shadow-box__container">
            <div class="shadow-box__element">
                <div class="shadow-box__placeholder shadow-box__placeholder--tag"></div>
            </div>
            <div class="shadow-box__element shadow-box__element--second">
                <div class="shadow-box__content">
                    <div class="shadow-box__header">
                        <div class="shadow-box__placeholder shadow-box__placeholder--avatar"></div>
                        <div class="shadow-box__placeholder shadow-box__placeholder--title"></div>
                    </div>
                    
                    <div class="shadow-box__body">
                        <div class="shadow-box__placeholder shadow-box__placeholder--line"></div>
                        <div class="shadow-box__placeholder shadow-box__placeholder--line-short"></div>
                    </div>
                </div>
                <div class="shadow-box__footer">
                    <div class="shadow-box__placeholder shadow-box__placeholder--button"></div>
                </div>
            </div>
        </div>
      </div>
    `;
  };
  
  export const generateErrorHTML = (message = 'There was a problem. Please try again later.') => {
    return `
      <div class="shadow-box shadow-box--error">
        <div class="shadow-box__error-content">
          <div class="shadow-box__error-icon">
            <img src="assets/icons/error.svg" alt="" width="48" height="48" loading="lazy" />
          </div>
          <p class="shadow-box__error-message">${message}</p>
        </div>
      </div>
    `;
  };
  
  export const generateEmptyHTML = (searchTerm = '') => {
    const message = searchTerm.trim() 
      ? `No teams found matching "${searchTerm}"`
      : 'No teams found';
      
    return `
      <div class="shadow-box shadow-box--empty">
        <div class="shadow-box__empty-content">
          <div class="shadow-box__empty-icon">
            <img src="assets/icons/ball.svg" alt="" width="40" height="40" loading="lazy" />
          </div>
          <p class="shadow-box__empty-message">${message}</p>
        </div>
      </div>
    `;
  };
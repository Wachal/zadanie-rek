import { API_CONFIG } from '../constants/config.js';

export const getTableData = async () => {
  try {
    const url = `${API_CONFIG.BASE_URL}/${API_CONFIG.ENDPOINTS.PREMIER_LEAGUE_TABLE}`;
    
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data || !data.table) {
      throw new Error('Brak danych z API');
    }

    return {
      success: true,
      data: data.table,
      error: null
    };

  } catch (error) {
    console.error('API Error:', error);
    
    return {
      success: false,
      data: null,
      error: {
        message: error.message
      }
    };
  }
};

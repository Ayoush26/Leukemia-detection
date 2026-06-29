const axios = require('axios');

async function getNCItClinicalData(conceptCode) {
    // Standard NCIt EVS API Endpoint
    const url = `https://api-evsrest.nci.nih.gov/api/v1/concept/ncit/${conceptCode}`;
    
    try {
        const response = await axios.get(url);
        return {
            definition: response.data.definitions[0]?.definition,
            synonyms: response.data.synonyms.map(s => s.name).slice(0, 5),
            hierarchy: response.data.parents.map(p => p.name)
        };
    } catch (error) {
        console.error("NCIt Lookup Failed", error);
        return null;
    }
}


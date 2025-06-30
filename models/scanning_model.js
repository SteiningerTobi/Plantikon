// ScanningModel.js
'use strict';

export default class Scanning_model {
    static identifyPlant(base64Images) {
        const API_KEY = "CqQ6n4PCyItrv5x48Ts7m0TEo1BXDY70kvZTvouwnnYMaRetuR";
        const API_URL = 'https://api.plant.id/v2/identify';

        const data = {
            api_key: API_KEY,
            images: base64Images,
            modifiers: ["crops_fast", "similar_images"],
            plant_language: "en",
            plant_details: [
                "common_names",
                "url",
                "name_authority",
                "wiki_description",
                "taxonomy",
                "synonyms"
            ]
        };

        return fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                return response.json();
            });
    }

    static dataURLtoBase64(dataURL) {
        return dataURL.replace(/^data:image\/(png|jpeg);base64,/, '');
    }
}


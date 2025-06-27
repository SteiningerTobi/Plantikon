// 'use strict';
//
// const fs = require('fs'); // File System | Node.js
// const axios = require('axios'); // HTTP client
// const FormData = require('form-data'); // Readable "multipart/form-data" streams
//
// const PROJECT = 'all'; // try 'weurope' or 'canada'
// const API_URL = 'https://my-api.plantnet.org/v2/identify/' + PROJECT + '?api-key=';
// const API_PRIVATE_KEY = '2b10LroCmTPu1lrSqXxyB8GXTO'; // secret
// const API_SIMSEARCH_OPTION = '&include-related-images=true'; // optional: get most similar images
// const API_LANG = '&lang=fr'; // default: en
//
// const IMAGE_1 = '2239625.webp';
// const ORGAN_1 = 'flower';
//
// (async () => {
//     let form = new FormData();
//
//     form.append('organs', ORGAN_1);
//     form.append('images', fs.createReadStream(IMAGE_1));
//
//     form.append('organs', ORGAN_2);
//     form.append('images', fs.createReadStream(IMAGE_2));
//
//     try {
//         const { status, data } = await axios.post(
//             // list of probable species
//             API_URL + API_PRIVATE_KEY,
//             // list of probable species + most similar images
//             // API_URL + API_PRIVATE_KEY + API_SIMSEARCH_OPTION,
//             // list of probable species + french common names
//             // API_URL + API_PRIVATE_KEY + API_LANG,
//             form, {
//                 headers: form.getHeaders()
//             }
//         );
//
//         console.log('status', status); // should be: 200
//         console.log('data', require('util').inspect(data, false, null, true));
//     } catch (error) {
//         console.error('error', error);
//     }
// })();


document.querySelector('button').onclick = function sendIdentification() {
    const files = [...document.querySelector('input[type=file]').files];
    const promises = files.map((file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const res = event.target.result;
                console.log(res);
                resolve(res);
            }
            reader.readAsDataURL(file)
        })
    })

    Promise.all(promises).then((base64files) => {
        console.log(base64files)

        const data = {
            api_key: "CqQ6n4PCyItrv5x48Ts7m0TEo1BXDY70kvZTvouwnnYMaRetuR",
            images: base64files,
            // modifiers docs: https://github.com/flowerchecker/Plant-id-API/wiki/Modifiers
            modifiers: ["crops_fast", "similar_images"],
            plant_language: "en",
            // plant details docs: https://github.com/flowerchecker/Plant-id-API/wiki/Plant-details
            plant_details: ["common_names",
                "url",
                "name_authority",
                "wiki_description",
                "taxonomy",
                "synonyms"],
        };

        fetch('https://api.plant.id/v2/identify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    })

};

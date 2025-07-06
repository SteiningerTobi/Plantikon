'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
//import ScanningModel from "../../models/scanning_model";
import "./loadingAnimation.js";
import "./resultPlant.js";

export default class PhotoComponent extends Plantikon_Component {
    constructor() {
        super();
        this.savedPhoto = null; // Hier speichern wir das Foto

    }

    template() {
        return /*html*/`
             <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
             </button>
            <div class="contentarea">
                <h1 class="note">Take Photo</h1>
                <div class="note">
                    <div class="camera">
                        <video id="video">Video stream not available.</video>
                    </div>
                    <canvas id="canvas" style="display: none;"></canvas>
                    <div class="output">
                        <img id="photo" alt="The screen capture will appear in this box." />
                    </div>
                </div>
                
                <div class="info buttons cameraBtn">
                    <button id="startbutton" class="Obutton">Take photo</button>
                </div>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        let width = 320;
        let height = 0;
        let streaming = false;

        let video = this.querySelector("#video");
        let canvas = this.querySelector("#canvas");
        let photo = this.querySelector("#photo");
        let startbutton = this.querySelector("#startbutton");

        navigator.mediaDevices
            .getUserMedia({
                video: { facingMode: "environment" },// Rückkamera
                audio: false
            })
            .then((stream) => {
                video.srcObject = stream;
                video.play();
                this.stream = stream;
            })
            .catch((err) => {
                console.error(`An error occurred: ${err}`);
            });

        video.addEventListener("canplay", () => {
            if (!streaming) {
                height = video.videoHeight / (video.videoWidth / width);
                video.setAttribute("width", width);
                video.setAttribute("height", height);
                canvas.width = width;
                canvas.height = height;
                streaming = true;
            }
        });

        startbutton.addEventListener("click", (ev) => {
            this.takeAndSavePicture(video, canvas, photo, width, height);
            ev.preventDefault();
        });

        this.clearPhoto(canvas, photo, width, height);

        this.querySelector(".back-btn").addEventListener("click", () => {
            this.stopCamera();
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });

        this.querySelectorAll(".nav-link").forEach(el => {
            el.addEventListener("click", () => {
                this.stopCamera();
            });
        });

    }

    clearPhoto(canvas, photo, width, height) {
        let context = canvas.getContext("2d");
        context.fillStyle = "#AAA";
        context.fillRect(0, 0, width, height);

        const data = canvas.toDataURL("image/png");
        photo.setAttribute("src", data);
    }

    takeAndSavePicture(video, canvas, photo, width, height) {
        let context = canvas.getContext("2d");
        if (width && height) {
            canvas.width = width;
            canvas.height = height;
            context.drawImage(video, 0, 0, width, height);

            const data = canvas.toDataURL("image/png");
            photo.setAttribute("src", data);

            // Foto direkt speichern
            this.savedPhoto = data;
            console.log("Saved photo:", this.savedPhoto);

            // Kamera stoppen
            this.stopCamera();

            // Zuerst Loading Animation anzeigen
            this.innerHTML = `<loading-animation></loading-animation>`;

            // 1. Bild als Base64 vorbereiten
            const base64 = data.replace(/^data:image\/(png|jpeg);base64,/, '');

            // DAS IST DIE EIGENTLICHE FETCH LOGIK!, ANDERER BLOCK AuS DEV_GRÜNDEN
            // // 2. Request-Daten vorbereiten
            const payload = {
                api_key: "b389Wq5yvOlUXlELznGbCBabP81Zo0udIC4zQgd05ZXaxmGRD3",
                images: [base64],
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

            // 3. Fetch-Request senden
            fetch('https://api.plant.id/v2/identify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })
                .then(response => response.json())
                .then(result => {
                    console.log('Plant ID Result:', result);

                    const plant = result?.suggestions?.[0];

                    const cleanResult = {
                        plant_name: plant.plant_name || "Unknown",
                        common_names: plant.plant_details?.common_names || [],
                        genus: plant.plant_details?.structured_name?.genus || "—"
                        // ,description: plant.plant_details?.wiki_description?.value || ""
                    };

                    this.dispatchEvent(new CustomEvent('identificationComplete', {
                        bubbles: true,
                        detail: {
                            photoData: this.savedPhoto,
                            scanResult: cleanResult
                        }
                    }));

                })
                .catch(error => {
                    console.error('Plant ID Error:', error);
                });

            //DAS IST DIE EIGENTLICHE FETCH LOGIK!, ANDERER BLOCK AuS DEV_GRÜNDEN
            // 2. Request-Daten vorbereiten
            // const payload = {
            //     api_key: "CqQ6n4PCyItrv5x48Ts7m0TEo1BXDY70kvZTvouwnnYMaRetuR",
            //     images: [base64],
            //     modifiers: ["crops_fast", "similar_images"],
            //     plant_language: "en",
            //     plant_details: [
            //         "common_names",
            //         "url",
            //         "name_authority",
            //         "wiki_description",
            //         "taxonomy",
            //         "synonyms"
            //     ]
            // };

            // 3. Fetch-Request senden
            // ... innerhalb takeAndSavePicture()

            // fetch('https://api.plant.id/v2/identify', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify(payload)
            // })
            //     .then(response => response.json())
            //     .then(result => {
            //         console.log('🌱 Plant ID Result:', result);
            //
            //         const firstSuggestion = result?.suggestions?.[0];
            //         if (!firstSuggestion) {
            //             console.warn("⚠️ Keine gültige Pflanzen-Vorschläge vorhanden.");
            //             return;
            //         }
            //
            //         // // Falls plant_details fehlt, initialisieren
            //         // if (!firstSuggestion.plant_details) {
            //         //     firstSuggestion.plant_details = {};
            //         // }
            //         //
            //         // // Dummywerte setzen, falls nicht vorhanden
            //         // if (!firstSuggestion.plant_details.water) {
            //         //     firstSuggestion.plant_details.water = Math.floor(Math.random() * 15); // int 0–14
            //         // }
            //         //
            //         // if (!firstSuggestion.plant_details.light) {
            //         //     firstSuggestion.plant_details.light = "medium";
            //         // }
            //
            //         this.dispatchEvent(new CustomEvent('identificationComplete', {
            //             bubbles: true,
            //             detail: {
            //                 photoData: this.savedPhoto,
            //                 scanResult: result
            //             }
            //         }));
            //     })
            //     .catch(error => {
            //         console.error('❌ Plant ID Error:', error);
            //     });



//////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////TESTING////////////////////////////////////////////////////
//             const USE_MOCK_DATA = true; // Für Entwicklung auf true setzen
//
//             const MOCK_RESULT = {
//                 suggestions: [
//                     {
//                         id: "urn:lsid:ipni.org:names:65769-1",
//                         plant_name: "Leucojum vernum",
//                         plant_details: {
//                             common_names: ["Spring Snowflake"],
//                             taxonomy: {
//                                 class: "Liliopsida",
//                                 genus: "Leucojum",
//                                 order: "Asparagales",
//                                 family: "Amaryllidaceae",
//                                 phylum: "Tracheophyta",
//                                 kingdom: "Plantae"
//                             },
//                             structured_name:{
//                                 genus: "Soletti Salzstange"
//                             },
//                             wiki_description: {
//                                 value: "Leucojum vernum, called the spring snowflake, is a species of flowering plant in the family Amaryllidaceae...",
//                                 citation: "https://en.wikipedia.org/wiki/Leucojum_vernum",
//                                 license_name: "CC BY-SA 3.0",
//                                 license_url: "https://creativecommons.org/licenses/by-sa/3.0/"
//                             },
//                             image: {
//                                 value: "https://plant-id.ams3.cdn.digitaloceanspaces.com/knowledge_base/wikidata/d60/d603f30aac9292c673126a720eb7a48e01a9210e.jpg"
//                             },
//                             water: 14,
//                             light: "medium",
//                         }
//                     }
//                 ]
//             };
//
//             if (USE_MOCK_DATA) {
//                 console.log("⚠️ MOCK-DATA active – skipping real API");
//
//                 setTimeout(() => {
//                     this.dispatchEvent(new CustomEvent('identificationComplete', {
//                         bubbles: true,
//                         detail: {
//                             photoData: this.savedPhoto,
//                             scanResult: { suggestions: MOCK_RESULT.suggestions }
//                         }
//                     }));
//                 }, 1000);
//             }
///////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////
        } else {
            this.clearPhoto(canvas, photo, width, height);
        }
    }

    randomLight() {
        const num = Math.floor(Math.random() * 3) + 1; // ergibt 1, 2 oder 3
        switch (num) {
            case 1:
                return "low";
            case 2:
                return "medium";
            case 3:
                return "high";
        }
    }

    stopCamera() {
        this.stream.getTracks().forEach(track => track.stop());
    }
}

customElements.define('photo-component', PhotoComponent);

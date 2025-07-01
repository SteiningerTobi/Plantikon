'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
//import ScanningModel from "../../models/scanning_model";
import "../../components/scanningStep-Components/loadingAnimation.js";
import "../../components/scanningStep-Components/resultPlant.js";

export default class PhotoComponent extends Plantikon_Component {
    constructor() {
        super();
        this.savedPhoto = null; // Hier speichern wir das Foto
    }

    template() {
        return /*html*/`
            <div>
                <button class="Obutton back-btn">Back</button>
            </div>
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
                
                <div class="info buttons">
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

            // Nach 5 Sekunden Result anzeigen
            setTimeout(() => {
                this.innerHTML = `<result-plant></result-plant>`;
            }, 5000);
        } else {
            this.clearPhoto(canvas, photo, width, height);
        }
    }

    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }
    }
}

customElements.define('photo-component', PhotoComponent);

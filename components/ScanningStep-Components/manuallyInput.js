'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
import Plant from "../../classes/Plant.js";

/**
 * Form for collecting plant details with image upload.
 * Handles form validation, image processing, and plant creation.
 */

export default class Info_Step extends Plantikon_Component {
    constructor() {
        super();
    }

    template() {
        return `
             <div class="centralContainer">
                  <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
                  </button>
            </div>
            
            <div class="header">
                <h1 class="note">Plant Details</h1>
            </div>
            
            <div class="input felder">
               <div class="textinput centered">
                  <div class="upload-wrapper">
                        <div>
                            <img id="preview" src="" alt="Preview" style="font-size: 0" class="hidden"/>
                        </div>
                        <button class="upload-btn Obutton" id="uploadButton">Upload Image</button>
                        <input type="file" id="fileInput" accept="image/*" style="display: none;" />
                    </div>
                    <br>
                    <div>
                        <label for="fplant">Please enter the official name of the Plant: </label>
                        <input class="inputfield fplant-input" type="text" id="fplant" name="fplant" placeholder="z.B. Monstera"><br><br>
                    </div>
                    <div>
                        <label for="fname">Please enter the nickname you want to give the Plant: </label>
                        <input class="inputfield fplant-input" type="text" id="fname" name="fname" placeholder="z.B. Ben"><br><br>
                    </div>
                    <div>
                        <label for="ftype">Please enter the plant type: </label>
                        <input class="inputfield fplant-input" type="text" id="ftype" name="ftype" placeholder="z.B. cactus"><br><br>
                    </div>
                    <div>
                        <label for="fwater">Please enter the number of days between watering: </label>
                        <input class="inputfield fplant-input" min="0" max="unset" type="number" id="fwater" name="fwater" placeholder="days between watering"><br><br>
                    </div>
                    <div>
                        <label for="flight">Please enter how bright the place where the plant stands should be: </label>
                        <select class="inputfield fplant-input" id="flight" name="flight">
                            <option value="low">Low light</option>
                            <option value="medium">Medium light</option>
                            <option value="high">Bright light</option>
                        </select><br>
                    </div>
              </div>
            </div>

            <div class="info">
                <button class="Obutton next-btn">
                    Continue <i class="bi bi-arrow-right"></i>
                </button>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        // Navigation events
        this.querySelector(".back-btn").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });

        // Image upload handling
        const uploadButton = this.querySelector("#uploadButton");
        const fileInput = this.querySelector("#fileInput");
        const preview = this.querySelector("#preview");

        uploadButton.addEventListener("click", () => fileInput.click());

        fileInput.addEventListener("change", async () => {
            const file = fileInput.files[0];
            if (file) {
                preview.classList.remove("hidden");
                preview.src = await this.resizeImage(file);
            }
        });

        // Form submission
        this.querySelector(".next-btn").addEventListener("click", () => {
            const formData = this.getFormData();
            if (!formData.valid) return;

            const newPlant = this.createPlant(formData);
            this.dispatchPlantAddedEvent(newPlant);
        });
    }

    getFormData() {
        const nameValue = this.querySelector("#fplant").value.trim();
        if (!nameValue) {
            alert("Please enter the official name of the plant before proceeding.");
            return { valid: false };
        }

        return {
            valid: true,
            name: nameValue,
            nickname: this.querySelector("#fname").value.trim(),
            type: this.querySelector("#ftype").value.trim(),
            water: this.querySelector("#fwater").value.trim(),
            light: this.querySelector("#flight").value.trim(),
            image: this.getPreviewImage()
        };
    }

    getPreviewImage() {
        const preview = this.querySelector("#preview");
        return (preview?.src?.startsWith("data:"))
            ? preview.src
            : "../../img/cactus.png";
    }

    createPlant({ name, nickname, type, water, light, image }) {
        return new Plant(
            crypto.randomUUID(),
            name,
            nickname || "unknown",
            image,
            type || "unknown",
            new Date(),
            light || "unknown",
            water || "unknown"
        );
    }

    dispatchPlantAddedEvent(plant) {
        this.dispatchEvent(new CustomEvent("plantAdded", {
            bubbles: true,
            detail: { plant }
        }));
    }

    async resizeImage(file, maxWidth = 300, maxHeight = 300, quality = 0.7) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement("canvas");
                    const { width, height } = this.calculateDimensions(img, maxWidth, maxHeight);

                    canvas.width = width;
                    canvas.height = height;
                    canvas.getContext("2d").drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    calculateDimensions(img, maxWidth, maxHeight) {
        let width = img.width;
        let height = img.height;

        if (width > height) {
            if (width > maxWidth) {
                height = Math.round(height * (maxWidth / width));
                width = maxWidth;
            }
        } else {
            if (height > maxHeight) {
                width = Math.round(width * (maxHeight / height));
                height = maxHeight;
            }
        }

        return { width, height };
    }
}

customElements.define('input-info', Info_Step);
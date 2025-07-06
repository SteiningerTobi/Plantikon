'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
import Plant from "../../classes/Plant.js";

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

        this.querySelector(".back-btn").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });

        const uploadButton = this.querySelector("#uploadButton");
        const fileInput = this.querySelector("#fileInput");
        const preview = this.querySelector("#preview");

        uploadButton.addEventListener("click", () => {
            fileInput.click();
        });

        fileInput.addEventListener("change", async () => {
            const file = fileInput.files[0];
            if (file) {
                const altImg = document.getElementById("preview");
                altImg.classList.remove("hidden")

                const resizedBase64 = await this.resizeImage(file, 300, 300, 0.7);
                preview.src = resizedBase64;
            }
        });

        this.querySelector(".next-btn").addEventListener("click", () => {
            const nameValue = this.querySelector("#fplant").value.trim();
            const nicknameValue = this.querySelector("#fname").value.trim();
            const typeValue = this.querySelector("#ftype").value.trim();
            const waterValue = this.querySelector("#fwater").value.trim();
            const lightValue = this.querySelector("#flight").value.trim();
            const preview = this.querySelector("#preview");

            if (!nameValue) {
                alert("Please enter the official name of the plant before proceeding.");
                return;
            }

            const today = new Date();

            let imageName = "../../img/cactus.png";
            if (preview && preview.src && preview.src.startsWith("data:")) {
                imageName = preview.src;
            }

            const newPlant = new Plant(
                crypto.randomUUID(),
                nameValue,
                nicknameValue || "unknown",
                imageName,
                typeValue || "unknown",
                today,
                lightValue || "unknown",
                waterValue || "unknown"
            );

            console.log("New Plant object:", newPlant);

            this.dispatchEvent(new CustomEvent("plantAdded", {
                bubbles: true,
                detail: { plant: newPlant }
            }));
        });
    }

    async resizeImage(file, maxWidth = 300, maxHeight = 300, quality = 0.7) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement("canvas");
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

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL("image/jpeg", quality);
                    resolve(dataUrl);
                };
                img.onerror = reject;
                img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
}

customElements.define('input-info', Info_Step);

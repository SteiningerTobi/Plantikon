'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
import Plant from "../../classes/Plant.js";

export default class Info_Step extends Plantikon_Component {
    constructor() {
        super();
    }

    template() {
        return /*html*/`
            <button class="back-btn">
                <i class="bi bi-arrow-left"></i> Back
            </button>
            
            <div class="header">
                <h1 class="note">Plant Details</h1>
            </div>
            
            <div class="input felder">
               <div class="textinput">
                    <div>
                        <label for="fplant">Please enter the official name of the Plant: </label>
                        <input class="inputfield" type="text" id="fplant" name="fplant" placeholder="z.B. Monstera"><br><br>
                    </div>
                    <div>
                        <label for="fname">Please enter the nickname you want to give the Plant: </label>
                        <input class="inputfield" type="text" id="fname" name="fname" placeholder="z.B. Ben"><br><br>
                    </div>
                    <div>
                        <label for="ftype">Please enter the plant type: </label>
                        <input class="inputfield" type="text" id="ftype" name="ftype" placeholder="z.B. cactus"><br><br>
                    </div>
                    <div>
                        <label for="fwater">Please enter the number of days between watering: </label>
                        <input class="inputfield" min="1" max="unset" type="number" id="fwater" name="fwater" 
                        placeholder="days between watering"><br><br>
                    </div>
                    <div>
                        <label for="flight">Please enter how bright the place where the plant stands should be: </label>
<!--                        <input class="inputfield" type="number" id="flight" name="flight" placeholder="z.B. full sun"><br><br>-->
                        <select class="inputfield" id="flight" name="flight">
                            <option value="">-- Please select --</option>
                            <option value="low">Low light</option>
                            <option value="medium">Medium light</option>
                            <option value="bright">Bright light</option>
                            <option value="full sun">Full sun</option>
                        </select><br><br>
                    </div>
                    <div>
                        <button class="upload-btn Obutton" id="uploadButton">Bild hochladen</button>
                        <input type="file" id="fileInput" accept="image/*" style="display: none;" />
                        <div>
                            <img id="preview" src="" alt="Preview" />
                        </div>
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

        fileInput.addEventListener("change", () => {
            const file = fileInput.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.src = e.target.result;
                };
                reader.readAsDataURL(file);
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

            let imageName = "default.jpg";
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
}

customElements.define('input-info', Info_Step);

'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
import "../../components/scanningStep-Components/loadingAnimation.js";
import "../../components/scanningStep-Components/resultPlant.js";

export default class Info_Step extends Plantikon_Component {
    constructor() {
        super();
        this.savedInput = null; // Hier speichern wir die Daten
    }

    template() {
        return /*html*/`
            <div>
                <button class="Obutton back-btn">Back</button>
            </div>
            <div class="header">
                <h1 class="note">Plant Details</h1>
            </div>

            <div class="input">
                <div class="felder">
                    <div class="namefield">
                        <label for="fplant">Please enter the official name of the Plant:</label>
                        <input class="inputfield" type="text" id="fplant" name="fplant" placeholder="z.B. Monstera"><br><br>
                    </div>
                </div>

                <div class="felder">
                    <div class="textinput">
                        <label for="fplanttext">Further Details of the plant:</label>
                        <p class="further_info">(should be filled in if plant could not be found by name)</p>
                        <textarea class="inputfield" id="fplanttext" name="fplanttext" rows="5" cols="33" placeholder="z.B. Large leaves with different colors"></textarea>
                    </div>
                </div>
            </div>

            <div class="info">
                <button class="Obutton next-btn">Weiter</button>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        const nameInput = this.querySelector("#fplant");
        const textInput = this.querySelector("#fplanttext");
        const nextButton = this.querySelector(".next-btn");

        this.querySelector(".back-btn").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });

        nextButton.addEventListener("click", () => {
            const nameValue = nameInput.value.trim();
            const textValue = textInput.value.trim();

            // Check ob Pflichtfeld (Name) ausgefüllt ist
            if (!nameValue) {
                alert("Please enter the official name of the plant before proceeding.");
                return;
            }

            // Objekt erstellen
            this.savedInput = {
                plantName: nameValue,
                plantDetails: textValue
            };

            console.log("Saved input:", this.savedInput);

            // Zuerst Loading Animation anzeigen
            this.innerHTML = `<loading-animation></loading-animation>`;

            // Nach 5 Sekunden Result anzeigen
            setTimeout(() => {
                this.innerHTML = `<result-plant></result-plant>`;
            }, 5000);
        });
    }
}

customElements.define('input-info', Info_Step);

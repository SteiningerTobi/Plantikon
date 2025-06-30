'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

export default class InputInfo extends Plantikon_Component {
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

            // Event dispatchen
            this.dispatchEvent(new CustomEvent('inputSaved', {
                bubbles: true,
                detail: {
                    plantData: this.savedInput
                }
            }));
        });
    }
}

customElements.define('input-info', InputInfo);

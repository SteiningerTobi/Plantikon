'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

export default class Intro_Step extends Plantikon_Component {
    constructor() {
        super();
        this.savedInput = null; // Hier speichern wir die Daten
    }

    template() {
        return /*html*/`
            <div class="header">
              <h1>Add new Plant &#127793;</h1>
            </div>
            <div class="header">
              <p id="quest">How do you want to add a new plant?</p>
            </div>
            <div class="choice">
              <div class="leftside">
                <button class="left icon">
                    <i class="bi green_icons bi-camera left"></i>
                </i></button>
                <p class="iconfont left">scan plant</p>
              </div>
              <div class="rightside">
                <button class="right icon">
                    <i class="bi green_icons bi-hand-index right"></i>
                </button>
                <p class="iconfont right">add manually</p>
              </div>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        const nameInput = this.querySelector("#fplant");
        const textInput = this.querySelector("#fplanttext");
        const nextButton = this.querySelector(".next-btn");

        // this.querySelector(".back-btn").addEventListener("click", () => {
        //     this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        // });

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

customElements.define('intro-step', Intro_Step);
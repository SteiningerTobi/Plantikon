'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

/**
 * Success screen after adding a plant.
 * Provides navigation options to scan again or view plant collection.
 */
export default class Outro extends Plantikon_Component {
    constructor() {
        super();
    }

    template() {
        return /*html*/ `
            <div class="header">
                <h1>Plant successfully added &#127793;</h1>
            </div>
            
            <div class="choice"></div>
            
            <div class="info">
                <button class="Obutton next-btn">
                    <i class="bi bi-arrow-left"></i> Scan new plant!
                </button>
            </div>
            
            <div class="info">
                <button class="Obutton next-btn">
                    See your plants <i class="bi bi-arrow-right"></i>
                </button>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        // Navigation buttons
        const [scanBtn, plantsBtn] = this.querySelectorAll(".next-btn");

        scanBtn.addEventListener("click", () =>
            this.dispatchEvent(new CustomEvent("goIntro", { bubbles: true }))
        );

        plantsBtn.addEventListener("click", () =>
            this.dispatchEvent(new CustomEvent("goMyPlants", { bubbles: true }))
        );
    }
}

customElements.define('outro-step', Outro);
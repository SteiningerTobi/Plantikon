'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

/**
 * Displays plant identification results and allows user confirmation.
 * Shows scanned plant image with detected name, common names, and type.
 */
export default class ResultPlant extends Plantikon_Component {
    constructor() {
        super();
        this._result = null;
    }

    set result(data) {
        this._result = data;
        this.querySelector(".identificationConfirm").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent('identificationConfirm', {
                bubbles: true
            }));
        });
        this.renderResult();
    }

    renderResult() {
        if (!this._result || !this.photo) return;

        const name = this._result.plant_name || "Unknown";
        const common = (this._result.common_names || []).join(', ') || "—";
        const genus = this._result.genus || "—";

        const resultBox = this.querySelector("#resultBox");
        if (!resultBox) return;

        resultBox.innerHTML = `
        <div class="image-preview">
            <img src="${this.photo}" alt="Scanned plant" style="max-width: 100%; min-width: 100%; border-radius: 8px;" />
        </div>
        <div class="namefield">
            <p><strong>Detected name:</strong> ${name}</p>
            <p><strong>Common names:</strong> ${common}</p>
            <p><strong>Type:</strong> ${genus}</p>
        </div>
    `;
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

            <div class="noteInfo">
                <div class="">
                <div id="resultBox"></div>
                <div class="namefield">
                    <label for="fplant" class="confirmResultCTA">Please check if this plant is the correct one!</label>
                </div>
            </div>

            <div class="info">
                <button class="Obutton next-btn identificationConfirm">
                    Continue <i class="bi bi-arrow-right"></i>
                </button>
            </div>
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();
        this.photo = this.getAttribute('photo');

        this.querySelector(".back-btn").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });

    }
}

customElements.define('result-plant', ResultPlant);

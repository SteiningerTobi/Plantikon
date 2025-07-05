'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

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

        const plant = this._result?.suggestions?.[0];
        const details = plant?.plant_details || {};

        const name = plant?.plant_name || "Unknown";
        const desc = details?.wiki_description?.value || "No description available.";
        const common = details?.common_names?.join(', ') || "—";
        const genus = details?.structured_name?.genus || "—";
        const water = details?.water || null
        const light = details?.light || "Unknown"

        const resultBox = this.querySelector("#resultBox");
        if (!resultBox) return;

        resultBox.innerHTML = `
        <div class="image-preview">
            <img src="${this.photo}" alt="Scanned plant" style="max-width: 100%; border-radius: 8px;" />
        </div>
        <div class="namefield">
            <p><strong>Detected name:</strong> ${name}</p>
            <p><strong>Common names:</strong> ${common}</p>
            <p><strong>Description:</strong> ${desc}</p>
            <p><strong>Genus:</strong> ${genus}</p>
        </div>
    `;
    }

    template() {
        return /*html*/`
             <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
             </button>
            <div class="header">
                <h1 class="note">Plant Details</h1>
            </div>

            <div class="noteInfo">
                <div class="">
                <div id="resultBox"></div>
                <div class="namefield">
                    <label for="fplant">Please check if this plant is the correct one!</label>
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

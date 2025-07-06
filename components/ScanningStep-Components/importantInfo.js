'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

/**
 * Displays important photo guidelines before plant identification.
 * Handles navigation events (back/continue).
 */
export default class ImportantInfo extends Plantikon_Component {
    constructor() {
        super();
    }

    template() {
        return /*html*/`
            <div class="centralContainer">
                  <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
                  </button>
            </div>
            <div class="header">
              <h1 class="note">Important</h1>
            </div>
            <div class="info">
              <div>
                <strong>Before taking the photo make sure:</strong>
                <ul class="info-list">
                  <li>Camera lens is clean</li>
                  <li>Plant is in the middle of the photo</li>
                  <li>No other plants are on the photo</li>
                  <li>As few distractions in the background as possible</li>
                </ul>
              </div>
            </div>
            <div class="info">
              <button class="Obutton okay-btn">Okay</button>
            </div>
            
        `;
    }

    connectedCallback() {
        this.innerHTML = this.template();

        // Event handlers for navigation
        this.querySelector('.okay-btn').addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('goPhoto', { bubbles: true }));
        });

        this.querySelector('.back-btn').addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('goBack', { bubbles: true }));
        });
    }
}

customElements.define('important-info', ImportantInfo);


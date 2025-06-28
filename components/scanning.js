'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class ScanningComponent extends Plantikon_Component {
    constructor() {
        super();

        // Any component data goes here in the constructor
        this.text = "Let's get a new plant friend";
    }

    // Template function = shape of the component
    template() {
        return /*html*/`
        <section id="main_content">
            <h1>🏠 ${this.text}</h1>
            <p>
                Scan a new plant friend here soon :)
            </p>
            <div class="container">
                <img src="logo.png" alt="loading" class="loading-animation"/>
                <div class="loadingText">Loading<span class="dot-animation"></span></div>
            </div>
        </section>
        `;
    }
}

customElements.define('scanning-component', ScanningComponent);
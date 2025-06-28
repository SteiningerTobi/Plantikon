'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class NotFoundComponent extends Plantikon_Component {
    constructor() {
        super();

        this.text = 'Die gewünschte Seite ist nicht verfügbar... ';
    }

    template() {
        return `
        <section id="main_content">
            <h1>❌ ${this.text}</h1>
            <div class="container">
                <img src="logo.png" alt="loading" class="loading-animation"/>
                <div class="loadingText">Loading<span class="dot-animation"></span></div>
            </div>
        </section>
        `;
    }
}

customElements.define('not-found-component', NotFoundComponent);
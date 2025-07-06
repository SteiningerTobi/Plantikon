'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

/**
 * 404-style component shown when route isn't found
 */
export default class NotFoundComponent extends Plantikon_Component {
    constructor() {
        super();
        this.text = 'It seems that you have gotten lost ';
    }

    template() {
        return `
        <section id="main_content">
            <div class="centralized">
                <h1>🌩️ ${this.text}<span class="dot-animation"></span></h1>
                <img src="../img/deadPlant.png" alt="dead plant" class="errorImg"/>
                <a href="/#/plants" class="backToPlants">back to your plants</a>
            </div>
        </section>
        `;
    }
}

customElements.define('not-found-component', NotFoundComponent);
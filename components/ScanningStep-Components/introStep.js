'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

/**
 * Initial step for adding a new plant (scan vs manual entry).
 * Maintains user input state between navigation.
 */
export default class Intro_Step extends Plantikon_Component {
    constructor() {
        super();
        this.savedInput = null;
    }

    template() {
        return `
            <div class="header">
              <h1>Add new Plant &#127793;</h1>
            </div>
            <div class="header">
              <p id="quest">How do you want to add a new plant?</p>
            </div>
            <div class="choice">
              <div class="leftside left">
                <button class="left icon">
                    <i class="bi green_icons bi-camera left"></i>
                </i></button>
                <p class="iconfont left">scan plant</p>
              </div>
              <div class="rightside right">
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

    }
}

customElements.define('intro-step', Intro_Step);
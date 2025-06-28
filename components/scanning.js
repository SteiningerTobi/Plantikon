'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class ScanningComponent extends Plantikon_Component {
    constructor() {
        super();

        this.text = "Let's get a new plant friend";
        this.showInstructions = false; // neuer state: zeigt an, ob Anweisungen angezeigt werden
    }

    connectedCallback() {
        this.render(); // initial rendern
        this.addEventListeners(); // Event Listener hinzufügen
    }

    // Fügt Listener hinzu
    addEventListeners() {
        this.addEventListener('click', (e) => {
            if (e.target.classList.contains('left')) {
                this.showInstructions = true;
                this.render();
            }
            if (e.target.classList.contains('Obutton')) {
                // z.B. kannst du hier weiterleiten oder andere Aktion ausführen
                alert("Ready to scan!");
            }
        });
    }

    // Template abhängig vom State
    template() {
        return /*html*/`
        <div class="header">
          <h1>Add new Plant &#127793;</h1>
        </div>
        <div class="header">
          <p id="quest">How you want to add a new plant?</p>
        </div>

        ${!this.showInstructions ? `
        <div class="choice">
          <div class="leftside">
            <button class="left icon">&#128247</button>
            <p class="iconfont">scan plant</p>
          </div>
        
          <div class="rightside">
            <button class="right icon">&#128070</button>
            <p class="iconfont">add manually</p>
          </div>
        </div>
        ` : `
        <div class="second">
          <div class="header">
            <h1 class="note">Important</h1>
          </div>

          <div class="info">
            <div>
              Before taking the photo make sure:
              <ul>
                <li>Camera lens is clean</li>
                <li>Plant is in the middle of the photo</li>
                <li>No other plants are on the photo</li>
                <li>As few distractions in the background as possible</li>
              </ul>
            </div>
          </div>

          <div class="info">
            <button class="Obutton">Okay</button>
          </div>
        </div>
        `}
        `;
    }

    // render ruft template() auf und ersetzt innerHTML
    render() {
        this.innerHTML = this.template();
    }
}

customElements.define('scanning-component', ScanningComponent);

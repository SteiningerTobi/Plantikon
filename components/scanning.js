'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class ScanningComponent extends Plantikon_Component {
    constructor() {
        super();

        // States
        this.state = {
            view: 'choice', // 'choice', 'instructions', 'manual'
        };
    }

    connectedCallback() {
        this.render();
        this.addEventListeners();
    }

    addEventListeners() {
        this.addEventListener('click', (e) => {
            // Left (scan)
            if (e.target.classList.contains('left')) {
                this.state.view = 'instructions';
                this.render();
            }

            // Right (manual)
            if (e.target.classList.contains('right')) {
                this.state.view = 'manual';
                this.render();
            }

            // Okay-Button (aus instructions)
            if (e.target.classList.contains('Obutton') && this.state.view === 'instructions') {
                alert("Ready to scan!");
                // hier kannst du auch ein Routing auslösen
            }

            // Weiter-Button (aus manual)
            if (e.target.classList.contains('Obutton') && this.state.view === 'manual') {
                alert("Plant details submitted!");
                // hier auch Routing oder nächste Logik
            }
        });
    }

    template() {
        if (this.state.view === 'choice') {
            return /*html*/`
            <div class="header">
              <h1>Add new Plant &#127793;</h1>
            </div>
            <div class="header">
              <p id="quest">How you want to add a new plant?</p>
            </div>
    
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
            `;
        }

        if (this.state.view === 'instructions') {
            return /*html*/`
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
            `;
        }

        if (this.state.view === 'manual') {
            return /*html*/`
            <div class="header">
              <h1 class="note">Plant Details</h1>
            </div>
      
            <div class="input">
              <div class="felder">
                <div class="namefield">
                  <label for="fplant">Please enter the official name of the Plant:</label>
                  <input class="inputfield" type="text" id="fplant" name="fplant" placeholder="z.B. Monstera"><br><br>
                </div>
              </div>
      
              <div class="felder">
                <div class="textinput">
                  <label for="fplanttext">Further Details of the plant:</label>
                  <p class="further_info">(should be filled in if plant could not be found by name)</p>
                  <textarea class="inputfield" id="fplanttext" name="fplanttext" rows="5" cols="33" placeholder="z.B. Large leaves with different colors"></textarea>
                </div>
              </div>
            </div>
      
            <div class="info">
              <button class="Obutton">Weiter</button>
            </div>
            `;
        }
    }

    render() {
        this.innerHTML = this.template();
    }
}

customElements.define('scanning-component', ScanningComponent);

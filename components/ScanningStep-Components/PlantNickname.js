'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

export default class NicknamePlant extends Plantikon_Component {
    constructor() {
        super();

    }

    template() {
        return /*html*/`
            <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
            </button>
            <div class="header">
                <h1 class="note">Plant Name</h1>
            </div>

            <div class="noteInfo">
                <div class="">
                    <div class="namefield">
                        <label for="fplant">Everyone needs a name, so why not give your newly scanned plant a cute nickname?</label>
                    </div>
                </div>

                <div class="input">
                    <div class="felder">
                        <div class="namefield">
                            <label for="fplant">Please enter a nickname</label>
                            <input class="inputfield" type="text" id="fplant" name="fplant" placeholder="z.B. Ben"><br><br>
                        </div>
                    </div>
                </div>
                

            </div>
            <div class="info">
                <button class="Obutton next-btn">Skip</button> //not used yet
            </div>
            <div class="info">
                <button class="Obutton next-btn">
                    Continue <i class="bi bi-arrow-right"></i>
                </button>
            </div>
        `;
    }

}

customElements.define('nickname-plant', NicknamePlant);

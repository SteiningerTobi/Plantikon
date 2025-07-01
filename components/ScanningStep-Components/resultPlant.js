'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";

export default class ResultPlant extends Plantikon_Component {
    constructor() {
        super();

    }

    template() {
        return /*html*/`
            <div>
                <button class="Obutton back-btn">Back</button>
            </div>
            <div class="header">
                <h1 class="note">Plant Details</h1>
            </div>

            <div class="noteInfo">
                <div class="">
                    <div class="namefield">
                        <label for="fplant">Please check if this plant is the correct one!</label>
                    </div>
                </div>
                //TODO: API infos here
                  
                //Name of the plant
                //other Infos we get 
                

            </div>

            <div class="info">
                <button class="Obutton next-btn">Weiter</button>
            </div>
        `;
    }

}

customElements.define('result-plant', ResultPlant);

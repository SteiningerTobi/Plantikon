'use strict';

import Plantikon_Component from "../../core/plantikon_component.js";
import Plant from "../../classes/Plant.js";

/**
 * Component for assigning a nickname to a newly scanned plant.
 * Handles plant creation with randomized default values for missing attributes.
 */
export default class NicknamePlant extends Plantikon_Component {
    constructor() {
        super();
        this.result = null;
    }

    connectedCallback() {
        console.log("i am a nickname component" + this.result)
        this.innerHTML = this.template();

        this.photo = this.getAttribute("photo");
        this.result = JSON.parse(this.getAttribute("result") || "{}");

        this.querySelector(".back-btn")?.addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("goBack", { bubbles: true }));
        });

        this.querySelector(".next-btn")?.addEventListener("click", () => {
            const input = this.querySelector("#fplant")?.value?.trim();
            const nickname = input || "";

            const name = this.result.plant_name || "Unknown";
            const image = this.result.image || this.photo || "";
            const type = this.result.genus || "type unknown";

            const newPlant = new Plant(
                null,
                name,
                nickname,
                image,
                type,
                new Date(),
                this.randomLight(),
                Math.floor(Math.random() * 15)
            );
            console.log(newPlant);
            console.log(window.plantikon.plants);

            this.dispatchEvent(new CustomEvent("plantAdded", {
                bubbles: true,
                detail: { plant: newPlant }
            }));
        });
    }

    randomLight() {
        const num = Math.floor(Math.random() * 3) + 1; // ergibt 1, 2 oder 3
        switch (num) {
            case 1:
                return "low";
            case 2:
                return "medium";
            case 3:
                return "high";
        }
    }

    template() {
        return `
             <div class="centralContainer">
                  <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
                  </button>
            </div>
            <div class="header">
                <h1 class="note">Plant Name</h1>
            </div>

            <div class="noteInfo">
                <div class="">
                    <div class="namefield">
                        <label for="fplant">Everyone needs a name, so why not give your newly scanned plant a cute nickname?</label>
                    </div>
                </div>

                <div class="input nickname-input-area">
                    <div class="felder">
                        <div class="namefield allWide">
                            <label for="fplant" id="inputLabelNickname">Please enter a nickname</label>
                            <input class="inputfield" type="text" id="fplant" name="fplant" placeholder="for example: Ben">
                        </div>
                    </div>
                </div>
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

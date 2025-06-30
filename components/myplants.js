'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();
        this.plants = [
            { name: 'Bromelia', nickname: 'Jimmy', image: 'bromelia.jpg'},
            { name: 'Monstera', nickname: 'Liselotte', image: 'monstera.jpg'},
            { name: 'Cactus', nickname: 'Mein kleiner grüner Kaktus', image: 'cactus.jpg' },
            { name: 'Orchidee', nickname: 'Sarah', image: 'orchid.jpg' }
        ]
    }

    template() {
        return /*html*/`
        <section id="main_content" class="my-plants-gallery">
            <h1>My Plants</h1>
            
            <div class="plants-grid">
                ${this.plants.map(plant => `
                    <div class="plant-card">
                        <img src="img/${plant.image}" alt="${plant.name}" class="plant-image" >
                        <div class="plant-info">
                            <div class="plant-name">${plant.name}</div>
                            <div class="plant-nickname">
                                ${plant.nickname}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
           
        </section>
        `;
    }
}

customElements.define('myplants-component', MyPlantsComponent);
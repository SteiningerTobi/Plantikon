'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();
        this.plants = [
            { name: 'Bromelia', owner: 'Jim', image: 'bromelia.jpg'},
            { name: 'Monstera', owner: 'Lisa', image: 'monstera.jpg'},
            { name: 'Cactus', owner: 'Monstera', image: 'cactus.jpg' },
            { name: 'Orchidee', owner: 'Sarah', image: 'orchid.jpg' }
        ]
    }

    template() {
        return /*html*/`
        <section id="main_content" class="my-plants-gallery">
            <h1>My Plant Collection</h1>
            
            <div class="plants-grid">
                ${this.plants.map(plant => `
                    <div class="plant-card">
                        <img src="img/${plant.image}" alt="${plant.name}" class="plant-image" >
                        <div class="plant-info">
                            <div class="plant-name">${plant.name}</div>
                            <div class="plant-owner">
                                <i class="bi bi-person-fill owner-icon"></i>
                                ${plant.owner}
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
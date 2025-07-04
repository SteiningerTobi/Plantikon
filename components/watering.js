'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class WateringComponent extends Plantikon_Component {
    constructor() {
        super();
        this.text = 'Watering';
        this.currentDate = new Date();
        this.wateredToday = {
            'Lady': false,
            'Jim Jr.': false,
            'Charlie': false,
            'Bob': false
        };
    }

    getWateringStatus(lastWatered) {
        const [day, month] = lastWatered.split('.');
        const lastDate = new Date(this.currentDate.getFullYear(), month - 1, day);
        const diffDays = Math.floor((this.currentDate - lastDate) / (1000 * 60 * 60 * 24));

        // Für "overdue" immer rot, für "Water today" immer grün
        return 'good'; // Wir überschreiben die Logik für diese spezielle Anforderung
    }

    waterPlant(plantName) {
        this.wateredToday[plantName] = true;
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.querySelectorAll('.water-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const plantName = e.target.dataset.plant;
                this.waterPlant(plantName);
            });
        });
    }

    template() {
        return /*html*/`
        <section id="main_content" class="watering-container">
            <h1>${this.text}</h1>
            
            <div class="overdue-section">
                <h2>overdue</h2>
                <ul>
                    <li class="status-overdue">
                        <div class="status-indicator"></div>
                        <div class="plant-info">
                            Sarah (Orchidee)<br>
                            <span class="due-date">due since: 30.6</span>
                        </div>
                    </li>
                    <li class="status-overdue">
                        <div class="status-indicator"></div>
                        <div class="plant-info">
                            Mein kleiner grüner Kaktus (Cactus)<br>
                            <span class="due-date">due since: 27.6</span>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div class="today-section">
                <h2>Water today</h2>
                <ul>
                    <li class="status-today ${this.wateredToday['Jim Jr.'] ? 'watered' : ''}">
                        <div class="status-indicator"></div>
                        <div class="plant-info">
                            Liselotte (Monstera)<br>
                            <span class="last-watered">last watered: 12.6</span>
                        </div>
                        <button class="water-btn" data-plant="Jim Jr.">
                            <i class="bi bi-droplet"></i> Water
                        </button>
                    </li>
                    <li class="status-today ${this.wateredToday['Charlie'] ? 'watered' : ''}">
                        <div class="status-indicator"></div>
                        <div class="plant-info">
                            Jimmy (Bromelia)<br>
                            <span class="last-watered">last watered: 17.6</span>
                        </div>
                        <button class="water-btn" data-plant="Charlie">
                            <i class="bi bi-droplet"></i> Water
                        </button>
                    </li>
                   
                </ul>
            </div>
        </section>
        `;
    }
}

customElements.define('watering-component', WateringComponent);
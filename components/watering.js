'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class WateringComponent extends Plantikon_Component {
    constructor() {
        super();
        this.text = 'Watering 🌧️';
        this.currentDate = new Date();
        this.wateredPlants = [];
        this.plantsWithUndo = new Set(); // Speichert alle Pflanzen mit sichtbarem Undo-Button
    }

    connectedCallback() {
        super.connectedCallback();
        this.render();
        this.setupEventListeners();
    }

    waterPlant(plantId) {
        if (!this.wateredPlants.includes(plantId)) {
            this.wateredPlants.push(plantId);
            this.plantsWithUndo.add(plantId); // Füge zur Undo-Liste hinzu
            this.render();
            this.setupEventListeners();
        }
    }

    undoWatering(plantId) {
        const index = this.wateredPlants.indexOf(plantId);
        if (index > -1) {
            this.wateredPlants.splice(index, 1);
        }
        this.plantsWithUndo.delete(plantId); // Entferne aus Undo-Liste
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Water-Buttons
        this.querySelectorAll('.water-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const plantId = e.target.closest('button').dataset.plant;
                this.waterPlant(plantId);
            });
        });

        // Undo-Buttons
        this.querySelectorAll('.undo-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const plantId = e.target.closest('button').dataset.plant;
                this.undoWatering(plantId);
            });
        });
    }

    template() {
        const plants = [
            { id: 'sarah', name: 'Sarah (Orchidee)', info: 'due since: 30.6', isOverdue: true },
            { id: 'kaktus', name: 'Mein kleiner grüner Kaktus (Cactus)', info: 'due since: 27.6', isOverdue: true },
            { id: 'liselotte', name: 'Liselotte (Monstera)', info: 'last watered: 12.6', isOverdue: false },
            { id: 'jimmy', name: 'Jimmy (Bromelia)', info: 'last watered: 17.6', isOverdue: false }
        ];

        return /*html*/`
        <section class="watering-container">
            <h1>${this.text}</h1>
            
            <div class="overdue-section">
                <h2>overdue</h2>
                <ul>
                    ${plants
            .filter(p => p.isOverdue)
            .sort((a, b) => this.wateredPlants.includes(a.id) - this.wateredPlants.includes(b.id))
            .map(p => `
                        <li class="plant-item ${this.wateredPlants.includes(p.id) ? 'watered' : ''}">
                            <div class="status-indicator overdue"></div>
                            <div class="plant-info">
                                ${p.name}<br>
                                <span class="due-date">${p.info}</span>
                            </div>
                            ${!this.wateredPlants.includes(p.id) ? `
                            <button class="water-btn" data-plant="${p.id}">
                                <i class="bi bi-droplet"></i> Water
                            </button>` :
                this.plantsWithUndo.has(p.id) ? `
                            <button class="undo-btn" data-plant="${p.id}">
                                <i class="bi bi-arrow-counterclockwise"></i> Undo
                            </button>` : ''}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="today-section">
                <h2>Water today</h2>
                <ul>
                    ${plants
            .filter(p => !p.isOverdue)
            .sort((a, b) => this.wateredPlants.includes(a.id) - this.wateredPlants.includes(b.id))
            .map(p => `
                        <li class="plant-item ${this.wateredPlants.includes(p.id) ? 'watered' : ''}">
                            <div class="status-indicator today"></div>
                            <div class="plant-info">
                                ${p.name}<br>
                                <span class="last-watered">${p.info}</span>
                            </div>
                            ${!this.wateredPlants.includes(p.id) ? `
                            <button class="water-btn" data-plant="${p.id}">
                                <i class="bi bi-droplet"></i> Water
                            </button>` :
                this.plantsWithUndo.has(p.id) ? `
                            <button class="undo-btn" data-plant="${p.id}">
                                <i class="bi bi-arrow-counterclockwise"></i> Undo
                            </button>` : ''}
                        </li>
                    `).join('')}
                </ul>
            </div>
        </section>
        `;
    }
}

customElements.define('watering-component', WateringComponent);
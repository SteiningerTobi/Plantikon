'use strict';

import Plantikon_Component from "../core/plantikon_component.js";
import {updatePlantInFirebase} from "../js/db.js";
import './ScanningStep-Components/loadingAnimation.js';

/**
 * Component for managing plant watering schedule
 * Shows overdue, due today, and already watered plants
 */
export default class WateringComponent extends Plantikon_Component {
    constructor() {
        super();
        this.text = 'Watering 🌧️';
        this.currentDate = new Date();
        this.wateredPlants = [];
        this.plantsWithUndo = new Set();
        this.isLoading = true;
    }

    async connectedCallback() {
        super.connectedCallback();
        this.isLoading = true;
        this.render();

        await this.loadPlants();

        // Initialisiere wateredPlants mit Pflanzen, die heute bewässert wurden
        const plants = window.plantikon.plants || [];
        plants.forEach(plant => {
            if (this.isWateredToday(plant)) {
                this.wateredPlants.push(plant.id);
            }
        });

        this.isLoading = false;
        this.render();
        this.setupEventListeners();
    }

    async loadPlants() {
        while (!window.plantikon || !window.plantikon.plants) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    isWateredToday(plant) {
        if (!plant.lastWater) return false;
        const lastWaterDate = new Date(plant.lastWater);
        const today = new Date();
        return lastWaterDate.toDateString() === today.toDateString();
    }

    // Water a plant and update Firebase
    async waterPlant(plantId) {
        if (!this.wateredPlants.includes(plantId)) {
            this.wateredPlants.push(plantId);
            this.plantsWithUndo.add(plantId);

            const plant = window.plantikon.plants.find(p => p.id === plantId);
            if (plant) {
                const today = new Date().toISOString().split('T')[0];
                plant.lastWater = today;

                try {
                    await updatePlantInFirebase(plant);
                    console.log("Wasser-Datum erfolgreich in Firestore aktualisiert.");
                } catch (error) {
                    console.error("Fehler beim Aktualisieren in Firestore:", error);
                }
            }

            this.render();
            this.setupEventListeners();
        }
    }

    async undoWatering(plantId) {
        const index = this.wateredPlants.indexOf(plantId);
        if (index > -1) {
            this.wateredPlants.splice(index, 1);
        }
        this.plantsWithUndo.delete(plantId);

        const plant = window.plantikon.plants.find(p => p.id === plantId);
        if (plant) {
            // Setze lastWater auf den ursprünglichen Wert zurück (vor dem Bewässern)
            // ODER auf den Vortag, wenn kein ursprüngliches Datum vorhanden
            const originalLastWater = plant._originalLastWater || this.getYesterdayDate();
            plant.lastWater = originalLastWater;
            delete plant._originalLastWater; // Cleanup

            try {
                await updatePlantInFirebase(plant);
                console.log("Wasser-Datum erfolgreich zurückgesetzt.");
            } catch (error) {
                console.error("Fehler beim Zurücksetzen:", error);
            }
        }

        this.render();
        this.setupEventListeners();
    }

    async waterPlant(plantId) {
        if (!this.wateredPlants.includes(plantId)) {
            const plant = window.plantikon.plants.find(p => p.id === plantId);
            if (plant) {
                // Speichere das originale lastWater-Datum
                plant._originalLastWater = plant.lastWater;

                const today = new Date().toISOString().split('T')[0];
                plant.lastWater = today;

                try {
                    await updatePlantInFirebase(plant);
                    console.log("Wasser-Datum aktualisiert.");
                } catch (error) {
                    console.error("Fehler beim Aktualisieren:", error);
                }
            }

            this.wateredPlants.push(plantId);
            this.plantsWithUndo.add(plantId);
            this.render();
            this.setupEventListeners();
        }
    }

    getYesterdayDate() {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return yesterday.toISOString().split('T')[0];
    }

    setupEventListeners() {
        this.querySelectorAll('.water-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const plantId = e.target.closest('button').dataset.plant;
                this.waterPlant(plantId);
            });
        });

        this.querySelectorAll('.undo-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const plantId = e.target.closest('button').dataset.plant;
                this.undoWatering(plantId);
            });
        });
    }

    isPlantOverdue(plant) {
        if (!plant.lastWater || !plant.watering) return false;

        const lastWaterDate = new Date(plant.lastWater);
        const today = new Date();
        const daysSinceWatering = Math.floor((today - lastWaterDate) / (1000 * 60 * 60 * 24));

        return daysSinceWatering > plant.watering;
    }

    getWateringInfo(plant) {
        if (!plant.lastWater) return 'never watered';

        const lastWaterDate = new Date(plant.lastWater);
        const today = new Date();
        const daysSinceWatering = Math.floor((today - lastWaterDate) / (1000 * 60 * 60 * 24));

        if (daysSinceWatering === 0) return 'watered today';
        if (daysSinceWatering === 1) return 'watered yesterday';

        return `last watered: ${this.formatDate(plant.lastWater)}`;
    }

    formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        if (isNaN(d)) return '';
        return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }

    template() {
        if (this.isLoading) {
            return `<loading-animation></loading-animation>`;
        }

        const plants = window.plantikon.plants || [];

        // Kategorisiere Pflanzen
        const wateredTodayPlants = plants.filter(p => this.isWateredToday(p));
        const overduePlants = plants.filter(p => this.isPlantOverdue(p) && !this.isWateredToday(p));
        const todayPlants = plants.filter(p => !this.isPlantOverdue(p) && !this.isWateredToday(p));

        return `
        <section class="watering-container">
            <h1>${this.text}</h1>
            
            <div class="overdue-section">
                <h2>overdue</h2>
                <ul>
                    ${overduePlants
            .map(p => `
                        <li class="plant-item">
                            <div class="status-indicator overdue"></div>
                            <div class="plant-info">
                                ${p.nickname ? `"${p.nickname}" (${p.name})` : p.name}<br>
                                <span class="due-date">${this.getWateringInfo(p)}</span>
                            </div>
                            <button class="water-btn" data-plant="${p.id}">
                                <i class="bi bi-droplet"></i> Water
                            </button>
                        </li>
                    `).join('')}
                    ${overduePlants.length === 0 ? '<li class="no-plants">No overdue plants</li>' : ''}
                </ul>
            </div>
            
            <div class="today-section">
                <h2>Water today</h2>
                <ul>
                    ${todayPlants
            .map(p => `
                        <li class="plant-item">
                            <div class="status-indicator today"></div>
                            <div class="plant-info">
                                ${p.nickname ? `"${p.nickname}" (${p.name})` : p.name}<br>
                                <span class="last-watered">${this.getWateringInfo(p)}</span>
                            </div>
                            <button class="water-btn" data-plant="${p.id}">
                                <i class="bi bi-droplet"></i> Water
                            </button>
                        </li>
                    `).join('')}
                    ${todayPlants.length === 0 ? '<li class="no-plants">No plants to water today</li>' : ''}
                </ul>
            </div>

            <div class="watered-section">
                <h2>Already watered today</h2>
                <ul>
                    ${wateredTodayPlants
            .map(p => `
                        <li class="plant-item watered">
                            <div class="status-indicator watered"></div>
                            <div class="plant-info">
                                ${p.nickname ? `"${p.nickname}" (${p.name})` : p.name}<br>
                                <span class="watered-date">watered today</span>
                            </div>
                            <button class="undo-btn" data-plant="${p.id}">
                                <i class="bi bi-arrow-counterclockwise"></i> Undo
                            </button>
                        </li>
                    `).join('')}
                    ${wateredTodayPlants.length === 0 ? '<li class="no-plants">No plants watered yet today</li>' : ''}
                </ul>
            </div>
        </section>
        `;
    }
}

customElements.define('watering-component', WateringComponent);
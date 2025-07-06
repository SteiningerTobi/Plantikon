'use strict';

import Plantikon_Component from "../core/plantikon_component.js";
//import { updatePlant } from "../js/db.js";
import Plant from "../classes/Plant.js";
import './ScanningStep-Components/loadingAnimation.js';

import {updatePlantInFirebase, deletePlantFromFirebase } from "../js/db.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();
        this.plants = [
        ];
        this.selectedPlant = null;
        this.isEditing = false;
        this.isLoading = true;

    }


    async connectedCallback() {
        super.connectedCallback();
        this.isLoading = true;
        this.render();

        await this.loadPlants();

        this.isLoading = false;
        this.render();
        this.setupEventListeners();
    }

    async loadPlants() {
        // Falls du hier aus Firestore lädst, z.B.:
        // window.plantikon.plants = await fetchPlantsFromFirebase();

        // Beispiel: falls window.plantikon.plants schon existiert, einfach warten (Simulation)
        return new Promise(resolve => setTimeout(resolve, 500)); // Dummy-Wartezeit
    }

    showDetails(plant) {
        this.selectedPlant = window.plantikon.plants.find(p =>
            p.name === plant.name && p.nickname === plant.nickname
        );
        this.isEditing = false;
        this.render();
        this.setupEventListeners();
    }

    closeDetails() {
        this.selectedPlant = null;
        this.isEditing = false;
        this.render();
        this.setupEventListeners();
    }

    async waterPlant() {
        if (!this.selectedPlant) return;

        const today = new Date().toISOString().split('T')[0];
        this.selectedPlant.lastWater = today;

        const plantIndex = window.plantikon.plants.findIndex(p => p.name === this.selectedPlant.name
        && this.selectedPlant.nickname === p.nickname);
        if (plantIndex !== -1) {
            window.plantikon.plants[plantIndex].updateLastWater(today);

            // 🔥 Firebase-Update hinzufügen:
            try {
                await updatePlantInFirebase(window.plantikon.plants[plantIndex]);
                console.log("Wasser-Datum erfolgreich in Firestore aktualisiert.");
            } catch (error) {
                console.error("Fehler beim Aktualisieren in Firestore:", error);
            }
        }

        this.render();
        this.setupEventListeners();
    }

    toggleEdit() {
        this.isEditing = !this.isEditing;
        this.render();
        this.setupEventListeners();
    }

    async saveChanges() {
        if (!this.selectedPlant) return;

        this.querySelectorAll('[data-field]').forEach(input => {
            const field = input.dataset.field;
            if (field === 'lastWater') {
                this.selectedPlant.updateLastWater(input.value);
            } else {
                this.selectedPlant[field] = input.value;
            }
        });

        const plantIndex = window.plantikon.plants.findIndex(p => p.name === this.selectedPlant.name);
        if (plantIndex !== -1) {
            window.plantikon.plants[plantIndex] = Plant.fromJSON(this.selectedPlant);
            await updatePlantInFirebase(window.plantikon.plants[plantIndex]);
        }


        try {
            await updatePlantInFirebase(window.plantikon.plants[plantIndex]);
            console.log("Änderungen erfolgreich gespeichert!");
        } catch (error) {
            console.error("Fehler beim Speichern in Firestore:", error);
        }

        this.isEditing = false;
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Suchfunktion
        const searchInput = this.querySelector('#plantSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                this.querySelectorAll('.plant-card').forEach(card => {
                    const searchableText = card.dataset.searchable;
                    card.style.display = searchableText.includes(searchTerm) ? 'block' : 'none';
                });
            });
        }

        if (!this.selectedPlant) {
            this.querySelectorAll('.plant-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    if (e.target.closest('.delete-btn')) return;
                    const plantData = JSON.parse(card.dataset.plant);
                    this.showDetails(plantData);
                });
            });
        } else {
            this.querySelector('.back-btn')?.addEventListener('click', () => this.closeDetails());
            this.querySelector('.water-now-btn')?.addEventListener('click', () => this.waterPlant());
            this.querySelector('.edit-btn')?.addEventListener('click', () => this.toggleEdit());
            this.querySelector('.delete-btn')?.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deletePlant();
            });
            this.querySelector('.save-btn')?.addEventListener('click', () => this.saveChanges());
            this.querySelector('.cancel-btn')?.addEventListener('click', () => {
                this.isEditing = false;
                this.render();
                this.setupEventListeners();
            });
        }
    }

    template() {
        if (this.isLoading) {
            return `<loading-animation></loading-animation>`;
        }

        if (this.selectedPlant) {
            return this.plantDetailTemplate();
        }
        return this.galleryTemplate();
    }


    async deletePlant() {
        if (!this.selectedPlant) return;

        if (confirm(`Möchten Sie "${this.selectedPlant.nickname}" wirklich löschen?`)) {
            const plantIndex = window.plantikon.plants.findIndex(p =>
                p.name === this.selectedPlant.name &&
                p.nickname === this.selectedPlant.nickname
            );

            if (plantIndex !== -1) {
                try {
                    await deletePlantFromFirebase(window.plantikon.plants[plantIndex].id);
                    console.log("Pflanze in Firestore gelöscht");
                } catch (error) {
                    console.error("Fehler beim Löschen aus Firestore:", error);
                }

                window.plantikon.plants.splice(plantIndex, 1);
                this.closeDetails();
            }
        }
    }


    galleryTemplate() {
        return /*html*/`
            <section id="main_content" class="my-plants-gallery">
                <h1 class="myPlantHeading">My Plants🪴</h1>
                
                <!-- Suchfeld -->
                <div class="search-container">
                    <input type="text" id="plantSearch" placeholder="Search..." class="search-input">
                    <i class="bi bi-search search-icon"></i>
                </div>
                
                <div class="plants-grid">
                    ${window.plantikon.plants.map(plant => `
                        <div class="plant-card" data-plant='${JSON.stringify(plant)}' 
                             data-searchable="${plant.name.toLowerCase()} ${plant.nickname.toLowerCase()}">
                            <img src="${plant.image.startsWith('data:') ? plant.image : 'img/' + plant.image}" 
                                 alt="${plant.name}" class="plant-image">
                            <div class="plant-info plant-names">
                                <div class="plant-name">${plant.name}</div>
                                
                                <div class="plant-nickname">"${plant.nickname}"</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    plantDetailTemplate() {
        const p = this.selectedPlant;
        if (!p) return this.galleryTemplate();
        console.log("DEBUG DATE", p.lastWater, this.formatDate(p.lastWater));
        return /*html*/`
        <section id="main_content" class="plant-detail">
            <!-- Back Button oben -->
            <div style="margin-bottom: 20px;">
                <button class="back-btn" style="background: none;
                 border: none; cursor: pointer;">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
    
            <!-- Name und Bearbeiten-Button in einer Zeile -->
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h1 class="detail-title">${p.name} 
                    ${this.isEditing ?
                `<input class="nickname-input" value="${p.nickname}" data-field="nickname">` :
                `</h1>
                <div>
                    <button class="edit-btn" style="margin-right: 10px; background: none;
                     border: none; cursor: pointer;">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="delete-btn" style="background: none; border: none;
                     cursor: pointer; color: #e74c3c; font-size: font-size: 1.2rem;">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
                <span style="width: 100%" class="nickname">"${p.nickname}"</span>`}
            </div>
            </div>
            
            <img src="${p.image.startsWith('data:') ? p.image : 'img/' + p.image}" alt="${p.name}" class="detail-image">
            
            <div class="plant-specs">
                <div class="spec-row">
                    <span class="spec-label">Type:</span>
                    <span class="spec-value">
                        ${this.isEditing ?
                `<input class="edit-input" value="${p.type}" data-field="type">` :
                p.type}
                    </span>
                </div>
                
                <div class="spec-row">
                    <span class="spec-label">Watering:</span>
                    <span class="spec-value">
                        ${this.isEditing ?
                `<input class="edit-input" type="number" value="${p.watering}" data-field="watering">` :
                "every " + p.watering + " days"}
                    </span>
                </div>
                
                <div class="spec-row">
                    <span class="spec-label">Light level:</span>
                    <span class="spec-value">
                        ${this.isEditing ?
                `<select class="edit-input" id="editLightLevel" data-field="light">
                   <option value="low" ${p.light === 'low' ? 'selected' : ''}>Low light</option>
                   <option value="medium" ${p.light === 'medium' ? 'selected' : ''}>Medium light</option>
                   <option value="high" ${p.light === 'high' ? 'selected' : ''}>Bright light</option>
                </select>` :
                p.light}
                    </span>
                </div>
                
                <div class="watering-section">
                    <div class="spec-row">
                        <span class="spec-label">Last watered:</span>
                        <span class="spec-value">
                            ${this.isEditing ?
                `<input type="date" class="edit-input time-input" value="${this.formatDate(p.lastWater)}" data-field="lastWater">` :
                `<span class="last-watered">${this.formatDate(p.lastWater)}</span>`}
                        </span>
                    </div>
                    ${!this.isEditing ? `
                    <button class="water-now-btn"">
                        <i class="bi bi-droplet"></i> Water now
                    </button>
                    ` : ''}
                </div>
            </div>
            
            ${this.isEditing ? `
            <div class="action-buttons">
                <button class="save-btn save-cancel-delete">
                    <i class="bi bi-check"></i> Save
                </button>
                <button class="cancel-btn save-cancel-delete">
                    <i class="bi bi-x"></i> Cancel
                </button>
            </div>
            ` : ''}
        </section>
    `;
    }

    async deletePlant() {
        if (!this.selectedPlant) return;

        if (confirm(`Möchten Sie "${this.selectedPlant.nickname}" wirklich löschen?`)) {
            const plantIndex = window.plantikon.plants.findIndex(p =>
                p.name === this.selectedPlant.name &&
                p.nickname === this.selectedPlant.nickname
            );

            if (plantIndex !== -1) {
                try {
                    await deletePlantFromFirebase(window.plantikon.plants[plantIndex].id);
                    console.log("Pflanze in Firestore gelöscht");
                } catch (error) {
                    console.error("Fehler beim Löschen aus Firestore:", error);
                }

                window.plantikon.plants.splice(plantIndex, 1);
                this.closeDetails();
            }
        }
    }

    isRecentlyWatered(dateString) {
        const wateredDate = new Date(dateString);
        const today = new Date();
        const diffTime = today - wateredDate;
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        return diffDays < 2;
    }

    formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        if (isNaN(d)) return '';
        return d.toISOString().split('T')[0];
    }


}

customElements.define('myplants-component', MyPlantsComponent);
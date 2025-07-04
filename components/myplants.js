'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();

        // for (const plant of this.plants) {
        //     window.plantikon.addPlant(plant);
        // }

        this.selectedPlant = null;
        this.isEditing = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.render();
        console.log(window.plantikon.plants)
        this.setupEventListeners();
    }

    showDetails(plant) {
        this.selectedPlant = {...plant};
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

    waterPlant() {
        if (!this.selectedPlant) return;

        const today = new Date().toISOString().split('T')[0];
        this.selectedPlant.lastWatered = today;

        const plantIndex = this.plants.findIndex(p => p.name === this.selectedPlant.name);
        if (plantIndex !== -1) {
            this.plants[plantIndex].lastWatered = today;
        }

        this.render();
        this.setupEventListeners();
    }

    toggleEdit() {
        this.isEditing = !this.isEditing;
        this.render();
        this.setupEventListeners();
    }

    saveChanges() {
        if (!this.selectedPlant) return;

        this.querySelectorAll('[data-field]').forEach(input => {
            const field = input.dataset.field;
            this.selectedPlant[field] = input.value;
        });

        const plantIndex = this.plants.findIndex(p => p.name === this.selectedPlant.name);
        if (plantIndex !== -1) {
            this.plants[plantIndex] = {...this.selectedPlant};
        }

        this.isEditing = false;
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        if (!this.selectedPlant) {
            this.querySelectorAll('.plant-card').forEach(card => {
                card.addEventListener('click', () => {
                    const plantData = JSON.parse(card.dataset.plant);
                    this.showDetails(plantData);
                });
            });
        } else {
            this.querySelector('.back-btn')?.addEventListener('click', () => this.closeDetails());
            this.querySelector('.water-now-btn')?.addEventListener('click', () => this.waterPlant());
            this.querySelector('.edit-btn')?.addEventListener('click', () => this.toggleEdit());
            this.querySelector('.save-btn')?.addEventListener('click', () => this.saveChanges());
            this.querySelector('.cancel-btn')?.addEventListener('click', () => {
                this.isEditing = false;
                this.render();
                this.setupEventListeners();
            });
        }
    }

    template() {
        if (this.selectedPlant) {
            return this.plantDetailTemplate();
        }
        return this.galleryTemplate();
    }

    galleryTemplate() {
        console.log(this.plants);
        return `
               <section id="main_content" class="my-plants-gallery">
            <h1>My Plants :)</h1>
            
            <div class="plants-grid">
                ${window.plantikon.plants.map(plant => `
                    <div class="plant-card" data-plant='${JSON.stringify(plant)}'>
                        <img src="${plant.image.startsWith('data:') ? plant.image : 
                            'img/' + plant.image}" alt="${plant.name}" class="plant-image">
                        <div class="plant-info">
                            <div class="plant-name">${plant.name}</div>
                            <div class="plant-nickname">${plant.nickname}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
        `;
    }

    plantDetailTemplate() {
        const p = this.selectedPlant;
        return /*html*/`
    <section id="main_content" class="plant-detail">
        <!-- Back Button oben -->
        <div style="margin-bottom: 20px;">
            <button class="back-btn">
                <i class="bi bi-arrow-left"></i> Back
            </button>
        </div>

        <!-- Name und Bearbeiten-Button in einer Zeile -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h1 class="detail-title">${p.name} 
                ${this.isEditing ?
            `<input class="nickname-input" value="${p.nickname}" data-field="nickname">` :
            `<span class="nickname">"${p.nickname}"</span>`}
            </h1>
            <button class="edit-btn">
                <i class="bi bi-pencil"></i>
            </button>
        </div>
        
        <img src="${p.image.startsWith('data:') ? p.image : 'img/' + p.image}" 
            alt="${p.name}" class="detail-image">
        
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
            `<input class="edit-input" type="number" min="0" value="${p.watering}" data-field="watering">` :
            "every " + p.watering + " days"}
                </span>
            </div>
            
            <div class="spec-row">
                <span class="spec-label">Light:</span>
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
            `<input type="date" class="edit-input" value="${p.lastWatered}" data-field="lastWatered">` :
            `<span class="last-watered">${p.lastWatered}</span>`}
                    </span>
                </div>
                ${!this.isEditing ? `
                <button class="water-now-btn">
                    <i class="bi bi-droplet"></i> Water now
                </button>
                ` : ''}
            </div>
        </div>
        
        ${this.isEditing ? `
        <div class="action-buttons">
            <button class="save-btn">
                <i class="bi bi-check"></i> Save
            </button>
            <button class="cancel-btn">
                <i class="bi bi-x"></i> Cancel
            </button>
        </div>
        ` : ''}
    </section>
    `;
    }

    isRecentlyWatered(dateString) {
        const wateredDate = new Date(dateString);
        const today = new Date();
        const diffTime = today - wateredDate;
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        return diffDays < 2;
    }
}

customElements.define('myplants-component', MyPlantsComponent);
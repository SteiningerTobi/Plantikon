'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();
        this.plants = [
            {
                name: 'Bromelia',
                nickname: 'Jimmy',
                type: 'cactus',
                watering: '1/week',
                light: 'high',
                image: 'bromelia.jpg',
                lastWatered: '2023-06-20'
            },
            {
                name: 'Monstera',
                nickname: 'Liselotte',
                type: 'tropical',
                watering: '2/week',
                light: 'medium',
                image: 'monstera.jpg',
                lastWatered: '2023-06-18'
            },
            {
                name: 'Cactus',
                nickname: 'Mein kleiner grüner Kaktus',
                type: 'desert',
                watering: '1/month',
                light: 'high',
                image: 'cactus.jpg',
                lastWatered: '2023-06-01'
            },
            {
                name: 'Orchidee',
                nickname: 'Sarah',
                type: 'epiphyte',
                watering: '1/week',
                light: 'medium',
                image: 'orchid.jpg',
                lastWatered: '2023-06-19'
            }
        ];
        this.selectedPlant = null;
    }

    connectedCallback() {
        super.connectedCallback();
        this.render();
        this.setupEventListeners();
    }

    showDetails(plant) {
        this.selectedPlant = {...plant}; // Kopie erstellen
        this.render();
        this.setupEventListeners();
    }

    closeDetails() {
        this.selectedPlant = null;
        this.render();
        this.setupEventListeners();
    }

    waterPlant() {
        if (!this.selectedPlant) return;

        // Aktuelles Datum im Format YYYY-MM-DD
        const today = new Date().toISOString().split('T')[0];

        // Update in selectedPlant
        this.selectedPlant.lastWatered = today;

        // Update in plants-Array
        const plantIndex = this.plants.findIndex(p => p.name === this.selectedPlant.name);
        if (plantIndex !== -1) {
            this.plants[plantIndex].lastWatered = today;
        }

        // Neu rendern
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
        }
    }

    template() {
        if (this.selectedPlant) {
            return this.plantDetailTemplate();
        }
        return this.galleryTemplate();
    }

    galleryTemplate() {
        return /*html*/`
        <style>
            .my-plants-gallery {
                padding: 20px;
                max-width: 1200px;
                margin: 0 auto;
            }
            
            h1 {
                color: var(--logo-color);
                text-align: center;
                margin-bottom: 30px;
                font-size: 2rem;
            }
            
            .plants-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 20px;
            }
            
            .plant-card {
                background: white;
                border-radius: 10px;
                overflow: hidden;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                cursor: pointer;
                transition: transform 0.3s;
            }
            
            .plant-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 5px 10px rgba(0,0,0,0.2);
            }
            
            .plant-image {
                width: 100%;
                height: 180px;
                object-fit: cover;
                border-bottom: 1px solid #eee;
            }
            
            .plant-info {
                padding: 15px;
            }
            
            .plant-name {
                font-weight: bold;
                color: var(--logo-color);
                margin-bottom: 5px;
                font-size: 1.2rem;
            }
            
            .plant-nickname {
                color: #666;
                font-style: italic;
            }
        </style>

        <section id="main_content" class="my-plants-gallery">
            <h1>My Plants</h1>
            
            <div class="plants-grid">
                ${this.plants.map(plant => `
                    <div class="plant-card" data-plant='${JSON.stringify(plant)}'>
                        <img src="img/${plant.image}" alt="${plant.name}" class="plant-image">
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
        <style>
        /* muss hier sein, weil man auf das anders nicht zugreifen kann*/
            .last-watered {
            font-weight: bold;
            color: ${this.isRecentlyWatered(p.lastWatered) ? '#4CAF50' : '#F44336'};
        }
        </style>

        <section id="main_content" class="plant-detail">
            <div class="detail-header">
                <h1 class="detail-title">${p.name} <span class="nickname">"${p.nickname}"</span></h1>
                <button class="back-btn">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
            
            <img src="img/${p.image}" alt="${p.name}" class="detail-image">
            
            <div class="plant-specs">
                <div class="spec-row">
                    <span class="spec-label">Type:</span>
                    <span class="spec-value">${p.type}</span>
                </div>
                
                <div class="spec-row">
                    <span class="spec-label">Watering:</span>
                    <span class="spec-value">${p.watering}</span>
                </div>
                
                <div class="spec-row">
                    <span class="spec-label">Light:</span>
                    <span class="spec-value">${p.light}</span>
                </div>
                
                <div class="watering-section">
                    <div class="spec-row">
                        <span class="spec-label">Last watered:</span>
                        <span class="spec-value last-watered">${p.lastWatered}</span>
                    </div>
                    <button class="water-now-btn">
                        <i class="bi bi-droplet"></i> Water now
                    </button>
                </div>
            </div>
        </section>
        `;
    }

    //hat KI gemacht idk haha
    isRecentlyWatered(dateString) {
        const wateredDate = new Date(dateString);
        const today = new Date();
        const diffTime = today - wateredDate;
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        return diffDays < 2;
    }
}

customElements.define('myplants-component', MyPlantsComponent);
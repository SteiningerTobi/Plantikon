'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class MyPlantsComponent extends Plantikon_Component {
    constructor() {
        super();
        this.plants = [
        ];
        this.selectedPlant = null;
        this.isEditing = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.render();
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

        const plantIndex = window.plantikon.plants.findIndex(p => p.name === this.selectedPlant.name
        && this.selectedPlant.nickname === p.name);
        if (plantIndex !== -1) {
            window.plantikon.plants[plantIndex].lastWatered = today;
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

        const plantIndex = window.plantikon.plants.findIndex(p =>
            p.name === this.selectedPlant.name && this.selectedPlant.nickname === p.name);
        if (plantIndex !== -1) {
            window.plantikon.plants[plantIndex] = {...this.selectedPlant};
        }
        //
        // // Update global plants array if exists
        // if (window.plantikon) {
        //     window.plantikon.plants = this.plants;
        // }

        this.isEditing = false;
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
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
        if (this.selectedPlant) {
            return this.plantDetailTemplate();
        }
        return this.galleryTemplate();
    }

    deletePlant() {
        if (!this.selectedPlant) return;

        if (confirm(`Möchten Sie "${this.selectedPlant.nickname}" wirklich löschen?`)) {
            const plantIndex = this.plants.findIndex(p =>
                p.name === this.selectedPlant.name &&
                p.nickname === this.selectedPlant.nickname
            );

            if (plantIndex !== -1) {
                this.plants.splice(plantIndex, 1);
                this.closeDetails();

                // Update global plants array if exists
                if (window.plantikon) {
                    window.plantikon.plants = this.plants;
                }
            }
        }
    }

    galleryTemplate() {
        return /*html*/`
               <section id="main_content" class="my-plants-gallery">
            <h1>My Plants :)</h1>
            
            <div class="plants-grid">
                ${window.plantikon.plants.map(plant => `
                    <div class="plant-card" data-plant='${JSON.stringify(plant)}'>
                    <img src="${plant.image.startsWith('data:') ? plant.image : 'img/' + plant.image}" alt="${plant.name}" class="plant-image">
                        <div class="plant-info plant-names">
                            <div class="plant-name">${plant.name}</div>
                            <div class="plant-nickname">&nbsp;-&nbsp;</div>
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
                `<input class="edit-input" value="${p.watering}" data-field="watering">` :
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
                    <button class="water-now-btn">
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






























































//
//
//
// 'use strict';
//
// import Plantikon_Component from "../core/plantikon_component.js";
//
// export default class MyPlantsComponent extends Plantikon_Component {
//     constructor() {
//         super();
//         this.plants = window.plantikon?.plants || [
//             {
//                 name: 'Bromelia',
//                 nickname: 'Jimmy',
//                 type: 'cactus',
//                 watering: '1/week',
//                 light: 'high',
//                 image: 'bromelia.jpg',
//                 lastWatered: '2023-06-20'
//             },
//             {
//                 name: 'Monstera',
//                 nickname: 'Liselotte',
//                 type: 'tropical',
//                 watering: '2/week',
//                 light: 'medium',
//                 image: 'monstera.jpg',
//                 lastWatered: '2023-06-18'
//             },
//             {
//                 name: 'Cactus',
//                 nickname: 'Mein kleiner grüner Kaktus',
//                 type: 'desert',
//                 watering: '1/month',
//                 light: 'high',
//                 image: 'cactus.jpg',
//                 lastWatered: '2023-06-01'
//             },
//             {
//                 name: 'Orchidee',
//                 nickname: 'Sarah',
//                 type: 'epiphyte',
//                 watering: '1/week',
//                 light: 'medium',
//                 image: 'orchid.jpg',
//                 lastWatered: '2023-06-19'
//             }
//         ];
//         this.selectedPlant = null;
//         this.isEditing = false;
//     }
//
//     connectedCallback() {
//         super.connectedCallback();
//         this.render();
//         this.setupEventListeners();
//     }
//
//     showDetails(plant) {
//         this.selectedPlant = {...plant};
//         this.isEditing = false;
//         this.render();
//         this.setupEventListeners();
//     }
//
//     closeDetails() {
//         this.selectedPlant = null;
//         this.isEditing = false;
//         this.render();
//     }
//
//     waterPlant() {
//         if (!this.selectedPlant) return;
//
//         const today = new Date().toISOString().split('T')[0];
//         this.selectedPlant.lastWatered = today;
//
//         const plantIndex = this.plants.findIndex(p =>
//             p.name === this.selectedPlant.name &&
//             p.nickname === this.selectedPlant.nickname
//         );
//
//         if (plantIndex !== -1) {
//             this.plants[plantIndex].lastWatered = today;
//         }
//
//         this.render();
//     }
//
//     toggleEdit() {
//         this.isEditing = !this.isEditing;
//         this.render();
//     }
//
//     saveChanges() {
//         if (!this.selectedPlant) return;
//
//         this.querySelectorAll('[data-field]').forEach(input => {
//             const field = input.dataset.field;
//             this.selectedPlant[field] = input.value;
//         });
//
//         const plantIndex = this.plants.findIndex(p =>
//             p.name === this.selectedPlant.name &&
//             p.nickname === this.selectedPlant.nickname
//         );
//
//         if (plantIndex !== -1) {
//             this.plants[plantIndex] = {...this.selectedPlant};
//
//             // Update global plants array if exists
//             if (window.plantikon) {
//                 window.plantikon.plants = this.plants;
//             }
//         }
//
//         this.isEditing = false;
//         this.render();
//     }
//
//     setupEventListeners() {
//         if (!this.selectedPlant) {
//             this.querySelectorAll('.plant-card').forEach(card => {
//                 card.addEventListener('click', (e) => {
//                     if (e.target.closest('.delete-btn')) return;
//                     const plantData = JSON.parse(card.dataset.plant);
//                     this.showDetails(plantData);
//                 });
//             });
//         } else {
//             this.querySelector('.back-btn')?.addEventListener('click', () => this.closeDetails());
//             this.querySelector('.water-now-btn')?.addEventListener('click', () => this.waterPlant());
//             this.querySelector('.edit-btn')?.addEventListener('click', () => this.toggleEdit());
//             this.querySelector('.delete-btn')?.addEventListener('click', (e) => {
//                 e.stopPropagation();
//                 this.deletePlant();
//             });
//             this.querySelector('.save-btn')?.addEventListener('click', () => this.saveChanges());
//             this.querySelector('.cancel-btn')?.addEventListener('click', () => {
//                 this.isEditing = false;
//                 this.render();
//             });
//         }
//     }
//
//     template() {
//         if (this.selectedPlant) {
//             return this.plantDetailTemplate();
//         }
//         return this.galleryTemplate();
//     }
//
//     galleryTemplate() {
//         return /html/`
//         <section id="main_content" class="my-plants-gallery">
//             <h1>My Plants :)</h1>
//
//             <div class="plants-grid">
//                 ${this.plants.map(plant => `
//                     <div class="plant-card" data-plant='${JSON.stringify(plant)}'>
//                         <img src="${plant.image.startsWith('data:') ? plant.image : 'img/' + plant.image}"
//                              alt="${plant.name}"
//                              class="plant-image">
//                         <div class="plant-info">
//                             <div class="plant-name">${plant.name}</div>
//                             <div class="plant-nickname">${plant.nickname}</div>
//                         </div>
//                     </div>
//                 `).join('')}
//             </div>
//         </section>
//         `;
//     }
//
//     plantDetailTemplate() {
//         const p = this.selectedPlant;
//         if (!p) return this.galleryTemplate();
//
//         return /html/`
//         <section id="main_content" class="plant-detail">
//             <div style="margin-bottom: 20px;">
//                 <button class="back-btn" style="background: none; border: none; cursor: pointer;">
//                     <i class="bi bi-arrow-left"></i> Back
//                 </button>
//             </div>
//
//             <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
//                 <h1 class="detail-title">${p.name}
//                     ${this.isEditing ?
//             `<input class="nickname-input"
//                             value="${p.nickname}"
//                             data-field="nickname"
//                             style="padding: 5px; border: 1px solid #ddd; border-radius: 4px;">` :
//             <span class="nickname">"${p.nickname}"</span>}
//                 </h1>
//                 <div>
//                     <button class="edit-btn" style="margin-right: 10px; background: none; border: none; cursor: pointer;">
//                         <i class="bi bi-pencil"></i>
//                     </button>
//                     <button class="delete-btn" style="background: none; border: none; cursor: pointer; color: #e74c3c;">
//                         <i class="bi bi-trash"></i>
//                     </button>
//                 </div>
//             </div>
//
//             <img src="${p.image.startsWith('data:') ? p.image : 'img/' + p.image}"
//                  alt="${p.name}"
//                  style="max-width: 100%; border-radius: 8px; margin-bottom: 20px;">
//
//             <div style="margin-bottom: 20px;">
//                 <div style="margin-bottom: 15px;">
//                     <span style="font-weight: bold; margin-right: 10px;">Type:</span>
//                     ${this.isEditing ?
//             `<input class="edit-input"
//                             value="${p.type}"
//                             data-field="type"
//                             style="padding: 5px; border: 1px solid #ddd; border-radius: 4px;">` :
//             <span>${p.type}</span>}
//                 </div>
//
//                 <div style="margin-bottom: 15px;">
//                     <span style="font-weight: bold; margin-right: 10px;">Watering:</span>
//                     ${this.isEditing ?
//             `<input class="edit-input"
//                             value="${p.watering}"
//                             data-field="watering"
//                             style="padding: 5px; border: 1px solid #ddd; border-radius: 4px;">` :
//             <span>${p.watering}</span>}
//                 </div>
//
//                 <div style="margin-bottom: 15px;">
//                     <span style="font-weight: bold; margin-right: 10px;">Light:</span>
//                     ${this.isEditing ?
//             `<input class="edit-input"
//                             value="${p.light}"
//                             data-field="light"
//                             style="padding: 5px; border: 1px solid #ddd; border-radius: 4px;">` :
//             <span>${p.light}</span>}
//                 </div>
//
//                 <div style="margin-top: 25px;">
//                     <div style="margin-bottom: 15px;">
//                         <span style="font-weight: bold; margin-right: 10px;">Last watered:</span>
//                         ${this.isEditing ?
//             `<input type="date"
//                                 class="edit-input"
//                                 value="${p.lastWatered}"
//                                 data-field="lastWatered"
//                                 style="padding: 5px; border: 1px solid #ddd; border-radius: 4px;">` :
//             <span>${p.lastWatered}</span>}
//                     </div>
//                     ${!this.isEditing ? `
//                     <button class="water-now-btn"
//                             style="background-color: #3498db; color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer;">
//                         <i class="bi bi-droplet"></i> Water now
//                     </button>
//                     ` : ''}
//                 </div>
//             </div>
//
//             ${this.isEditing ? `
//             <div style="display: flex; gap: 10px;">
//                 <button class="save-btn"
//                         style="background-color: #2ecc71; color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer;">
//                     <i class="bi bi-check"></i> Save
//                 </button>
//                 <button class="cancel-btn"
//                         style="background-color: #e74c3c; color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer;">
//                     <i class="bi bi-x"></i> Cancel
//                 </button>
//             </div>
//             ` : ''}
//         </section>
//         `;
//     }
// }
//
// customElements.define('myplants-component', MyPlantsComponent);
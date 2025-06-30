'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class WateringComponent extends Plantikon_Component {
    constructor() {
        super();
        this.text = 'Watering Schedule';
        this.days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        this.currentDate = new Date();
        this.wateringDays = {
            'Bromelia': [1, 3], // Montag, Mittwoch
            'Monstera': [2, 5],  // Dienstag, Freitag
            'Cactus': [0],       // Sonntag
            'Orchidee': [1, 4]   // Montag, Donnerstag
        };
    }

    template() {
        return /*html*/`
        
        <section id="main_content" class="watering-container">
            <h1>${this.text}</h1>
            <p>Keep track of your plants' watering needs</p>
            
            <div class="calendar">
                ${this.days.map((day, index) => `
                    <div class="day-header">${day}</div>
                    <div class="day-cell ${this.isToday(index) ? 'today' : ''} ${this.isWateringDay(index) ? 'watering-day' : ''}">
                        ${this.getPlantsForDay(index).map(plant => `
                            <div class="plant-badge">${plant}</div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>
            
            <div class="current-day-view">
                <h3>Today's Watering</h3>
                <div class="mobile-day today">
                    ${this.getPlantsForDay(this.currentDate.getDay()).length > 0 ?
            this.getPlantsForDay(this.currentDate.getDay()).map(plant => `
                            <div class="plant-badge">${plant}</div>
                        `).join('') :
            '<p>No plants to water today</p>'}
                </div>
            </div>
        </section>
        `;
    }

    isToday(dayIndex) {
        return dayIndex === this.currentDate.getDay();
    }

    isWateringDay(dayIndex) {
        return Object.values(this.wateringDays).some(days => days.includes(dayIndex));
    }

    getPlantsForDay(dayIndex) {
        return Object.entries(this.wateringDays)
            .filter(([plant, days]) => days.includes(dayIndex))
            .map(([plant]) => plant);
    }
}

customElements.define('watering-component', WateringComponent);


/*<div class="container">
                <img src="logo.png" alt="loading" class="loading-animation"/>
                <div class="loadingText">Loading<span class="dot-animation"></span></div>
            </div>*/
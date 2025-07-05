import { savePlantToFirebase, loadPlantsFromFirebase, updatePlantInFirebase } from '../js/db.js';
import Plant from "./Plant.js";

export default class myPlantikon{
    constructor(plants, id) {

        this.plants = plants ?? [];
        this.id = id ?? crypto.randomUUID();
    }
    addPlant(plant) {
        this.plants.push(plant);
    }

    removePlantById(plantId) {
        this.plants = this.plants.filter(p => p.id !== plantId);
    }

    getPlantById(plantId) {
        return this.plants.find(p => p.id === plantId) || null;
    }

    async updatePlant(updatedPlant) {
        const index = this.plants.findIndex(p => p.id === updatedPlant.id);
        if (index !== -1) {
            this.plants[index] = updatedPlant;
            //await updatePlantInFirebase(updatedPlant);
        }
    }

    getAllPlants() {
        return this.plants;
    }

    toJSON() {
        return {
            id: this.id,
            plants: this.plants.map(p => p.toJSON?.() || p)
        };
    }

    static fromJSON(json) {
        return new MyPlantikon(json.id, json.plants);
    }
}

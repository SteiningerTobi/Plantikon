/**
 * Represents a plant entity with hydration tracking.
 * Supports JSON serialization and date validation.
 */
export default class Plant {
    constructor(id, name, nickname, image, type, lastWater, light, watering) {
        this.id = id || crypto.randomUUID();
        this.name = name || 'myPlant';
        this.nickname = nickname || name || 'myPlant';
        this.image = image || '';
        this.type = type || 'type unknown';

        if (lastWater) {
            const parsedDate = new Date(lastWater);
            this.lastWater = isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
        } else {
            this.lastWater = new Date();
        }

        this.light = light || "medium";
        this.watering = watering || null;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            nickname: this.nickname,
            image: this.image,
            type: this.type,
            lastWater: (this.lastWater && !isNaN(this.lastWater.getTime())) ? this.lastWater.toISOString() : null,
            light: this.light,
            watering: this.watering
        };
    }

    async updateLastWater(lastWater){
        const date = new Date(lastWater);
        this.lastWater = isNaN(date.getTime()) ? new Date() : date;
    }


    static fromJSON(json) {
        return new Plant(
            json.id,
            json.name,
            json.nickname,
            json.image,
            json.type,
            json.lastWater,
            json.light,
            json.watering
        );
    }
}


export default class Plant{
    constructor(id, name, nickname, image, type, lastWater, light, watering) {
        this.id = id || crypto.randomUUID();
        this.name = name || 'myPlant';
        this.nickname = nickname || name || 'myPlant';
        this.image = image || '';
        this.type = type || 'type unknown';
        this.lastWater = lastWater ? new Date(lastWater) : new Date();
        this.light = light || null;
        this.watering = watering || null;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            nickname: this.nickname,
            image: this.image,
            type: this.type,
            lastWater: this.lastWater ? this.lastWater.toISOString() : null,
            light: this.light,
            watering: this.watering
        };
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
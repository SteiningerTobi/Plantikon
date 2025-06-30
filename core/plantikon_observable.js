export default class Plantikon_observable extends Set {

    constructor(initialValue) {
        super();
        this._value = initialValue;
    }

    notify() {
        this.forEach((listenerFn) => listenerFn(this._value));
    }

    subscribe(listenerFn = (_value) => {}) {
        this.add(listenerFn);
        return () => this.delete(listenerFn);
    }

    set(newValue, notifyListeners = true) {
        if (newValue !== this._value) {
            this._value = newValue;
            notifyListeners && this.notify();
        }
    }

    get() {
        return this._value;
    }

    get value() {
        return this._value;
    }

    set value(newValue) {
        this.set(newValue);
    }

    toJSON() {
        return this.value;
    }
    valueOf() {
        return this.value;
    }
    toString() {
        return String(this.value);
    }

    peek() {
        return this._value;
    }
}

// Convenience shorthand method
export const obs = (value) => new Plantikon_observable(value);

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SensorAdapter = void 0;
class SensorAdapter {
    constructor(oldSensor) {
        this.oldSensor = oldSensor;
    }
    getTemperatureCelsius() {
        const fahrenheit = this.oldSensor.getTempInFahrenheit();
        return (fahrenheit - 32) * 5 / 9;
    }
}
exports.SensorAdapter = SensorAdapter;

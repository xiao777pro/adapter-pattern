import { TemperatureSensor } from "./TemperatureSensor";
import { OldSensor } from "./OldSensor";

export class SensorAdapter implements TemperatureSensor {

    private oldSensor: OldSensor;

    constructor(oldSensor: OldSensor) {
        this.oldSensor = oldSensor;
    }

    public getTemperatureCelsius(): number {

        const fahrenheit = this.oldSensor.getTempInFahrenheit();
        return (fahrenheit - 32) * 5 / 9;

    }
}

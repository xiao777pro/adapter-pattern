import { SensorAdapter } from "./SensorAdapter";
import { OldSensor } from "./OldSensor";
import { TemperatureSensor } from "./TemperatureSensor";

const sensor: TemperatureSensor = new SensorAdapter(
    new OldSensor()
);

console.log(
    "Temperatura: " +
    sensor.getTemperatureCelsius().toFixed(2) +
    " °C"
);

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const SensorAdapter_1 = require("./SensorAdapter");
const OldSensor_1 = require("./OldSensor");
const sensor = new SensorAdapter_1.SensorAdapter(new OldSensor_1.OldSensor());
console.log("Temperatura: " +
    sensor.getTemperatureCelsius().toFixed(2) +
    " °C");

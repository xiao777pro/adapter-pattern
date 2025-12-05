# adapter-pattern

##  Estudiante
- Nombre: Kelly Valentina Arauz Ponce
- Materia: Programación Orientada a Objetos
- Tema: Patrón Adapter
- Lenguaje: TypeScript

## Descripción

Este proyecto demuestra la implementación del **Patrón de Diseño Adapter** utilizando **TypeScript**.

La aplicación soluciona la incompatibilidad entre una aplicación moderna que requiere trabajar con temperaturas en **Celsius** y un sensor antiguo que proporciona los datos únicamente en **Fahrenheit**.

Mediante un **Adapter**, ambos sistemas pueden comunicarse sin modificar el código del sensor original.

---

## Tipo de Patrón

- **Nombre:** Adapter
- **Tipo:** Patrón estructural

El patrón Adapter permite adaptar una clase existente para que funcione con una
interfaz que el cliente espera, sin alterar su implementación original.

---

##  Problema

El sistema moderno necesita trabajar con temperaturas en grados Celsius.

Sin embargo, el sensor disponible (`OldSensor`) devuelve los valores en Fahrenheit.
Debido a que se trata de código legado, **no puede modificarse directamente**.

Esto provoca una incompatibilidad de interfaces.

---

## Solución

Se implementa un **TemperatureAdapter** que:

- Obtiene la temperatura en Fahrenheit desde el sensor antiguo.
- Convierte el valor a Celsius.
- Devuelve el resultado utilizando la interfaz que el cliente necesita.

---

##  Diagrama del Patrón Adapter

```mermaid
classDiagram
    class ITemperature {
        <<interface>>
        +getTemperatureCelsius(): number
    }

    class OldSensor {
        +getTempInFahrenheit(): number
    }

    class TemperatureAdapter {
        -sensor: OldSensor
        +getTemperatureCelsius(): number
    }

    ITemperature <|.. TemperatureAdapter
    TemperatureAdapter --> OldSensor

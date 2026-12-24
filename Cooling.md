# Summer heat balance for Vayu and Tara

[Summer.html](Summer.html) compares the non-AC coaches at full outdoor airflow with the windows closed. Select a headcount, weather, journey duration and number of working intake and exhaust pairs. The exposure time changes total heat added and total air delivered. The model estimates one steady air temperature for each condition.

## Example trip

Assume 45°C outside at 60% relative humidity, a protected roof and shell, and a 15-hour trip. Each working pair delivers and removes 2,160 m³/h. The incoming air stays at 45°C.

| Load | Sensible heat | Heat added in 15 h | Cabin with 4 pairs | Cabin with 3 pairs |
| --- | ---: | ---: | ---: | ---: |
| Tara, 64 people | 9.8 kW | 147 kWh | 48.6°C | 49.8°C |
| Vayu, 85 people | 11.4 kW | 171 kWh | 49.2°C | 50.6°C |
| Stress case, 200 people | 20.0 kW | 300 kWh | 52.4°C | 54.9°C |

**These conditions are dangerous.** The figures illustrate the limits of ventilation. They cannot establish operating safety. The [WHO heat guidance](https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health) warns that fans can heat the body above 40°C. Extreme heat requires a railway-approved operating response and access to cooled spaces. The stress case does not establish capacity.

## What each fan contributes

Four filtered intake fans supply the 18 ceiling diffusers and the personal nozzles. Four exhaust fans remove the same stream through seven grilles. Twelve recessed cross-flow fans circulate cabin air locally. Neither these fans nor the personal outlets provide additional outdoor air. The [airflow study](Ventilation.md) explores demand control and filter or fan faults. The heat study assumes maximum available supply to test how much heat that stream could carry out.

## Calculation

The equations in [src/thermal.js](https://github.com/TechDev009/railform/blob/main/src/thermal.js) use outdoor temperature T in °C, absolute pressure 101.325 kPa, relative humidity RH in percent and a constant sensible load. Terms use SI units.

- Vapour pressure in kPa is 0.61094 × exp(17.625 T / (T + 243.04)) × RH / 100.
- Humidity ratio w is 0.62198 × vapour pressure / (101.325 - vapour pressure).
- Outdoor volume flow Q is 0.6 m³/s per working pair. Dry-air mass flow is Q × (101.325 - vapour pressure) / (0.28705 × (T + 273.15)).
- Heat capacity flow in kW/K equals dry-air mass flow times (1.006 + 1.86 w).
- Heat load in kW equals 0.075 × occupants plus 5 kW from shell, sun and equipment, or 10 kW without proposed solar protection. These allowances need measurement, including fan heat.
- Mixed cabin temperature equals T plus heat load divided by heat capacity flow. With no powered flow the result is unknown.
- Total heat added equals load times hours. This measures thermal input, separate from fan electricity consumption.

Humidity changes the outdoor dew point and air properties. No dehumidification is available. The calculation omits passenger moisture, radiant temperature, changing weather, shell heat loss, open doors, wind and local air velocities. It cannot predict perceived comfort, heat strain or the temperature history of an actual trip.

## Validation before service

Instrument one full-size bay and the complete coach. Measure local air speed, supply balance with nozzles open and closed, fan noise, power, temperature, humidity and radiant heat. Repeat with luggage, simulated passenger heat, blocked filters, a failed fan pair and a long station stop. Check emergency ventilation and obtain independent thermal safety review before passenger trials.

# Summer operation | Vayu and Tara

Open **Summer.html**. The default is the 85-seat non-AC day coach under a hypothetical 200-person heat load at 45 °C and 60% relative humidity for 15 hours. Try **Dry 20%**, **Dry bypass** and **Power lost**, then compare 64 passengers for the sleeper. The summer calculation assumes closed windows, full fan speed and continuous power unless a fault is selected. It is independent of the window slider. The **Ventilation** view estimates demand-based fresh air separately.

## Decision for a 45 °C day

Use a **regenerative indirect evaporative cooler** as a dry-climate option. Carry water and run fans and pumps. Eliminate the refrigerant circuit and compressor. Limit solar gain first with a high-reflectance exterior, insulated roof and side panels, thermally broken trim, solar-control glazing and retractable light-coloured shades. Verify the solar performance, flame spread and smoke behaviour of all materials.

The concept cannot promise a cool coach across India. Hot, humid air leaves little evaporative potential. Even the dry example below has a warm interior. The operator would need to limit occupancy, monitor heat and humidity and provide a cooled alternative or suspend operation when limits are exceeded. The 200-person case exceeds both layouts' seat counts. It is a stress test with no implication of permission to carry that many people.

| At 45 °C, 200 people and full power | Estimated supply | Estimated mixed cabin | Approx. make-up water | Time on 480 L |
| --- | ---: | ---: | ---: | ---: |
| 20% RH | 26.7 °C | 34.2 °C | 123 L/h | 3.9 h |
| 40% RH | 34.1 °C | 41.6 °C | 80 L/h | 6.0 h |
| 60% RH | 38.8 °C | 46.2 °C | 48 L/h | 10.1 h |
| Dry bypass at 20% RH | 45.0 °C | 52.4 °C | 0 | Water off |

The humid case consumes less water because evaporation is limited. A longer refill interval can coincide with dangerously hot cabin conditions. Temperature alone is insufficient for a heat-safety assessment.

## What happens on a 15-hour journey?

Each row holds weather, passenger load and full flow constant for the entire journey. Start with 480 L, allow no refills and switch to ventilation alone when empty. Temperatures describe steady operating points. The calculation cannot predict how fast the shell and interior warm up after the change.

| Outdoors | People | Water needed for 15 h | Time with water | Cabin with water | Cabin on ventilation alone if empty |
| --- | ---: | ---: | ---: | ---: | ---: |
| 45 °C, 20% RH | 200 | 1,846 L | 3.9 h | 34.2 °C | 52.4 °C |
| 45 °C, 60% RH | 200 | 716 L | 10.1 h | 46.2 °C | 52.4 °C |
| 45 °C, 60% RH | 64 | 716 L | 10.1 h | 42.4 °C | 48.6 °C |
| 35 °C, 75% RH | 64 | 374 L | 15 h | 35.2 °C | Tank lasts |

At 45 °C and 60% RH the outdoor dew point is 35.4 °C. The assumed core supplies air at 38.8 °C. The 200 occupants and shell add 20 kW, or 7.4 °C at the design airflow. Even an ideal core cooling all the way to the outdoor dew point would give about 42.8 °C at that load. Adding the missing 236 L buys another 4.9 hours at the same poor performance. At 35 °C and 75% RH the tank lasts and cooling is still inadequate.

**Operating decision.** Use the passive envelope, shades and powered outdoor air throughout the service. Enable the evaporative stage only when climate, water and measured performance justify it. Plan occupancy and train allocation against the hottest route segment. Monitor humidity, air temperature, radiant heat and airflow in the occupied bays. Provide a cooled alternative or change the timetable when dangerous conditions are forecast. The [WHO heat guidance](https://www.who.int/news-room/questions-and-answers/item/heatwaves-how-to-stay-cool) warns that fans above 40 °C can increase body heat. A fresh-air target alone cannot establish safe travel.

### Could stored cold cover the trip?

For scale, compare with a separate system treating all 8,640 m³/h of outdoor air to maintain a cabin at 30 °C and at most 60% RH, with no energy recovery. This reference is a calculation target only. Add the cabin sensible load to the air heat capacity rate times the outdoor-to-30 °C difference. For latent duty, multiply the dry-air mass flow by the outdoor minus target humidity ratio and 2,450 kJ/kg, add 55 W per occupant and limit the result to a minimum of zero. The passenger moisture term appears only in this comparison.

At 45 °C, 60% RH and 200 people this yields about 60.5 kW sensible plus 143 kW latent, including about 210 kg/h of water removal. Over 15 hours the thermal duty is 3,052 kWh. Multiplying by 3.6 MJ/kWh and dividing by 334 MJ per tonne of melting ice gives **32.9 tonnes** of ice equivalent per coach. This scale comparison excludes containment, losses and warming of meltwater. It is neither electrical demand nor a minimum supply requirement. Energy recovery and a different fresh-air fraction could reduce the duty. Cooling and dehumidifying air with a chilled coil would still be air conditioning even if the compressor stayed at a depot.

## Equipment and air paths

1. Four roof units replace the original non-AC intake hoods. Outside air passes through dry channels in a plate stack. The traveller's air remains on the dry side of the plates. It goes through a filter and supply fan into a header, then two longitudinal ducts and 18 split outlets.
2. Divert a fraction of the cooled stream back through neighbouring wetted channels. Water evaporates into this working stream. Heat passes across each separating plate. Dedicated working-air fans discharge humid air outside. This exhaust must stay away from supply intakes, windows, other coaches and people on platforms.
3. Seven aisle grilles and four cabin exhaust fans remove air from the passenger compartment. This flow is separate from the working stream. On Tara, middle and upper berths can impede air reaching lower beds. Verify distribution with occupied bunks and curtains, and add partition branches or adjust outlet angles if measurements show dead zones.
4. A dedicated pair of baffled tanks would carry 240 L usable each. The 3D model shows the tank envelopes, mounting straps, roof plate stacks, extractor rotors, separate covers, supply fans and ducts. Detailed pipe routes, drains, bypass dampers, seals, shade hardware, controls and heat-exchanger internals still require design. The illustrative roof envelope reaches roughly 4.38 m above rail. Loading gauge, pantograph and overhead electrical clearances must be resolved before hardware selection.

**Water and power matter.** Water alone adds about 480 kg at departure. At the dry example's duty a ten-hour trip needs roughly 1,230 L per coach. That means at least two refills after a full start without any reserve. Actual refill scheduling needs a reserve, reliable station infrastructure, time for servicing and route-specific consumption. Fit tank-level and leak monitoring. A dry, failed or isolated water circuit should leave a low-resistance ventilation bypass available.

The four dry supply fans together deliver 2.4 m³/s at the assumed duty. The working side processes approximately 1.68 m³/s of outdoor-equivalent air, so the dry inlet section must accept about 4.08 m³/s before the split. Equipment must be sized at installed resistance. For an illustrative 600 Pa dry common path, 300 Pa wet return, 350 Pa cabin extraction and 60% overall efficiency, fan input is about (4.08 × 600 + 1.68 × 300 + 2.4 × 350) / 0.60 = 6.32 kW, plus pumps and controls. These pressure allowances are placeholders. The assumed 5 kW residual cabin load may be optimistic if appreciable fan heat reaches the cabin.

## Calculation basis

The browser runs the equations in **src/thermal.js**. These are concept estimates. They do not use a tested supplier performance map.

- Use 101.325 kPa. Saturation pressure in kPa is 0.61094 exp(17.625 T / (243.04 + T)) with T in °C. Multiply by RH as a fraction for vapour pressure, then invert the relation for dew point.
- Assume dew-point effectiveness of 0.65. Supply temperature equals outside temperature minus 0.65 times the outside-to-dew-point difference. Bypass sets the effectiveness to zero.
- Let w = 0.62198 × vapour pressure / (101.325 - vapour pressure). Dry-air mass flow equals outdoor volumetric flow times dry-air partial pressure divided by 0.28705 × absolute outside temperature in kelvin. Heat capacity rate C is this mass flow times (1.006 + 1.86 w) in kW/K.
- Sensible load is 0.075 kW per person plus 5 kW for a protected shell and residual equipment heat, or 10 kW for the comparison. These are assumed loads, not verified savings. Cabin temperature is supply temperature plus load / C. In the 20% RH example the load is 20 kW and C is about 2.69 kW/K. The cooler removes 49.1 kW from incoming air. That includes the work of bringing very hot outside air down to supply temperature.
- Estimate working-air mass flow as 70% of delivered dry-air mass flow. Use moist-air enthalpy h = 1.006 T + w (2501 + 1.86 T) in kJ/kg dry air. Add cooling duty divided by working mass flow to outdoor enthalpy and solve for the saturated working exhaust at that enthalpy. Make-up water is the working mass flow times the humidity-ratio increase, with a 15% allowance for losses. The estimate neglects liquid water enthalpy, leakage, drift and changes in water treatment requirements.
- With no powered flow the calculation has no finite steady-state prediction. The viewer reports unknown. A single paired outage reduces the assumed delivery to 1.8 m³/s. Test isolation and actual flow in each branch under fault.

The evaporative cabin balance omits shocks from opening doors, solar orientation, carbody thermal storage and conduction changes, passenger moisture generation, radiant temperatures, pressure variation and imperfect mixing. Even at the same air temperature, exposure at an upper berth and beside a sunlit window can differ considerably.

## Before any occupied trial

Use a supplier rig with the intended filter loading, airflow, water quality, vibration and pressure pulses. Measure effectiveness, pressure loss, sound power, drift and water consumption over the route climate range. Check leakage across plates and backflow into the cabin. Validate with a full-scale mock-up using heat and moisture sources at the actual berths and seats. Include fan, pump, filter, power and tank faults. Verify handholds, egress, electrical isolation, fire response, structural strength, axle loads, drainage and roof clearances separately.

A wet circuit needs engineered water management. Provide a dedicated isolated water supply, cleanable channels, accessible strainers, controlled purge, drainage, dry-out, microbial control, drift management and inspection. Assess exposure at stations and beside open windows. The [CDC overview of Legionella](https://www.cdc.gov/legionella/hcp/clinical-overview/index.html) describes risks from aerosolised contaminated water. A dry passenger channel alone cannot resolve the external exhaust risk.

The thermodynamic approach follows [NREL's dew-point cooling study](https://www.nrel.gov/docs/fy13osti/56256-1.pdf) and the [ASHRAE evaporative cooling chapter](https://handbook.ashrae.org/handbooks/A23/IP/A23_Ch53/a23_ch53_ip.aspx). A [counterflow regenerative cooler experiment](https://www.sciencedirect.com/science/article/pii/S0360132316301500) illustrates the effect of air velocity and the working-air split. The design targets here belong to Railform and require separate rail-specific verification.

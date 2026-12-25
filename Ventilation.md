# Vayu and Tara | Fresh air and local circulation

Open **Ventilation.html** for the animated section. Change the passenger count, fan availability, window opening and wind. Select **3D cutaway** to follow the ducts. The cutaway hides the roof skin, fan covers, filter cartridges, ceiling liner and near wall. Select **Walk inside** and **Window seat** to try an individual pane. **Window.html** starts there directly.

For the non-AC sleeper open **Tara.html** and choose **Airflow**. Its eight three-tier bays have 64 berths in total, including upper and lower side berths, and 16 lift windows. Test air distribution at every tier with occupied berths and luggage. At the assumed demand rate, 64 people call for 2,304 m³/h. The [summer study](Cooling.md) instead uses the maximum fan flow to assess heat removal. The day coach figures below refer to Vayu.

## Recessed fans and individual outlets

Both coaches have six cross-flow cartridges on each side of the ceiling. A horizontal rotor draws cabin air through narrow slots and returns it through adjacent angled vanes. This layout takes inspiration from [Mitsubishi Electric’s Linedelier, 1967](https://www.giho.mitsubishielectric.co.jp/giho/pdf/1967/6702.pdf#page=81). The dimensions and quantities are proposed for Railform. Each module sits between the longitudinal ducts. Recirculation has zero credit in the fresh-air budget.

- **Vayu** has 17 rows of five nozzles. Each row has a two-place and a three-place branch beneath the luggage racks. The aim is individual direction and flow control.
- **Tara** has eight bays. Each has six transverse and two side seat outlets beneath the fixed upper bunks, plus six transverse and two side berth outlets on fixed end rails. Both sets stay in place throughout conversion. A proposed selector would prioritise the occupied set and maintain background ventilation through the shared diffusers. Control valves and position sensing remain to be designed.
- **Prototype tests** should cover the full travel of every mechanism, bedding, finger protection, contact with heads, service access and cleaning. The fixed bunk requires a structural check before integrating the recessed branch. The 3D model represents duct envelopes and nozzle positions. The website animates the rotors and visualises adjustment. It does not calculate local pressures, motor duty, jet interactions or measured throw.

## Inspect a jet

Use the [numbered map](index.html#climate) or open [2S seat 43](Walkthrough.html#seat-43), [SL seat 43](Tara.html#sleep-seat-43) or [SL berth 43](Tara.html#sleep-berth-43). In a walkthrough, open **Air controls** or tap a visible active nozzle. The arrows and selector move the camera between outlets. **Find vent** returns the camera to the selected place. **Inspect fan** reveals the rotor by hiding the grilles. Exit inspection to restore them.

Opening and the two aim angles belong to the selected outlet. **Reset vent** restores its initial settings. **Selected only** isolates the jet. **Air trails** toggles the diagram independently of the rotor. A system preference for reduced motion starts the viewer paused. Choose **Play** to animate it. A setting survives walking, camera changes and Tara conversion within the current page. Reloading resets the study.

The illustrative jet direction is the unit vector of the face normal plus two orthogonal slopes. The [outlet schedule](Outlet-schedule.csv) records the outlet centres, face normals, default aim and resulting vectors. The [engineering dossier](Engineering.html#outlets) defines the local axes. Jet length, width and streak speed are visual cues. A nozzle adjustment does not rebalance the separate whole-coach calculation. Open opposite windows allow an illustrative local wind path when crosswind is enabled. Rotors and trails are viewer effects. The GLBs preserve the hardware and Tara conversion clip.

## What a seated passenger would experience

The sill is 795 mm above the floor. The glass lifts up to 400 mm, putting the opening between 795 and 1,195 mm. The walkthrough's seated eye height is 1,204 mm. A side wind can now reach the torso directly through the bottom of the window. The breeze will depend on direction, speed, the screen, adjacent open panes and obstructions. A passenger in the middle seat may feel much less than a passenger at the window.

Each of the 22 lower panes slides on guides inside the fixed upper glazing. The brass grips move with the glass. Use **My window**, a numbered bay or **All windows**. The control moves in 20 mm increments. The exported GLB preserves the selected positions as Y offsets of 0 to +0.40 m on groups named Lift pane 0 through Lift pane 21. The fixed guards stay in place. The section displays the largest shared gap across an opposing pair when the coach has mixed settings. Its slider changes all panes.

### Proposed guard and its limits

The exterior insert represents transparent polycarbonate retained at the sides, sill and upper glazing joint. Each panel has 88 × 26 twelve-sided holes, 10 mm across opposite vertices at 16 mm centres. Geometric open area is 29.3% before edge overlap, roughly 0.165 m² across a fully exposed 1.408 × 0.400 m rectangle. This is area only. A thick perforated guard will resist flow, and dirt, rain or damage can restrict it further.

The [RDSO LHB furnishing manual, sections 6.4.5 to 6.4.7](https://rdso.indianrailways.gov.in/uploads/files/Revised_LHB_Manual_Vol_II_Chapter_VI_Furnishing_Draft.pdf#page=13) describes guided shutters, balancing, catches and emergency windows. Its [inspection instructions](https://rdso.indianrailways.gov.in/uploads/files/Revised_LHB_Manual_Vol_II_Chapter_VI_Furnishing_Draft.pdf#page=14) call for prescribed window bars. This alternative requires separate railway acceptance. It is unsuitable for an in-service modification without that work.

The insert is a surface mesh. Thickness, reinforcement, fasteners, optical quality and impact resistance have yet to be engineered. Check projectile and passenger loads, reach and finger entrapment, retention under pressure pulses, UV exposure, scratches, smoke and fire behaviour. Design and test anti-drop balances, positive catches, pinch protection, water drainage and cleaning access. Reserve dedicated emergency windows whose entire assembly, including guard, can be released through an approved emergency mechanism. This model does not implement emergency egress.

## How outdoor air reaches a crowded coach

1. **Bring air in.** Two weather hoods near each end feed four filtered, variable-speed supply fans. Side louvres, roof throats and filter packs are shown. Rain separation, drainage and service access need prototype testing.
2. **Feed both sides.** End headers connect to two continuous longitudinal supply ducts. Branches supply personal outlets and 18 shared diffusers, nine per side. Standing passengers can shield people beside them. Aisle jets reduce dependence on air crossing a full row of seats.
3. **Remove warm, exhaled air.** Seven central grilles feed a separate exhaust trunk. Four extraction fans discharge near the middle of the roof. The exhaust duct remains separate from the cabin circulators. Nearest inlet and exhaust centres are 4.45 m apart. Wind-tunnel and on-track tests must check for exhaust re-entry.
4. **Adjust to demand.** The proposed controller would use boarding counts corrected against vehicle load, plus CO₂, temperature and humidity measured at both ends and mid-coach. Compare with outdoor CO₂. Monitor actual branch flow, fan speed and filter pressure drop. Raise the flow request if local conditions deteriorate. Log faults and alert the crew if measured supply or extraction falls short. The viewer substitutes manual inputs for these sensors.

The [RDSO suburban EMU/MEMU specification, Annexure XVII](https://rdso.indianrailways.gov.in/uploads/1-ii-%20spec%20for%20EMU-MEMU-163.pdf#page=189) provides a precedent for checking high-density outdoor air demand independently of natural ventilation. Its suburban vehicle, loads and ventilation figures differ from this chair car. The following assumptions belong to the Vayu study.

## Load and failure cases

There are 85 seats. Counts above 85 are ventilation stress tests only. Calculations cannot establish standing capacity, safe access, door throughput, loading limits, structural capacity or evacuation time. A coach intended for large standing loads would need a separate floor plan, handholds, boarding and emergency studies.

Assume 10 L/s of outdoor air per person. Multiply the headcount by 36 to obtain m³/h. Each working pair includes one supply fan and one exhaust fan. Each fan is assumed capable of 2,160 m³/h at installed resistance. Supply and exhaust handle the same stream and must be counted once. Four paired sets give a design ceiling of 8,640 m³/h. Actual delivery requires fan selection and measurement.

| Occupants | Working pairs | Outdoor target, m³/h | Assumed supply, m³/h | L/s per person | Shortfall, m³/h |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 85 | 4 | 3,060 | 3,060 | 10.0 | 0 |
| 150 | 4 | 5,400 | 5,400 | 10.0 | 0 |
| 200 | 4 | 7,200 | 7,200 | 10.0 | 0 |
| 220 | 4 | 7,920 | 7,920 | 10.0 | 0 |
| 240 | 4 | 8,640 | 8,640 | 10.0 | 0 |
| 260 | 4 | 9,360 | 8,640 | 9.2 | 720 |
| 220 | 3 | 7,920 | 6,480 | 8.2 | 1,440 |
| 220 | 0 | 7,920 | 0 | 0 | 7,920 |

At 220 people the supply target is 2.2 m³/s. With an even split, each supply and extraction fan handles 1,980 m³/h. For an illustrative allocation of 2 L/s to each of 85 Vayu nozzles, the 18 shared diffusers would average (2,200 - 170) / 18 = 113 L/s each. Each of the seven extract grilles averages 314 L/s. The viewer does not assume a measured split. The upper estimate for each supply branch is 0.55 m³/s through 0.408 × 0.249 m, about 5.4 m/s before downstream take-offs. This duct velocity does not predict airspeed on a passenger's skin. Outlet balancing and throw measurements are essential.

As a sensitivity check, if each path needs 400 Pa and overall fan efficiency is 60%, the two air paths together would draw about 2 × 2.2 × 400 / 0.60 = 2.93 kW at 220 people. Actual pressures and auxiliary loads are unknown. Size against loaded filters, grilles, dampers, bends, rain separators and exterior pressure changes. Check noise, roof loads, electrical supply, clearance and vibration.

### CO₂ and heat

The screen estimates steady-state CO₂ above outdoors as one million times 0.005 L/s of CO₂ generation per person divided by outdoor L/s per person. It assumes perfect mixing. The example generation rate is informed by [NIST Technical Note 2213, Table 1 discussion](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2213.pdf#page=11). It varies with activity and the people aboard. At 10 L/s per person the result is +500 ppm. With one pair offline at 220 people it rises to about +611 ppm. These figures are illustrative averages. Stagnant zones can be worse. The model reports unknown when powered flow is zero.

For an illustrative 75 W sensible heat per passenger, 220 people add 16.5 kW before sunlight and equipment. If ventilation alone carried that heat out, 2.2 m³/s of air at an assumed 1.2 kg/m³ and 1,005 J/(kg K) would require roughly 6.2 °C rise between intake and exhaust. This simplified balance omits carbody heat transfer, solar load, evaporation and other sources. It does not predict cabin temperature. Hot, humid outdoor air can leave passengers overheated even with ample air exchange. Provide solar control, insulated roof panels, heat monitoring and an approved hot-weather operating plan. Active cooling would be a separate design decision.

## Operation and validation

- **Stopped or still air.** Run the powered system from train auxiliary power. Give no sizing credit to train speed or crosswind.
- **Wind and open windows.** Pressure differences can drive crossflow in either direction. Green arrows show one possible direction. Open windows bypass filtration and can disturb supply and exhaust balance.
- **Rain and dust.** Lower the glass to close the windows. Maintain filtered supply and extraction. Test spray, water collection, filter loading and cleaning intervals.
- **Failed fan.** The study assumes isolation of a matched pair and redistribution through common ducts. Real operation needs backflow prevention, balancing controls and fault detection. Remaining fan ratings alone cannot prove that both ends get enough air. A shortfall requires a crew alert and an approved load or service response.
- **Power loss or smoke.** Natural ventilation is unpredictable. Engineer emergency power, alarms, a fire and smoke strategy and railway-approved contingency procedures. The viewer makes no claim of safe continued operation.
- **Before service.** Evaluate occupied airflow with CFD, then instrument a full-scale mock-up with thermal manikins at the seating and crowding cases. Measure tracer-gas decay, local CO₂, temperature, humidity and airspeed at window, middle, aisle and standing breathing heights along the entire car. Include baggage, blocked vents, dirty filters, single faults, station stops, tunnels and both travel directions. Verify outdoor air delivery independently of window flow. The animations are explanatory diagrams.

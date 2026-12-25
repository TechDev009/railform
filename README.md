# Railform - Indian rail concepts

**[Open the 3D website](https://techdev009.github.io/railform/)** · [Manufacturer brief (PDF)](https://techdev009.github.io/railform/Railform-Design-Brief.pdf) · [Compare interiors](https://techdev009.github.io/railform/Compare.html)

Railform is an independent study of seven Indian broad-gauge rail vehicles. The models explore passenger layouts and mechanisms for a feasibility review. They require engineering validation before manufacture.

[![Vande Aero driving trailer](previews/Aero.webp)](https://techdev009.github.io/railform/)

## Engineering review RF-02

- [Read the technical dossier](https://techdev009.github.io/railform/Engineering.html) or [download the eight-page PDF](Engineering-Review.pdf).
- [Select any of the 213 outlets](https://techdev009.github.io/railform/#climate). Tap a nozzle or choose **Air controls**. Set its opening and both aim angles, then choose **Selected only** to follow that stream. **Inspect fan** exposes the rotating drum. Use **Play** if reduced motion is enabled.
- The [outlet schedule](Outlet-schedule.csv) lists the exact presentation-model datums and initial aim. [Operating cases](Operating-cases.csv) separate demand-controlled flow from full-flow thermal estimates. Blank cells mark unknown values. Use the [verification register](Verification-register.csv) to record evidence and dispositions.
- The animated paths describe design intent. Train approval, structural checks, fan selection and calibrated flow data remain open. Individual settings last for the current page. Standalone GLBs omit live controls and diagram effects.

Build the HTML and CSVs with `npm run build`. Refresh the two PDFs with `node scripts/brief.mjs` and `node scripts/engineering-pdf.mjs`. Run `node test-breeze.mjs` in a Playwright installation with Chromium available to check the controls, rendered motion and mobile layout.

## Explore the models

For offline use, open [index.html](index.html) after extracting the project. Choose any vehicle in the strip to update the 3D model, geometry and export. Drag to orbit, use the zoom buttons or expand the viewer. The cutaway and side buttons also work with static previews if WebGL is unavailable. Open **Full studio** for formation and door finishes. Use [Compare.html](Compare.html) to switch between **Sleep** and **Sit**, open any sleeper, or jump to the two **Chair cars**. The 3D viewers work in a WebGL 2 browser and can be opened individually offline. Extract the ZIP before opening. See [DEPLOY.md](DEPLOY.md) for the GitHub Pages workflow and published asset limits.

- **[Conversion.html](Conversion.html)** opens a dimensioned moving section. Select a berth type and drag the slider. **Open in 3D** carries the chosen position into the walkthrough. See [Conversion.md](Conversion.md) for assumptions, unresolved hardware and tests.
- **[Sleepers.html](Sleepers.html)** starts in the First AC coupé. Try **Cabin** for the four-person room and close the sliding doors. Use the coach selector to move to 2A, 3A or SL.
- **[Studio.html](Studio.html)** opens the interactive train studio at the driving trailer. **[index.html](index.html)** is the project overview. **[Neel.html](Neel.html)** and **[Walkthrough.html](Walkthrough.html)** open the AC and non-AC sitters. **Sleepers** and **Chair cars** switch between the five-car overnight and three-car daytime sets.
- **[Summer.html](Summer.html)** starts with 15 hours at 45 °C, 60% relative humidity and a hypothetical 200-person load. Compare 64 sleepers and 85 seated travellers. The [heat balance](Cooling.md) distinguishes outdoor air exchange from cabin circulation. The headcount slider tests heat and fresh-air loads only.

Drag to orbit, scroll to zoom and right-drag to pan. **Cutaway** removes the near wall and roof. Choose **Camera > Top** in cutaway for a plan. **Export GLB** saves the selected vehicle or formation with its complete shell, active furnishings, door finish and window positions. Track, scenery and studio lights stay in the viewer.

## Overnight service

| Class | Walk inside | Berths | Layout and finishes |
| --- | --- | ---: | --- |
| First AC · 1A | [Kesar](Kesar.html) | 24 | Four two-person coupés with desks and tea settings, alternating with four private four-berth cabins. Sliding partitions, diffused work lights and marine upholstery. |
| AC two-tier · 2A | [Raat](Raat.html) | 48 | Eight bays of four transverse and two side berths. Indigo seating, wide head supports, gathered curtains and individual lamps. |
| AC three-tier · 3A | [Nila](Nila.html) | 64 | Eight bays of six transverse and two side berths. Mineral blue textiles with ice blue details. Three facing pairs of main seats by day. |
| Non-AC Sleeper · SL | [Tara](Tara.html) | 64 | The same three-tier arrangement in jade and sea mist. Sixteen windows lift from the bottom behind clear perforated guards. Twelve recessed fans circulate cabin air. Each seat and each berth has a dedicated vent. |

Use **Sit** and **Sleep** for a full conversion. Drag the slider to examine the hinge sweep and the lock pins at the end of travel. Choose **Side mechanism** in 2A, 3A or Sleeper to see the opposite seat pans close the gap. Reduced-motion settings jump to the end of the stroke and keep manual scrubbing available. The control moves matching bays together for inspection. A physical installation would be operated bay by bay with passengers clear.

**Airflow** on Tara reveals the roof system. **Airflow study** shows a section through the coach. **Summer cooling** runs a separate calculation at full fan speed with the chosen headcount. It assumes closed windows regardless of the 3D sliders.

### Design references and dimensions

Japan's [583 series](https://www.tetsudo.com/column/762/) and the [Amtrak Roomette](https://www.amtrak.com/roomette) informed the use of the same furniture for daytime seating and overnight travel. The design uses a continuous sofa, concealed lighting, light composite panels, satin metal reveals and cool textiles. The separate daytime chair train shares finishes with the overnight service and has fixed seats.

The class layouts draw on [Indian Railways’ LHB manual](https://rdso.indianrailways.gov.in/uploads/files/Revised_LHB_Manual_Vol_II_Chapter_I_Introduction_Draft.pdf#page=5), the [First AC coupé convention](https://scr.indianrailways.gov.in/cris/uploads/files/1332306535259-Pass%20Rules.pdf#page=1) and [Vande Bharat Sleeper trials](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2210145&lang=2&reg=48). Capacity is a design choice. For example, the manual includes 52-place 2A and 72-place 3A layouts. These studies trade a bay for space.

Each car uses eight bays at 2,212.5 mm pitch in the shared 23.54 m body. The 1,860 mm transverse mattresses are 773 mm wide in 1A, 740 mm in 2A and 665 mm in 3A and SL. The upper side mattress is 1,982 × 515 mm. The sliding side bed spans 1,956 × 510 mm including seams. The lower bench surfaces sit 452 mm above the floor in two-tier bays and 399 mm in three-tier bays. Tight headroom, side beds, aisle pinch points, steps, guards and access require full-scale trials against [LHB furnishing and clearance guidance](https://rdso.indianrailways.gov.in/uploads/files/Revised_LHB_Manual_Vol_II_Chapter%20IX.pdf#page=7).

## Opening windows and airflow

Inspect the [recessed ceiling fans](Walkthrough.html#fans), [Vayu seat vents](Walkthrough.html#vents) and [Tara seat and berth vents](Tara.html#sleep-vents). The concept takes inspiration from [Mitsubishi Electric’s Linedelier](https://www.giho.mitsubishielectric.co.jp/giho/pdf/1967/6702.pdf#page=81). The personal outlets share the outdoor air supply. The 12 cross-flow fans circulate air locally in each coach. Run `node test-outlets.mjs` to check the three non-AC GLBs for distinct nozzle positions, fan counts and file validity.

Open **Ventilation.html** to compare 85 to 260 passengers, fan failures, still air and crosswind. Counts above 85 are hypothetical stress tests. Choose **3D cutaway** or open **Airflow.html** for the Vayu ventilation hardware. In the walkthrough choose **Window seat**, then adjust **My window** with the slider. Select **All windows** to operate the whole coach. **Airflow** exposes the supply and exhaust paths. See [Ventilation.md](Ventilation.md) for the operating cases, sizing assumptions, references and limitations.

## Passenger walkthrough

Choose **Walk inside** for the selected coach, then drag or swipe to look around. Use W and S to move, A and D to sidestep, or hold the on-screen arrows. Shift increases walking speed. The camera stays inside the aisle or vestibule. You can pass through all gangways, or jump to a different car with the selector at top left. **Window seat** finds a nearby seat with a clear sightline. Choose **Stand up** to return to the aisle. Press Escape or **Exit walk** to return to the exterior.

Standing and seated eye heights are 1.565 m and 1.204 m above the passenger floor. The countryside is a static AI-generated panorama. Lighting, the open passage between cars and the scenery are part of the walkthrough. The exported GLBs retain the closed gangway ends and full detail.

The standard doors match the pearl body and have coloured surrounds. Switch on **Contrast doors** to compare full-colour doors and export the chosen finish. Body-colour doors are a visual proposal. Visibility and boarding accessibility would require separate testing.

## Models

| File in models/ | Layout | Proposed changes |
| --- | --- | --- |
| Vande-Aero.glb | Driving trailer, 44 passenger seats and 2 crew positions | Swept cab with wraparound glazing, twin wipers, paired lamp clusters and a separate driving desk. |
| Vande-Neel.glb | AC day coach, 16 rows of 2+2 | Wider paired seats, overhead storage, sealed glazing and two roof cooling units. Blue door surrounds and a CC sign mark the coach. |
| Vande-Vayu.glb | Non-AC day coach, 17 rows of 3+2 | Lower panes that lift 400 mm, clear perforated lower guards, 12 recessed cross-flow fans, 85 seat nozzles, four filtered supply fans, four extract fans and separate ducts. Deep jade twill, sage headrests and satin trim. Teal door surrounds and a 2S sign mark the coach. |
| Vande-Kesar.glb, Vande-Raat.glb, Vande-Nila.glb, Vande-Tara.glb | 1A, 2A, 3A and SL respectively | Both the normal and -Day.glb files contain the complete Seat to berth animation. Their initial poses differ. |
| Sleeper-formation.glb | 44 seats and 200 berths across five vehicles | Driving trailer followed by 1A, 2A, 3A and SL with the complete conversion animation. |
| Railform-trio.glb | 193 seats across three vehicles | Driving trailer, AC and non-AC chair cars at 24 m intervals. |

Routes, names and markings are illustrative. The interior study leaves toilet, pantry, mobility access and electrical layouts incomplete. No standing capacity is assumed.

## Geometry and references

The GLB files use metres. The rail head is at Y = 0, the cab faces negative X, and Z runs across the body. The two bogie pivots are 7.45 m on either side of each coach centre. Import the GLB files as glTF 2.0 in Blender or any compatible editor. Each vehicle has named groups for the running gear, shell, furnishings, graphics and roof. Geometry within each group is batched by material.

| Reference measurement | Design basis |
| --- | --- |
| 1,676 mm broad gauge, 3,240 mm nominal shell width, 24,000 mm over couplers and 14,900 mm pivot spacing | Common nominal dimensions in the [Indian Railways LHB manual, section 1.2](https://secr.indianrailways.gov.in/uploads/files/1622203445123-MMLHB.pdf#page=30) and [Vande Bharat V2 draft manual, section 1.2.3](https://rdso.indianrailways.gov.in/uploads/VBE_Trainset%28V2%29_Maintenance_Manual_Volume_II_Chapter1_Introduction_Draft%283%29.pdf#page=14). |
| 23,540 mm body length, 2,560 mm bogie wheelbase and 1,303 mm floor height | LHB nominal values used as the shared construction grid for this design study. |
| 915 mm and 952 mm new wheel diameters | LHB passenger coaches and Vande Bharat-inspired driving trailer respectively. |

The [Vande Bharat formation description](https://rdso.indianrailways.gov.in/uploads/VBE_Trainset%28V2%29_Maintenance_Manual_Volume_II_Chapter1_Introduction_Draft%281%29.pdf#page=10) separates the driving trailers from the motor cars. The model follows that distinction. No powered motor car or pantograph is included. The non-AC adaptation takes its service brief from Indian Railways' [Amrit Bharat description](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154319&lang=2&reg=48).

These are visual concept meshes. The cab loft, window spacing, seat layouts, colour scheme, roof equipment and fittings are proposals. The stated dimensions are reference values, not the overall mesh bounding boxes. Handles, shades, steps and trim extend beyond the shell. Each formation illustrates styling and spacing only. Real vehicles would require engineering of propulsion, brakes, suspension, coupling interfaces, fire protection, access, egress and loading gauge. Airflow, rain ingress, dust, noise, impact resistance and aerodynamic performance have not been tested.

## Sharing the concept

The manufacturer brief can be read independently. To generate an offline review edition after building the website, run `node scripts/review-package.mjs` on a system with zip and unzip. Extract Railform-Review.zip and open index.html. This version shares a local viewer.js file across pages and generates GLBs in the studio. The larger Railform.zip distribution also contains the source and prebuilt GLB meshes.

## Editing and rebuilding

The procedural source is in src/. Edit train.js for the shell, nose.js for the cab, gear.js for running gear, saloon.js and seating.js for day interiors, berths.js and suites.js for sleepers and craft.js for shared finishes. The heat model lives in thermal.js. Use `npm ci` and `npm run build` to regenerate the overview, its embedded Showroom.html viewer, the standalone 3D pages and the dimensioned conversion page. Keep the overview, Showroom.html and previews folder together. After changing the concept, review src/review.html and run `node scripts/brief.mjs` with Playwright Chromium installed to refresh the checked-in PDF. The build does not regenerate the PDF, images, GLB files or DXF. Compare.html is a separate gallery.

With Playwright Chromium installed, run `npm test` for the day train and `node test-sleep.mjs export` for all eight sleeper variants and the formation. Both export and validate glTF. Run `node test-conversion.mjs` for the kinematic checks and `node test-section.mjs` for the interactive diagram. Run `node test-gallery.mjs` to refresh the ten comparison images, then `node test-compare.mjs` for desktop and mobile checks. Additional scripts test-air.mjs, test-study.mjs, test-walk.mjs and test-summer.mjs check the controls, airflow, walkthrough and thermal study. Bundled dependencies and fonts have notices in licenses/.

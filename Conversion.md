# Railform | Convertible sleeper furniture

Open [the moving cross section](Conversion.html) or inspect the [3A bay during conversion](Nila.html#sleep-bay-42) and [sliding side bed](Nila.html#sleep-side-48). The initial angles and positions follow the 3D model. The diagram simplifies thicknesses and leaves out secondary fittings.

[Berth-sections.dxf](Berth-sections.dxf) contains four simplified CAD sections at 1:1 in millimetres. Isolate the SIT, SWING and SLEEP layers to compare the nominal cushion envelopes at 0%, 42% and 100% travel. AXES marks the pivots and roller lines. Each section uses the passenger floor as Y = 0. These are layout envelopes with square corners. The drawing omits detailed attachments and production tolerances. Regenerate with `node export-sections.mjs`.

## What stays aboard

The continuous lower bench and upper bunks remain fixed. Each transverse back carries its own upholstery and rotates on a long horizontal axis. Head slides, side seat carriages and catches have independent movement. Use **Sit** or **Sleep** to operate the display, or slide to an intermediate position. The demonstration synchronises the bays so that the mechanism is visible throughout the train. Its timing does not specify real actuator speed. The visual state of the pins cannot prove that a latch is engaged.

The side and lower cushions are shown bare throughout. Staff would supply removable sleeping liners, sheets and pillows after conversion. The lower plinth represents provision for linen drawers. Pack volume, cleaning, replenishment, access to the drawers with people present and separation from baggage remain open. The model does not automate bed-making.

## Proposed geometry

Dimensions below are nominal millimetres. Heights use the passenger floor as zero.

| Item | First AC | AC two-tier | AC three-tier and Sleeper |
| --- | ---: | ---: | ---: |
| Lower bench length | 1,860 | 1,860 | 1,860 |
| Lower bench width | 773 | 740 | 665 |
| Top of seat | 452 | 452 | 399 |
| Long hinge height | 1,253 | 1,253 | 989 |
| Swing panel depth | 708 | 708 | 572 |
| Day angle from horizontal | 81° | 81° | 81° |
| Upper mattress top | 1,563 | 1,563 | 1,661 |

- **First AC and 2A** - The upholstered back swings upward to park beneath the fixed upper deck. Two receivers represent the parked position. This leaves about 765 mm above the lower cushion to the nearest light strip. The two-person coupé has one sofa and a fixed desk. The four-person cabin and 2A main bay have two facing sofas.
- **3A and SL** - The head pads retract 121 mm towards the partitions. The padded panel swings into line with a narrow fixed strip at the partition to form the middle bed. End pins travel 23 mm as the tray reaches horizontal. The nominal middle sleeping surface is about 1,055 mm above the floor. The upper bunk light leaves about 435 mm over it. This tight space is a priority for physical trials. Reducing the number of berths is an option if the fit fails.
- **Side pair on 2A, 3A and SL** - Two 511 mm pans ride above sliding supports. Each 464 mm back links the pan to a vertical guide. The outer end follows the guide as the inner end advances about 391 mm. The 789 mm seated gap closes to 6 mm. Combined span is 1,956 mm across the outer roller centres. Each upright seat faces the opposite seat. The upper side bunk stays fixed.

## What was checked

The browser, section drawing and exported animation use the same position functions in src/mechanism.js. The two GLB variants have identical moving assemblies. The night and day files differ in their initial transforms. In a glTF viewer or Blender, play **Seat to berth** starting at zero. The 4-second clip samples 61 poses, so an importing application may interpolate slightly differently from the continuous equations.

The regression script checks 1,001 positions in each mirrored direction. It checks side roller alignment, pan tracking, nominal centre gap, runner overlap, runner setback from the cushion edge, selected backrest clearances and timing of pin extension. These are limited geometric checks. They exclude deformations, detailed fastener clearance, occupant envelopes, loads and fatigue. The section drawing is suitable for discussion of the kinematics only.

## Requirements before a physical pilot

1. Establish the usable envelope against the applicable Indian Railways drawings and tolerances. Build one full-size bay including the real wall, open window, tracks, ladder, luggage and bedding. Measure seated knee space, side access, pinch zones and assisted evacuation.
2. Engineer the long hinge, bearings, shaft, counterbalance, damped travel, end receivers, day stops and load paths into the structure. The visual tray and post sizes carry no load rating. Verify that failure of one support cannot release the berth. Check positive locking at each end, status indication and an independent retention system.
3. Detail the side roller channels, anti-lift stops, telescoping bearings, joint covers and a positive centre latch. Verify strength under a concentrated load over the centre joint and under rail vibration. Measure pressure over seams and deflection under the mattress.
4. Evaluate upper and middle fall protection, access treads and head strikes. The guard design is incomplete. Require clear working space during movement, anti-pinch measures, safe recovery from a jam and tests for unintentional release. Verify fabric cleanability, smoke and fire performance, and long-term wear. No occupied demonstration should precede engineering review.

## Precedents

Japan's [JNR 583 series](https://www.tetsudo.com/column/762/) used convertible seating and berth equipment in one car. The [Amtrak Roomette](https://www.amtrak.com/roomette) converts a compact two-person seating space for sleeping. These precedents informed the brief. Railform's linkage, dimensions and seats are independent proposals.

The [MCF draft seat and berth specification, clauses 2.1 to 2.10](https://mcf.indianrailways.gov.in/works/uploads/File/Draft%20specification_MMDTS_19019%20Rev-01.pdf#page=2) discusses replaceable cushions, folding details, suspension fittings, material requirements and assisted lifting. The [RDSO LHB manual, chapter IX](https://rdso.indianrailways.gov.in/uploads/files/Revised_LHB_Manual_Vol_II_Chapter%20IX.pdf#page=13) describes modular berths and passenger amenities. Current applicable requirements and vehicle-specific approved drawings must be established separately.

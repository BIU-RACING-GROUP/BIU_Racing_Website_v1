// Formula SAE Italy, as it applies to an electric (Class 1 EV) car.
// Points follow the FSAE Italy 2026 rules and add up to 1,000.
export const RULES_URL =
  "https://www.formula-ata.it/wp-content/uploads/2026/04/FSAE-Italy-2026-Information_Rules_v1.pdf";

export const facts = [
  { n: "Sept", l: "Every year" },
  { n: "1,000", l: "Points to win" },
  { n: "3-4", l: "Drivers per team" },
  { n: "22 km", l: "Longest race" },
];

export const classes = [
  { name: "EV", text: "Electric", ours: true },
  { name: "CV", text: "Combustion" },
  { name: "DV", text: "Driverless" },
  { name: "Class 3", text: "Design only" },
];

export const parts = [
  {
    key: "inspection",
    n: "8",
    name: "Inspection",
    unit: "checks",
    intro:
      "No car drives a metre until it passes every check. They run in a fixed order, and each one passed earns a sticker on the car.",
    items: [
      { title: "Pre-inspection", text: "Documents, tyres, driver safety gear and tools." },
      { title: "Battery", text: "The high-voltage battery is opened. Cells, fuses, insulation and safety electronics are checked." },
      { title: "Electrical", text: "Shutdown buttons, insulation, the live-system light and the loop that cuts power in a fault." },
      { title: "Mechanical", text: "Frame, roll hoops, front impact protection, steering, suspension, harness and bodywork." },
      { title: "Driver exit", text: "Each driver must get out in full gear within seconds." },
      { title: "Tilt test", text: "The car is tilted with the tallest driver inside. It must not tip over." },
      { title: "Rain test", text: "Water is sprayed on the car while high voltage is on. The insulation must hold." },
      { title: "Brake test", text: "The car speeds up and brakes hard. All four wheels must lock." },
    ],
  },
  {
    key: "static",
    n: "325",
    name: "Static events",
    unit: "points",
    intro: "Judged in a room, without driving. Teams explain their business, their costs and their engineering.",
    items: [
      { points: 150, title: "Engineering Design", text: "Engineers explain every decision to expert judges, backed by calculations, simulations and tests." },
      { points: 100, title: "Cost & Manufacturing", text: "A detailed report of what each part costs and how it is made, checked against the real car." },
      { points: 75, title: "Business Plan", text: "A 90-second video, then a 10-minute pitch and 5 minutes of questions. The judges act as investors." },
    ],
  },
  {
    key: "dynamic",
    n: "675",
    name: "Dynamic events",
    unit: "points",
    intro: "Driven on the circuit. Most points depend on how close a team gets to the best time, with penalties for hitting cones.",
    items: [
      { points: 325, title: "Endurance", text: "About 22 km in one go, with a driver change halfway and no repairs. Many cars don't finish." },
      { points: 100, title: "Autocross", text: "One fast lap of a tight cone course, about 1 km. It sets the starting order for Endurance." },
      { points: 100, title: "Efficiency", text: "The energy used during Endurance, weighed against lap time." },
      { points: 75, title: "Acceleration", text: "A 75 m straight from a standing start." },
      { points: 75, title: "Skidpad", text: "A timed figure of eight that tests grip in corners." },
    ],
  },
];

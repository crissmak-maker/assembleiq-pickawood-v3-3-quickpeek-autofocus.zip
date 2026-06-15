export type Stage = "Prep" | "Pre-assembly" | "Structure" | "Safety" | "Fronts" | "Drawers" | "Interior" | "Finish"

export const STAGES: Stage[] = ["Prep", "Pre-assembly", "Structure", "Safety", "Fronts", "Drawers", "Interior", "Finish"]

export const product = {
  name: "Pickawood Wardrobe",
  model: "P11-1122",
  estimatedTime: "90–120 min",
  difficulty: "Hard" as const,
  steps: 24,
  sourceManual: "Pickawood assembly instructions for wardrobes",
  blurb:
    "A real wardrobe assembly manual transformed into an interactive flow with checkpoints, common mistakes and page-level traceability back to the original PDF.",
}

export type Tool = {
  id: string
  name: string
  detail: string
}

export const tools: Tool[] = [
  { id: "hammer", name: "Rubber mallet", detail: "Recommended for pressing dowels, connector housings and base feet" },
  { id: "level", name: "Spirit level", detail: "Used to level the wardrobe before installing fronts" },
  { id: "screwdriver", name: "Screwdriver", detail: "For eccentric housings, hinge plates and screws" },
  { id: "drill", name: "Cordless screwdriver", detail: "Optional, use the correct bit and low torque" },
  { id: "space", name: "Clear floor space", detail: "Unpack and sort panels by shape and size before starting" },
  { id: "helper", name: "A helper", detail: "Recommended when lifting large wardrobe panels" },
]

export type Part = {
  id: string
  name: string
  qty: number
  bag?: string
}

export const parts: Part[] = [
  { id: "side-panel", name: "Side / vertical panel", qty: 2 },
  { id: "top-shelf", name: "Top shelf / top panel", qty: 1 },
  { id: "bottom-shelf", name: "Bottom shelf / base panel", qty: 1 },
  { id: "back-panel", name: "Back panel", qty: 1 },
  { id: "shelf", name: "Shelf", qty: 3 },
  { id: "door-front", name: "Door / front", qty: 2 },
  { id: "drawer-front", name: "Drawer front", qty: 1 },
  { id: "drawer-side", name: "Drawer side panel", qty: 2 },
  { id: "drawer-base", name: "Drawer base", qty: 1 },
  { id: "V01", name: "V01 Structure connector dowel", qty: 12, bag: "Small parts" },
  { id: "V02", name: "V02 Structure connector housing", qty: 12, bag: "Small parts" },
  { id: "V03", name: "V03 Shelf connector housing", qty: 8, bag: "Small parts" },
  { id: "V04", name: "V04 Shelf connector dowel", qty: 8, bag: "Small parts" },
  { id: "V05", name: "V05 Wooden dowel", qty: 12, bag: "Small parts" },
  { id: "V06", name: "V06 Surface connector dowel", qty: 4, bag: "Small parts" },
  { id: "V07", name: "V07 Shelf support", qty: 8, bag: "Small parts" },
  { id: "V08", name: "V08 Door latch / stop buffer", qty: 4, bag: "Small parts" },
  { id: "V11", name: "V11 Anti-tip bracket", qty: 2, bag: "Safety pack" },
  { id: "V12", name: "V12 Wall screws and dowels", qty: 2, bag: "Safety pack" },
  { id: "V13", name: "V13 Hinge", qty: 4, bag: "Fronts" },
  { id: "V14", name: "V14 Hinge mounting plate", qty: 4, bag: "Fronts" },
  { id: "V15", name: "V15 Wood screw Ø4×16 mm", qty: 20, bag: "Screws" },
  { id: "V16", name: "V16 Wood screw Ø4×25 mm", qty: 12, bag: "Screws" },
  { id: "V18", name: "V18 M4 threaded screw", qty: 4, bag: "Fronts" },
  { id: "V20", name: "V20 Drawer runner coupling", qty: 2, bag: "Drawers" },
  { id: "V21", name: "V21 Drawer runner rail", qty: 2, bag: "Drawers" },
  { id: "V31", name: "V31 Base height adjuster", qty: 4, bag: "Base" },
  { id: "V32", name: "V32 Base cover clip", qty: 4, bag: "Base" },
  { id: "V45", name: "V45 Clothes rail", qty: 1, bag: "Interior" },
  { id: "V46", name: "V46 Garment lift", qty: 1, bag: "Interior" },
  { id: "V47", name: "V47 Belt & tie rack", qty: 1, bag: "Interior" },
  { id: "V48", name: "V48 Trouser rack", qty: 1, bag: "Interior" },
  { id: "V49", name: "V49 Wireless LED lighting", qty: 1, bag: "Lighting" },
]

export const partsById: Record<string, Part> = parts.reduce(
  (acc, p) => {
    acc[p.id] = p
    return acc
  },
  {} as Record<string, Part>,
)

export type StepPart = { id: string; qty: number }

export type Step = {
  id: number
  stage: Stage
  title: string
  image: string
  instruction: string
  sourcePage?: number
  /** Short, plain-language note about getting the orientation right. */
  orientation?: string
  /** A "do not do this" visual with a one-line caption. */
  commonMistake?: { image: string; caption: string; severity?: "low" | "medium" | "critical" }
  parts: StepPart[]
  validation: {
    question: string
    troubleshooting: string[]
  }
}

const manualPage = (page: number) => `/manual-pages/page-${String(page).padStart(2, "0")}.png`

export const steps: Step[] = [
  {
    id: 1,
    stage: "Prep",
    title: "Unpack and sort parts",
    sourcePage: 3,
    image: manualPage(3),
    instruction: "Carefully unpack all boxes. Sort individual furniture parts by shape and size before starting.",
    parts: [],
    validation: {
      question: "Are all panels, shelves, fronts and accessories separated by shape and size?",
      troubleshooting: [
        "Do not start assembly with mixed piles of panels and hardware.",
        "Keep small parts grouped by code, for example V01, V02 and V05.",
        "Leave enough floor space to rotate large panels safely.",
      ],
    },
    commonMistake: {
      image: manualPage(3),
      caption: "Starting assembly before sorting parts makes wrong-panel errors much more likely.",
      severity: "medium",
    },
  },
  {
    id: 2,
    stage: "Prep",
    title: "Check required tools",
    sourcePage: 3,
    image: manualPage(3),
    instruction: "Prepare a rubber mallet, spirit level and screwdriver. A cordless screwdriver with the correct bit is optional.",
    parts: [],
    validation: {
      question: "Do you have the rubber mallet, spirit level and screwdriver ready?",
      troubleshooting: [
        "Use a rubber mallet, not a metal hammer, when pressing parts into panels.",
        "Keep the spirit level nearby; leveling happens before doors and fronts.",
        "If using a drill, use low torque to avoid damaging panels or screws.",
      ],
    },
  },
  {
    id: 3,
    stage: "Pre-assembly",
    title: "Install V01 into side panels",
    sourcePage: 8,
    image: manualPage(8),
    instruction: "Screw the V01 structure connector dowels into the side panels.",
    parts: [
      { id: "side-panel", qty: 2 },
      { id: "V01", qty: 1 },
    ],
    validation: {
      question: "Are the V01 connector dowels fully screwed into the side panels?",
      troubleshooting: [
        "V01 goes into the vertical side panels, not into the shelves.",
        "A loose or angled V01 will stop the eccentric housing from gripping later.",
        "Check that every V01 is seated straight before continuing.",
      ],
    },
    commonMistake: {
      image: manualPage(8),
      caption: "Do not leave V01 partly inserted; the structure connection will feel loose later.",
      severity: "critical",
    },
  },
  {
    id: 4,
    stage: "Pre-assembly",
    title: "Insert V02 and V05 into top and bottom shelves",
    sourcePage: 8,
    image: manualPage(8),
    instruction: "Press V02 structure connector housings and V05 wooden dowels into the top and bottom shelves.",
    parts: [
      { id: "top-shelf", qty: 1 },
      { id: "bottom-shelf", qty: 1 },
      { id: "V02", qty: 1 },
      { id: "V05", qty: 1 },
    ],
    validation: {
      question: "Are V02 and V05 installed in the correct holes and sitting flush?",
      troubleshooting: [
        "V02 and V05 are different parts and should not be swapped.",
        "Use a rubber mallet if a housing or dowel needs gentle pressure.",
        "If a part does not sit flush, remove and re-seat it before assembly.",
      ],
    },
    commonMistake: {
      image: manualPage(8),
      caption: "Mixing up connector housings and wooden dowels causes panels not to lock correctly.",
      severity: "critical",
    },
  },
  {
    id: 5,
    stage: "Pre-assembly",
    title: "Insert V03 into shelves",
    sourcePage: 9,
    image: manualPage(9),
    instruction: "Press V03 shelf connector housings into the shelves. Use a rubber mallet if needed.",
    parts: [
      { id: "shelf", qty: 1 },
      { id: "V03", qty: 1 },
    ],
    validation: {
      question: "Are the V03 shelf connector housings pressed fully into the shelf holes?",
      troubleshooting: [
        "Use a rubber mallet and press straight down, not at an angle.",
        "Check all shelf housings before placing shelves into the cabinet.",
        "If the shelf does not slide down later, V03 may not be seated correctly.",
      ],
    },
  },
  {
    id: 6,
    stage: "Pre-assembly",
    title: "Install V31 base feet",
    sourcePage: 9,
    image: manualPage(9),
    instruction: "Press the adapter plates and V31 base feet into the inverted base.",
    orientation: "The rounding on the adapter plates must face outwards.",
    parts: [
      { id: "bottom-shelf", qty: 1 },
      { id: "V31", qty: 4 },
    ],
    validation: {
      question: "Are all V31 base feet installed with the rounded adapter plates facing outward?",
      troubleshooting: [
        "Turn the base upside down before installing the feet.",
        "If the rounded side faces inward, remove and rotate the adapter plate.",
        "Do not level the wardrobe yet; final leveling happens after the structure is built.",
      ],
    },
    commonMistake: {
      image: manualPage(9),
      caption: "Adapter plates facing the wrong way make later leveling and base cover fitting harder.",
      severity: "medium",
    },
  },
  {
    id: 7,
    stage: "Pre-assembly",
    title: "Install skirting clips",
    sourcePage: 9,
    image: manualPage(9),
    instruction: "Slide the rail in the base groove and push it out to install the V32 skirting clips.",
    parts: [
      { id: "bottom-shelf", qty: 1 },
      { id: "V32", qty: 1 },
    ],
    validation: {
      question: "Are the skirting clips installed in the base rail groove?",
      troubleshooting: [
        "Find the groove on the base before trying to insert clips.",
        "Slide the rail rather than forcing the clips from above.",
        "If clips fall out, re-check that they are sitting inside the groove.",
      ],
    },
  },
  {
    id: 8,
    stage: "Structure",
    title: "Build from left to right",
    sourcePage: 8,
    image: manualPage(8),
    instruction: "For easier assembly, construct the wardrobe from left to right. Start with the left outer side and connect it to the base.",
    orientation: "Assemble the furniture column by column, from left to right.",
    parts: [
      { id: "side-panel", qty: 1 },
      { id: "bottom-shelf", qty: 1 },
    ],
    validation: {
      question: "Are you starting from the left outer side and base?",
      troubleshooting: [
        "Do not start in the middle column unless the product-specific manual says so.",
        "Keep the next panels within reach before tightening everything.",
        "Follow the left-to-right sequence to keep the back panel grooves accessible.",
      ],
    },
  },
  {
    id: 9,
    stage: "Structure",
    title: "Connect bottom panel to left panel",
    sourcePage: 10,
    image: manualPage(10),
    instruction: "Slide the bottom panel with base feet to the left panel and tighten the V02 structure connector housings.",
    parts: [
      { id: "side-panel", qty: 1 },
      { id: "bottom-shelf", qty: 1 },
      { id: "V01", qty: 1 },
      { id: "V02", qty: 1 },
      { id: "V05", qty: 1 },
    ],
    validation: {
      question: "Is the bottom panel firmly locked to the left side panel?",
      troubleshooting: [
        "If there is a gap, tighten the V02 housings again with a screwdriver.",
        "Make sure the V01 dowels are entering the correct connector housings.",
        "Do not overtighten one housing before the others on split panels; tighten gradually and alternately.",
      ],
    },
    commonMistake: {
      image: manualPage(10),
      caption: "The panels may look connected even when the eccentric housings are not tightened.",
      severity: "critical",
    },
  },
  {
    id: 10,
    stage: "Structure",
    title: "Place the back panel in the grooves",
    sourcePage: 10,
    image: manualPage(10),
    instruction: "Place the back panel into the grooves of the left panel and bottom panel.",
    parts: [
      { id: "back-panel", qty: 1 },
      { id: "side-panel", qty: 1 },
      { id: "bottom-shelf", qty: 1 },
    ],
    validation: {
      question: "Is the back panel seated inside the grooves of both the left panel and bottom panel?",
      troubleshooting: [
        "Do not close the structure before the back panel is inside the grooves.",
        "If the back panel bows, loosen the joint slightly and re-seat it.",
        "Check the lower groove first, then the vertical groove.",
      ],
    },
    commonMistake: {
      image: manualPage(10),
      caption: "Installing the right side before inserting the back panel forces you to take the structure apart.",
      severity: "critical",
    },
  },
  {
    id: 11,
    stage: "Structure",
    title: "Install the top shelf",
    sourcePage: 10,
    image: manualPage(10),
    instruction: "Slide the top shelf into place and tighten the V02 structure connector housings.",
    parts: [
      { id: "top-shelf", qty: 1 },
      { id: "V01", qty: 1 },
      { id: "V02", qty: 1 },
      { id: "V05", qty: 1 },
    ],
    validation: {
      question: "Is the top shelf aligned and locked with the connector housings?",
      troubleshooting: [
        "Do not tighten before the shelf is fully seated.",
        "Make sure the back panel remains inside the groove while placing the top.",
        "If holes do not align, re-check the left-to-right assembly order.",
      ],
    },
  },
  {
    id: 12,
    stage: "Structure",
    title: "Close with the right panel",
    sourcePage: 10,
    image: manualPage(10),
    instruction: "Complete the sequence: left panel and bottom, back panel, top panel, then right panel.",
    parts: [
      { id: "side-panel", qty: 1 },
      { id: "back-panel", qty: 1 },
    ],
    validation: {
      question: "Was the right panel installed only after the back panel and top panel were in place?",
      troubleshooting: [
        "If the back panel is not in the groove, loosen the structure before forcing it.",
        "Check that the right panel captures the back panel correctly.",
        "Avoid forcing panels together; misalignment usually means the sequence is wrong.",
      ],
    },
    commonMistake: {
      image: manualPage(10),
      caption: "Wrong sequence: closing the cabinet before the back panel is in its grooves.",
      severity: "critical",
    },
  },
  {
    id: 13,
    stage: "Structure",
    title: "Install fixed shelves",
    sourcePage: 11,
    image: manualPage(11),
    instruction: "Screw V04 shelf connector dowels into the stringers, slide the shelf down from above, then fix V03 housings.",
    parts: [
      { id: "shelf", qty: 1 },
      { id: "V03", qty: 1 },
      { id: "V04", qty: 1 },
    ],
    validation: {
      question: "Is at least one shelf fixed per column for stability?",
      troubleshooting: [
        "The manual notes that one shelf must be fixed per column for sufficient stability.",
        "If the shelf does not slide down, check the V04 dowel position.",
        "Lock the V03 housings after the shelf is fully seated.",
      ],
    },
    commonMistake: {
      image: manualPage(11),
      caption: "Leaving every shelf loose can reduce wardrobe stability.",
      severity: "critical",
    },
  },
  {
    id: 14,
    stage: "Structure",
    title: "Install adjustable shelves on mounting strips",
    sourcePage: 11,
    image: manualPage(11),
    instruction: "Insert V07 shelf supports into the mounting strip holes and slide the shelf on from above.",
    parts: [
      { id: "shelf", qty: 1 },
      { id: "V07", qty: 4 },
    ],
    validation: {
      question: "Are all V07 shelf supports at the same height before the shelf is placed?",
      troubleshooting: [
        "Count holes on both side strips to keep supports level.",
        "If the shelf rocks, one support may be one hole higher or lower.",
        "Slide the shelf from above instead of pushing it sideways.",
      ],
    },
  },
  {
    id: 15,
    stage: "Safety",
    title: "Level the wardrobe",
    sourcePage: 11,
    image: manualPage(11),
    instruction: "Use a spirit level and turn the V31 plinth feet in or out until the wardrobe is level.",
    parts: [
      { id: "V31", qty: 4 },
    ],
    validation: {
      question: "Is the wardrobe level horizontally and vertically?",
      troubleshooting: [
        "Place the spirit level on the top and inside vertical panels.",
        "Turn V31 feet gradually; small changes can move the whole structure.",
        "Do not install doors before leveling the cabinet body.",
      ],
    },
    commonMistake: {
      image: manualPage(11),
      caption: "Installing doors before leveling creates uneven gaps that are hard to correct.",
      severity: "critical",
    },
  },
  {
    id: 16,
    stage: "Safety",
    title: "Attach base cover",
    sourcePage: 11,
    image: manualPage(11),
    instruction: "After leveling, slide the base panel with V32 clips onto the V31 base feet.",
    parts: [
      { id: "V31", qty: 4 },
      { id: "V32", qty: 1 },
    ],
    validation: {
      question: "Is the base cover clipped securely onto the base feet?",
      troubleshooting: [
        "If it does not clip on, confirm the wardrobe is already leveled.",
        "Check that the clips are correctly mounted in the base panel.",
        "Do not force the cover if a foot is too far out; adjust the foot first.",
      ],
    },
  },
  {
    id: 17,
    stage: "Safety",
    title: "Fix wardrobe to the wall",
    sourcePage: 12,
    image: manualPage(12),
    instruction: "Once the furniture is stabilized and leveled, attach it to the wall with V11 anti-tip brackets, V15 furniture screws and V12 wall screws/dowels.",
    parts: [
      { id: "V11", qty: 2 },
      { id: "V12", qty: 2 },
      { id: "V15", qty: 2 },
    ],
    validation: {
      question: "Is the wardrobe fixed to the wall using the anti-tip brackets?",
      troubleshooting: [
        "Use wall fixings suitable for your wall type.",
        "The wardrobe must be level before the brackets are fixed.",
        "Do not skip this step; it is a safety-critical operation.",
      ],
    },
    commonMistake: {
      image: manualPage(12),
      caption: "Skipping the anti-tip bracket leaves a tall wardrobe unsafe.",
      severity: "critical",
    },
  },
  {
    id: 18,
    stage: "Fronts",
    title: "Install hinges into doors",
    sourcePage: 13,
    image: manualPage(13),
    instruction: "Insert V13 hinges into the doors or flaps and screw them in place with V15 screws.",
    parts: [
      { id: "door-front", qty: 2 },
      { id: "V13", qty: 4 },
      { id: "V15", qty: 8 },
    ],
    validation: {
      question: "Are all hinges seated flat and screwed firmly into the fronts?",
      troubleshooting: [
        "Make sure you use the correct hinge type for the mounting position.",
        "A crooked hinge will create uneven door gaps later.",
        "Do not overtighten screws into the door panel.",
      ],
    },
    commonMistake: {
      image: manualPage(13),
      caption: "Using the wrong hinge position can make the door open or align incorrectly.",
      severity: "critical",
    },
  },
  {
    id: 19,
    stage: "Fronts",
    title: "Install V14 mounting plates",
    sourcePage: 13,
    image: manualPage(13),
    instruction: "Insert the V14 mounting plates with the arrow pointing forward and fasten them with screws.",
    orientation: "The arrow on each mounting plate points forwards.",
    parts: [
      { id: "V14", qty: 4 },
    ],
    validation: {
      question: "Do the arrows on the V14 mounting plates point forward?",
      troubleshooting: [
        "If a plate is backwards, remove and reinstall it before clipping the door.",
        "Match the mounting plate position to the corresponding front.",
        "Check all plates before hanging heavy doors.",
      ],
    },
    commonMistake: {
      image: manualPage(13),
      caption: "Mounting plates installed backwards prevent the hinge from engaging correctly.",
      severity: "critical",
    },
  },
  {
    id: 20,
    stage: "Fronts",
    title: "Clip hinges onto mounting plates",
    sourcePage: 13,
    image: manualPage(13),
    instruction: "Place the hinge on the front edge of the mounting plate, then press firmly at the rear until the hinge engages.",
    parts: [
      { id: "door-front", qty: 2 },
      { id: "V13", qty: 4 },
      { id: "V14", qty: 4 },
    ],
    validation: {
      question: "Did every hinge click into the mounting plate?",
      troubleshooting: [
        "If a door feels attached but loose, the rear of the hinge may not have clicked.",
        "Start with the top hinge, then clip the lower hinge.",
        "Support the door while clipping to avoid twisting the hinge.",
      ],
    },
  },
  {
    id: 21,
    stage: "Fronts",
    title: "Adjust door alignment",
    sourcePage: 15,
    image: manualPage(15),
    instruction: "Adjust the doors using the adjustment options on V13 hinges and V14 mounting plates. Start with one reference front and align the others to it.",
    parts: [
      { id: "door-front", qty: 2 },
      { id: "V13", qty: 4 },
      { id: "V14", qty: 4 },
    ],
    validation: {
      question: "Are the door gaps even and do the doors close correctly?",
      troubleshooting: [
        "Start by aligning one front to a stringer, then adjust the other fronts to it.",
        "Use the hinge screws for side, depth and height adjustment.",
        "If gaps are still uneven, re-check that the wardrobe body is level.",
      ],
    },
    commonMistake: {
      image: manualPage(15),
      caption: "Randomly adjusting every hinge makes alignment harder; start with one reference front.",
      severity: "medium",
    },
  },
  {
    id: 22,
    stage: "Drawers",
    title: "Assemble drawer box",
    sourcePage: 16,
    image: manualPage(16),
    instruction: "Install V01 and V05 in the drawer sides, press V02 housings into the front and rear panels, then connect the panels and turn V02 housings 180° to lock.",
    orientation: "The open side and arrows on V02 housings point outwards.",
    parts: [
      { id: "drawer-side", qty: 2 },
      { id: "drawer-front", qty: 1 },
      { id: "V01", qty: 4 },
      { id: "V02", qty: 4 },
      { id: "V05", qty: 4 },
    ],
    validation: {
      question: "Is the drawer box square and are V02 housings turned 180° to lock?",
      troubleshooting: [
        "Check that V02 arrows point outward before joining panels.",
        "If the box opens at the corners, a housing has not been turned fully.",
        "Do not slide in the base until the drawer box is square.",
      ],
    },
    commonMistake: {
      image: manualPage(16),
      caption: "Eccentric housings inserted in the wrong direction will not lock the drawer panels.",
      severity: "critical",
    },
  },
  {
    id: 23,
    stage: "Drawers",
    title: "Install drawer base and runners",
    sourcePage: 17,
    image: manualPage(17),
    instruction: "Slide in the drawer base, align it with the front edge, fix it with V16 screws, then install V20 couplings and V21 runner rails.",
    orientation: "V20 couplings are labelled R and L and must align with the front edge.",
    parts: [
      { id: "drawer-base", qty: 1 },
      { id: "V16", qty: 4 },
      { id: "V20", qty: 2 },
      { id: "V21", qty: 2 },
    ],
    validation: {
      question: "Is the drawer base aligned with the front edge and are R/L couplings on the correct sides?",
      troubleshooting: [
        "Look for the additional holes that identify the front edge.",
        "If the drawer does not slide smoothly, check that R and L are not swapped.",
        "Use the adjustment fittings to align the front panel after inserting the drawer.",
      ],
    },
    commonMistake: {
      image: manualPage(17),
      caption: "Swapping the R and L couplings prevents the drawer from running correctly.",
      severity: "critical",
    },
  },
  {
    id: 24,
    stage: "Interior",
    title: "Install interior accessories",
    sourcePage: 18,
    image: manualPage(18),
    instruction: "Install clothes rail brackets in the provided holes, hang the clothes rail, and mount optional accessories such as garment lift, LED strip, belt rack or trouser rack as required.",
    parts: [
      { id: "V45", qty: 1 },
      { id: "V46", qty: 1 },
      { id: "V49", qty: 1 },
    ],
    validation: {
      question: "Are the rail and selected interior accessories seated and fixed securely?",
      troubleshooting: [
        "For the garment lift, fold out the arms before inserting the rod.",
        "For LED strips, measure position before removing the adhesive protector.",
        "For pull-out accessories, confirm that doors and hinges will not block movement.",
      ],
    },
  },
]

export const stageStepCount: Record<Stage, number> = STAGES.reduce(
  (acc, stage) => {
    acc[stage] = steps.filter((s) => s.stage === stage).length
    return acc
  },
  {} as Record<Stage, number>,
)

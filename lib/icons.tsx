import {
  Wrench,
  Hammer,
  Ruler,
  Users,
  Maximize,
  KeyRound,
  RectangleVertical,
  RectangleHorizontal,
  Square,
  DoorClosed,
  Layers,
  MoveHorizontal,
  CircleDot,
  Pin,
  Bolt,
  Disc3,
  Drill,
  type LucideIcon,
} from "lucide-react"

// Each tool id maps to a recognizable icon so non-technical users
// can spot the right tool at a glance.
export const toolIcons: Record<string, LucideIcon> = {
  screwdriver: Wrench,
  allen: KeyRound,
  hammer: Hammer,
  level: Ruler,
  space: Maximize,
  helper: Users,
  drill: Drill,
}

// Each part id maps to an icon that visually hints at its shape/role.
export const partIcons: Record<string, LucideIcon> = {
  "panel-side": RectangleVertical,
  "panel-top": RectangleHorizontal,
  "panel-bottom": RectangleHorizontal,
  "panel-back": Square,
  door: DoorClosed,
  shelf: Layers,
  rail: MoveHorizontal,
  hinge: CircleDot,
  cam: Disc3,
  dowel: Pin,
  "screw-back": Bolt,
  foot: CircleDot,
  "side-panel": RectangleVertical,
  "top-shelf": RectangleHorizontal,
  "bottom-shelf": RectangleHorizontal,
  "back-panel": Square,
  "door-front": DoorClosed,
  "drawer-front": RectangleHorizontal,
  "drawer-side": RectangleVertical,
  "drawer-base": Square,
  V01: Bolt,
  V02: Disc3,
  V03: Disc3,
  V04: Bolt,
  V05: Pin,
  V06: Bolt,
  V07: Pin,
  V08: CircleDot,
  V11: RectangleHorizontal,
  V12: Bolt,
  V13: CircleDot,
  V14: RectangleHorizontal,
  V15: Bolt,
  V16: Bolt,
  V18: Bolt,
  V20: RectangleHorizontal,
  V21: RectangleHorizontal,
  V31: CircleDot,
  V32: Pin,
  V45: MoveHorizontal,
  V46: MoveHorizontal,
  V47: Layers,
  V48: Layers,
  V49: RectangleHorizontal,
}

export function getPartIcon(id: string): LucideIcon {
  return partIcons[id] ?? Bolt
}

export function getToolIcon(id: string): LucideIcon {
  return toolIcons[id] ?? Wrench
}

export const partImages: Record<string, string> = {
  V01: "/parts/V01.png",
  V02: "/parts/V02.png",
  V03: "/parts/V03.png",
  V04: "/parts/V04.png",
  V05: "/parts/V05.png",
  V06: "/parts/V06.png",
  V07: "/parts/V07.png",
  V08: "/parts/V08.png",
  V10: "/parts/V10.png",
  V11: "/parts/V11.png",
  V12: "/parts/V12.png",
  V13: "/parts/V13.png",
  V14: "/parts/V14.png",
  V15: "/parts/V15.png",
  V16: "/parts/V16.png",
  V18: "/parts/V18.png",
  V20: "/parts/V20.png",
  V21: "/parts/V21.png",
  V22: "/parts/V22.png",
  V23: "/parts/V23.png",
  V24: "/parts/V24.png",
  V31: "/parts/V31.png",
  V32: "/parts/V32.png",
  V45: "/parts/V45.png",
  V46: "/parts/V46.png",
  V47: "/parts/V47.png",
  V48: "/parts/V48.png",
  V49: "/parts/V49.png",
}

export function getPartImage(id: string): string | undefined {
  return partImages[id]
}

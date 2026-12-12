import type { LucideIcon } from "lucide-react";
import { Factory, Flame, Mountain, Sun, Tornado, Waves, Zap } from "lucide-react";

export type Hazard = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  warningSigns: string[];
  before: string[];
  during: string[];
  after: string[];
};

export const hazards: Hazard[] = [
  {
    id: "floods",
    name: "Floods",
    icon: Waves,
    summary: "Rising water from heavy rain, overflowing rivers, or blocked drainage.",
    warningSigns: ["Continuous heavy rain for hours", "Rapidly rising river or drain levels", "Official flood watch for your area"],
    before: ["Move documents and valuables to a higher shelf", "Know the route to higher ground", "Keep your emergency kit ready"],
    during: ["Move to higher ground immediately if told to", "Never walk or drive through moving water", "Switch off electricity at the main if water enters"],
    after: ["Wait for official clearance before returning", "Avoid floodwater: it may be contaminated or electrified", "Boil or purify drinking water"],
  },
  {
    id: "earthquakes",
    name: "Earthquakes",
    icon: Zap,
    summary: "Sudden ground shaking that can damage buildings and trigger landslides.",
    warningSigns: ["Earthquakes give no reliable warning", "Small tremors may precede larger ones", "Know if you live in a seismic zone"],
    before: ["Fix heavy furniture and shelves to walls", "Identify safe spots under sturdy tables", "Practise Drop, Cover, Hold On with your family"],
    during: ["Drop, Cover, and Hold On", "Stay away from windows and outer walls", "If outdoors, move to an open area away from buildings"],
    after: ["Expect aftershocks", "Check for gas leaks and do not use flames", "Leave damaged buildings and do not re-enter"],
  },
  {
    id: "cyclones",
    name: "Cyclones",
    icon: Tornado,
    summary: "Powerful storms with very strong winds, heavy rain, and coastal storm surge.",
    warningSigns: ["Cyclone alerts from the meteorological department", "Sudden drop in air pressure", "Rough seas and strengthening winds"],
    before: ["Secure loose objects outside your home", "Board or tape windows where advised", "Know your nearest cyclone shelter"],
    during: ["Stay indoors, away from windows", "Do not go out during the calm eye of the storm", "Follow evacuation orders without delay"],
    after: ["Stay clear of fallen power lines", "Watch for weakened trees and structures", "Use official channels for updates"],
  },
  {
    id: "landslides",
    name: "Landslides",
    icon: Mountain,
    summary: "Rock, soil, and debris moving down slopes, often after intense rain.",
    warningSigns: ["New cracks in ground, walls, or roads", "Tilting trees or poles", "Sudden muddy water in streams"],
    before: ["Learn whether your area is landslide-prone", "Keep drainage channels clear", "Plan an evacuation route away from slopes"],
    during: ["Move away from the path of the slide quickly", "Go to higher, stable ground", "Listen for rumbling sounds that may signal more movement"],
    after: ["Stay away from the slide area", "Report broken utility lines", "Watch for flooding that can follow"],
  },
  {
    id: "wildfires",
    name: "Wildfires",
    icon: Flame,
    summary: "Uncontrolled fires in forests or grasslands that can spread fast with wind.",
    warningSigns: ["Smoke or a glow on the horizon", "Hot, dry, windy conditions", "Official fire danger warnings"],
    before: ["Clear dry leaves and brush around your home", "Keep a bag ready to leave quickly", "Know two ways out of your area"],
    during: ["Leave early if told to evacuate", "Cover your nose and mouth with a damp cloth", "Close windows and doors to slow embers"],
    after: ["Return only when authorities say it is safe", "Watch for hot spots and smouldering debris", "Wear a mask while cleaning ash"],
  },
  {
    id: "heatwaves",
    name: "Heatwaves",
    icon: Sun,
    summary: "Extended periods of extreme heat that can cause heat exhaustion and heatstroke.",
    warningSigns: ["Heat alerts from local authorities", "Night temperatures that stay high", "Dizziness, headache, or confusion in people around you"],
    before: ["Identify cool places nearby such as public buildings", "Stock drinking water and oral rehydration salts", "Check on older neighbours"],
    during: ["Drink water regularly, even if not thirsty", "Avoid outdoor work between noon and 4 pm", "Wear light, loose, light-coloured clothing"],
    after: ["Continue to rest and hydrate", "Seek medical help for anyone confused or not sweating", "Note what helped for next time"],
  },
  {
    id: "industrial",
    name: "Industrial emergencies",
    icon: Factory,
    summary: "Chemical leaks, fires, or explosions at factories, storage sites, or during transport.",
    warningSigns: ["Unusual smell, smoke, or cloud", "Sirens from nearby industrial sites", "Official shelter-in-place instructions"],
    before: ["Know if you live near hazardous sites", "Learn the local siren signals", "Keep tape and plastic sheeting at home"],
    during: ["Shelter indoors and seal doors and windows if told to", "Turn off fans and air conditioners", "Move upwind and away if told to evacuate"],
    after: ["Wait for the official all-clear", "Wash exposed skin and change clothes", "Seek medical advice for any symptoms"],
  },
];

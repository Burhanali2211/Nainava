export interface ServiceItem {
  id: string;
  category: 'software' | 'hardware' | 'fabrication';
  title: string;
  tagline: string;
  description: string;
  realWorldExamples: string[];
  deliverables: string[];
  turnaroundTime: string;
  badge: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Development Boards' | 'Sensors & Modules' | '3D Printed Parts' | 'Project Kits';
  price: number;
  inStock: boolean;
  tag: string;
  description: string;
  specifications: string[];
}

export interface UseCaseItem {
  title: string;
  audience: string;
  problem: string;
  solution: string;
  benefit: string;
  tag: string;
}

export const COMPANY_PHONE = "+91 7006XXXXXX";
export const WHATSAPP_NUMBER = "917006000000"; // Replace with user's verified number
export const WORKSHOP_LOCATION = "Srinagar, Kashmir, India";

export const SERVICES: ServiceItem[] = [
  {
    id: "web-apps",
    category: "software",
    title: "Custom Websites & Business Apps",
    tagline: "Software built for your exact business needs",
    description: "We build fast, simple websites and billing systems for local stores, hotels, schools, and startups. Easy to manage from your phone with zero technical confusion.",
    realWorldExamples: [
      "Online store for Kashmiri handicraft, saffron, or dry fruit businesses",
      "Billing, inventory, and order tracking software for retail shops",
      "School and college student management portals"
    ],
    deliverables: ["Mobile-friendly website", "Simple admin dashboard", "WhatsApp order integration", "Full ownership"],
    turnaroundTime: "5 - 12 days",
    badge: "Digital Systems"
  },
  {
    id: "embedded-iot",
    category: "hardware",
    title: "Arduino, ESP32 & Raspberry Pi Devices",
    tagline: "Smart hardware connected to your phone",
    description: "We build working electronic controllers and smart monitoring devices. Whether you need temperature monitoring for cold storage, water tank controllers, or smart alerts on WhatsApp.",
    realWorldExamples: [
      "Cold-weather temperature and humidity monitoring for greenhouses and storage",
      "Automatic pump and water tank controllers with mobile alerts",
      "Working prototypes for college engineering projects and research labs"
    ],
    deliverables: ["Tested circuit board", "Pre-programmed microcontroller", "Mobile dashboard / WhatsApp bot", "Wiring diagram"],
    turnaroundTime: "3 - 7 days",
    badge: "Electronics & IoT"
  },
  {
    id: "3d-laser-printing",
    category: "fabrication",
    title: "3D Printing & Precision Laser Cutting",
    tagline: "Turn your idea or drawing into a real plastic or acrylic part",
    description: "Need a custom enclosure for your electronics, a broken machine gear replaced, or laser-engraved acrylic signage? We produce physical prototypes and custom parts locally.",
    realWorldExamples: [
      "Custom protective casings for electronics and circuit boards",
      "Laser-cut acrylic display stands, badges, and branded wooden boxes",
      "Engineering project models and drone / robotics frame parts"
    ],
    deliverables: ["High-strength 3D printed part", "Smooth laser-cut acrylic / wood", "Dimensional inspection (±0.15mm)"],
    turnaroundTime: "24 - 48 hours",
    badge: "Rapid Fabrication"
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "esp32-wroom",
    name: "ESP32-WROOM-32D Development Board",
    category: "Development Boards",
    price: 450,
    inStock: true,
    tag: "Most Popular",
    description: "Dual-core Wi-Fi & Bluetooth microcontroller. Ideal for smart home devices, IoT sensors, and student projects.",
    specifications: ["Wi-Fi 802.11 b/g/n + BLE 4.2", "Dual Core 240MHz", "Type-C / Micro-USB", "Tested & flashed"]
  },
  {
    id: "arduino-uno-kit",
    name: "Arduino Uno R3 Beginner Project Kit",
    category: "Project Kits",
    price: 1250,
    inStock: true,
    tag: "For Students",
    description: "Complete starter pack with Arduino board, breadboard, jumper wires, LEDs, ultrasonic sensor, and buzzer.",
    specifications: ["ATmega328P Board", "40+ Components included", "Beginner tutorial guide", "Ready to plug in"]
  },
  {
    id: "dht22-sensor-pack",
    name: "DHT22 High-Precision Temp & Humidity Sensor",
    category: "Sensors & Modules",
    price: 280,
    inStock: true,
    tag: "Essential",
    description: "Reliable climate sensor for greenhouses, server racks, and cold-weather weather stations.",
    specifications: ["-40°C to 80°C range", "0-100% Humidity", "±0.5°C accuracy", "Digital output"]
  },
  {
    id: "custom-enclosure-case",
    name: "Custom 3D Printed Electronics Enclosure",
    category: "3D Printed Parts",
    price: 350,
    inStock: true,
    tag: "Custom Made",
    description: "Durable snap-fit or screw-fit housing for your circuit boards with custom cutouts for ports and screens.",
    specifications: ["PLA+ or PETG material", "Custom dimensions", "Ventilation slots", "Choice of black, grey, or orange"]
  },
  {
    id: "laser-acrylic-display",
    name: "Laser Cut Clear Acrylic Faceplate / Base",
    category: "3D Printed Parts",
    price: 490,
    inStock: true,
    tag: "Precision Cut",
    description: "Crystal-clear 3mm/5mm acrylic cut precisely to your CAD or hand-drawn measurements.",
    specifications: ["High optical clarity", "Polished flame edges", "Pre-drilled mounting holes", "Custom engraving available"]
  },
  {
    id: "raspberry-pi-kit",
    name: "Raspberry Pi Automation Starter Bundle",
    category: "Development Boards",
    price: 5400,
    inStock: true,
    tag: "Heavy Duty",
    description: "Powerful mini-computer kit for camera automation, local servers, and industrial data loggers.",
    specifications: ["Quad-core ARM CPU", "Dual Micro-HDMI 4K", "Pre-configured MicroSD", "Power supply included"]
  }
];

export const USE_CASES: UseCaseItem[] = [
  {
    title: "Final Year Engineering & Polytechnic Projects",
    audience: "Students at NIT Srinagar, KU, IUST & Colleges",
    problem: "Components are hard to find locally, 3D enclosures take weeks to ship from outside, and wiring guides are confusing.",
    solution: "We provide tested components, design and 3D print your project chassis locally, and test your circuits so your demonstration works on viva day.",
    benefit: "Same-week delivery in Kashmir and direct technical help when something doesn't turn on.",
    tag: "Academic"
  },
  {
    title: "Store Inventory & WhatsApp Order Systems",
    audience: "Local Retailers, Wholesalers & Handicraft Sellers",
    problem: "Standard software is too complicated, filled with English jargon, and requires costly monthly fees.",
    solution: "A custom web portal built directly around how your shop works. Customers view products and place orders straight to your WhatsApp.",
    benefit: "No complicated training needed. You can manage everything from your smartphone.",
    tag: "Local Business"
  },
  {
    title: "Cold-Weather & Agricultural Monitoring",
    audience: "Apple Orchardists, Polyhouse Growers & Storage Managers",
    problem: "Freezing temperatures and humidity swings damage crops and storage, but visiting the location constantly is difficult.",
    solution: "A battery-backed ESP32 sensor box that reads temperature and humidity 24/7 and sends an instant WhatsApp alert if values drop.",
    benefit: "Avoid losses before frost damage happens.",
    tag: "Agriculture"
  },
  {
    title: "Custom Machine Replacement Parts & Enclosures",
    audience: "Workshops, Technicians & Innovators",
    problem: "When an imported machine bracket or plastic gear breaks, getting an official replacement takes months.",
    solution: "Bring us the broken part. We model it in CAD and 3D print a high-density, functional replacement in 24 hours.",
    benefit: "Zero machine downtime without waiting for overseas shipping.",
    tag: "Industry & Repair"
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discuss Your Idea",
    description: "Send us a message on WhatsApp or call our workshop. Tell us what you want to build in plain words. No technical terms required."
  },
  {
    step: "02",
    title: "Prototype & Test",
    description: "We make the first working piece: whether that is a 3D printed sample, a breadboard circuit, or a preview link of your website."
  },
  {
    step: "03",
    title: "Delivery & Hands-On Support",
    description: "We deliver the finished hardware or deploy the software. We explain how everything works and stay available if you need changes."
  }
];

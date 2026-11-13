export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${normalizedBase}${cleanPath}`;
}

export type DomainId =
  | 'robotics'
  | 'uav'
  | 'underwater'
  | 'embedded'
  | 'vision'
  | 'simulation';

export interface EngineeringDomain {
  id: DomainId;
  index: string;
  title: string;
  subtitle: string;
  focusAreas: string[];
  linkedProjectId: string;
}

export interface ProjectCadAsset {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectStatusBreakdown {
  completed: string[];
  ongoing: string[];
  proposed: string[];
}

export interface EngineeringProject {
  id: string;
  index: string;
  domainId: DomainId;
  domainLabel: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  overview: string;
  objective: string;
  architectureSummary: string;
  diagramType: 'vikrant' | 'lora' | 'uav' | 'fc';
  hardwareStack: string[];
  softwareStack: string[];
  contributions: string[];
  statusBreakdown: ProjectStatusBreakdown;
  mediaGallery: ProjectCadAsset[];
  integrityNote?: string;
}

export interface TechCategory {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

/**
 * Editable portfolio profile & contact configuration.
 * Update email or social links here without modifying component markup.
 */
export const PROFILE_CONFIG = {
  name: 'Nisarg Patel',
  brandMark: 'NISARG PATEL',
  roleLabel: 'Robotics, Embedded & Autonomous Systems Enthusiast',
  githubUrl: 'https://github.com/Nate-32',
  githubHandle: '@Nate-32',
  // Set your real email address below when ready (e.g., 'you@domain.com').
  // Leave empty to display the configurable placeholder state.
  email: '',
  linkedinUrl: '',
  locationLabel: 'Configurable Location',
};

export const ABOUT_DATA = {
  headline: 'Building integrated hardware-software systems from first principles.',
  paragraphs: [
    'My engineering work centers on robotics, embedded systems, and autonomous vehicles—bridging mechanical assemblies, custom electronics, real-time telemetry, and software perception.',
    'Rather than treating hardware, firmware, and simulation as isolated layers, I focus on practical system integration: prototyping mechanical hulls and mounts, wiring flight controllers and companion computers, testing wireless communication links, and validating concepts in simulation.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Practical Prototyping',
      detail: 'Iterative CAD modeling, mechanical packaging, and hardware bench integration across underwater and aerial platforms.',
    },
    {
      index: '02',
      title: 'Embedded & Telemetry',
      detail: 'Microcontroller interfacing, sensor buses, and custom MAVLink bridges over long-range RF modules.',
    },
    {
      index: '03',
      title: 'Autonomy & Simulation',
      detail: 'Exploring ROS 2 node architectures, OpenCV perception pipelines, and Gazebo simulation workflows.',
    },
  ],
};

export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    id: 'robotics',
    index: '01',
    title: 'Robotics & Autonomous Systems',
    subtitle: 'System-level vehicle architecture',
    focusAreas: ['Control loops', 'Actuation & thrust', 'Companion compute'],
    linkedProjectId: 'vikrant',
  },
  {
    id: 'uav',
    index: '02',
    title: 'UAV Development',
    subtitle: 'Flight control & airframe integration',
    focusAreas: ['ArduPilot & Pixhawk', 'MAVLink telemetry', 'Mission workflows'],
    linkedProjectId: 'uav-sim',
  },
  {
    id: 'underwater',
    index: '03',
    title: 'Underwater Robotics',
    subtitle: 'ROV hull & thruster packaging',
    focusAreas: ['Acrylic hull CAD', 'Endcaps & O-rings', 'Tethered architecture'],
    linkedProjectId: 'vikrant',
  },
  {
    id: 'embedded',
    index: '04',
    title: 'Embedded Systems & Firmware',
    subtitle: 'MCU hardware & RF bridges',
    focusAreas: ['STM32H743 & ESP32', 'SPI / I2C / UART', 'SX1278 LoRa'],
    linkedProjectId: 'mavlink-lora',
  },
  {
    id: 'vision',
    index: '05',
    title: 'Computer Vision & AI',
    subtitle: 'Onboard visual perception',
    focusAreas: ['Python & OpenCV', 'Object detection', 'Raspberry Pi 5'],
    linkedProjectId: 'vikrant',
  },
  {
    id: 'simulation',
    index: '06',
    title: 'Simulation & ROS 2',
    subtitle: 'Digital twin & node graphs',
    focusAreas: ['ROS 2 middleware', 'Gazebo physics', 'SITL workflows'],
    linkedProjectId: 'uav-sim',
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'vikrant',
    index: '01',
    domainId: 'underwater',
    domainLabel: 'Underwater Robotics',
    title: 'VIKRANT — Underwater ROV',
    subtitle: 'Modular Remotely Operated Vehicle Concept & CAD Architecture',
    statusLabel: 'Active Concept & Prototyping',
    overview:
      'VIKRANT is an underwater remotely operated vehicle (ROV) platform concept combining a sealed acrylic pressure hull, multi-thruster mounting frame, Pixhawk 2.4.8 flight controller, and a Raspberry Pi 5 companion computer.',
    objective:
      'Design a modular underwater robotic platform that integrates mechanical waterproofing concepts, onboard camera-based object detection, magnetometer sensing, and a MAVLink + ROS 2 software architecture.',
    architectureSummary:
      'A Raspberry Pi 5 companion computer handles camera-based object detection and ROS 2 exploration while communicating with a Pixhawk 2.4.8 flight controller over MAVLink for actuator control and magnetometer-assisted heading sensing.',
    diagramType: 'vikrant',
    hardwareStack: [
      'Raspberry Pi 5',
      'Pixhawk 2.4.8',
      'Acrylic Pressure Hull',
      'Endcaps & O-Rings',
      'Thruster Mounting Frame',
      'Onboard Camera & Magnetometer',
    ],
    softwareStack: [
      'ROS 2 Architecture',
      'MAVLink Protocol',
      'Python',
      'OpenCV Object Detection',
      'CAD Mechanical Modeling',
    ],
    contributions: [
      'Designed the mechanical CAD assembly featuring an acrylic pressure hull, sealing endcaps, O-ring grooves, and thruster mounting geometry.',
      'Defined the dual-compute avionics architecture pairing Pixhawk 2.4.8 low-level control with Raspberry Pi 5 companion processing.',
      'Explored MAVLink bridging and ROS 2 topic structures alongside camera-based object detection and magnetometer sensing concepts.',
    ],
    statusBreakdown: {
      completed: [
        'Mechanical CAD assembly and orthographic layout for the acrylic hull, endcaps, O-ring seats, and thruster mounts.',
        'Core avionics selection (Pixhawk 2.4.8 + Raspberry Pi 5) and system block definition.',
      ],
      ongoing: [
        'MAVLink and ROS 2 communication architecture exploration between companion computer and flight controller.',
        'Camera-based object detection pipeline prototyping and magnetometer integration testing.',
      ],
      proposed: [
        'Physical hull fabrication, bench pressure/seal validation, and pool/waterproof trials (not yet performed).',
        'Closed-loop autonomous underwater behaviors after tethered teleoperation validation.',
      ],
    },
    mediaGallery: [
      {
        id: 'assembled',
        label: 'Assembled CAD',
        src: assetUrl('images/rov-cad-assembled@2x.png'),
        alt: 'VIKRANT Underwater ROV assembled CAD render showing outer frame, thrusters, and pressure enclosure',
        caption: 'Assembled VIKRANT ROV CAD render showing thruster layout and central pressure housing.',
      },
      {
        id: 'exploded',
        label: 'Exploded CAD',
        src: assetUrl('images/rov-cad-exploded@2x.png'),
        alt: 'VIKRANT Underwater ROV exploded CAD view from repository assets',
        caption: 'Exploded CAD asset from repository highlighting modular assembly breakdown.',
      },
      {
        id: 'hull',
        label: 'Hull Concept',
        src: assetUrl('assets/hero/rov-isolated.jpg'),
        alt: 'VIKRANT ROV acrylic pressure hull, endcap seal ring, front camera, and mounted thrusters',
        caption: 'Acrylic pressure hull visualization illustrating endcap flange, front optics, and thruster mounts.',
      },
      {
        id: 'blueprints',
        label: 'Orthographic Views',
        src: assetUrl('images/vikrant-cad-blueprints.png'),
        alt: 'VIKRANT ROV orthographic CAD blueprint projections',
        caption: 'Orthographic CAD blueprint views used for mechanical alignment and packaging.',
      },
    ],
    integrityNote:
      'No unverified depth rating, waterproof test completion, or autonomous field accuracy is claimed.',
  },
  {
    id: 'mavlink-lora',
    index: '02',
    domainId: 'embedded',
    domainLabel: 'Embedded & RF Telemetry',
    title: 'MAVLink over LoRa',
    subtitle: 'ESP32 + SX1278 Half-Duplex Telemetry Bridge',
    statusLabel: 'Architecture & Firmware Development',
    overview:
      'A custom wireless telemetry bridge designed to relay MAVLink packets between a Pixhawk flight controller and a Ground Control Station (GCS) over long-range LoRa modulation using ESP32 microcontrollers and SX1278 transceivers.',
    objective:
      'Enable lightweight telemetry and command relaying across a half-duplex LoRa RF link where standard Wi-Fi or high-bandwidth radios are impractical.',
    architectureSummary:
      'An onboard ESP32 reads UART MAVLink frames from Pixhawk and drives an SX1278 LoRa module over SPI. A matching ground-side ESP32 + SX1278 node receives the half-duplex RF packets and forwards them to the Ground Control Station.',
    diagramType: 'lora',
    hardwareStack: [
      'ESP32 Microcontroller',
      'SX1278 LoRa Modules',
      'Pixhawk Flight Controller (UART)',
      'Ground Control Station Host',
    ],
    softwareStack: [
      'C/C++',
      'ESP32 HAL / Arduino / ESP-IDF',
      'MAVLink Packet Framing',
      'Half-Duplex Radio Scheduling',
    ],
    contributions: [
      'Designed the two-node half-duplex telemetry bridge topology separating vehicle-side and ground-side link handling.',
      'Implemented UART-to-SPI MAVLink packet buffering and transmission flow over SX1278 LoRa transceivers.',
      'Structured link integration between Pixhawk telemetry ports and desktop Ground Control Station software.',
    ],
    statusBreakdown: {
      completed: [
        'End-to-end hardware interface mapping (Pixhawk UART -> ESP32 -> SPI -> SX1278).',
        'Half-duplex communication flow definition for vehicle and ground nodes.',
      ],
      ongoing: [
        'Packet timing refinement, half-duplex turnaround tuning, and GCS heartbeat stability testing.',
      ],
      proposed: [
        'Extended field range characterization and adaptive packet prioritization under link congestion.',
      ],
    },
    mediaGallery: [],
  },
  {
    id: 'uav-sim',
    index: '03',
    domainId: 'simulation',
    domainLabel: 'UAV & Simulation',
    title: 'UAV Development & Simulation',
    subtitle: 'ArduPilot, Pixhawk, MAVLink & ROS 2 / Gazebo Workflows',
    statusLabel: 'Ongoing Ecosystem Exploration',
    overview:
      'An ongoing engineering effort exploring multirotor UAV integration, flight controller configuration, MAVLink telemetry routing, and software-in-the-loop simulation using ArduPilot, ROS 2, and Gazebo.',
    objective:
      'Establish repeatable workflows for testing flight-control communication, vehicle parameters, and autonomy software safely in Gazebo before physical hardware integration.',
    architectureSummary:
      'ArduPilot / Pixhawk flight logic exchanges MAVLink telemetry and setpoint messages with ROS 2 nodes while Gazebo simulates rigid-body flight dynamics and virtual sensor feedback.',
    diagramType: 'uav',
    hardwareStack: [
      'Pixhawk Flight Controller Ecosystem',
      'Multirotor Airframe & Propulsion Study',
      'Companion Compute Link',
    ],
    softwareStack: [
      'ArduPilot',
      'MAVLink',
      'ROS 2',
      'Gazebo Simulation',
      'Linux & Git',
    ],
    contributions: [
      'Explored ArduPilot and Pixhawk parameter configuration, arming checks, and MAVLink telemetry inspection.',
      'Set up ROS 2 and Gazebo simulation pipelines to study vehicle response and offboard message routing.',
      'Documented integration patterns bridging simulated flight stacks with companion-computer architectures.',
    ],
    statusBreakdown: {
      completed: [
        'ArduPilot / Pixhawk communication and MAVLink telemetry workflow exploration.',
        'Initial ROS 2 and Gazebo simulation environment setup.',
      ],
      ongoing: [
        'Bridging simulated Gazebo sensor streams with ROS 2 control and monitoring nodes.',
      ],
      proposed: [
        'Hardware-in-the-loop verification and staged outdoor flight testing following simulation validation.',
      ],
    },
    mediaGallery: [],
    integrityNote:
      'Presented strictly as simulation and integration exploration without unverified flight endurance or autonomy claims.',
  },
  {
    id: 'custom-fc',
    index: '04',
    domainId: 'embedded',
    domainLabel: 'Avionics Exploration',
    title: 'Custom Flight Controller Exploration',
    subtitle: 'STM32H743 + ESP32-C6 Multi-Sensor Avionics Architecture',
    statusLabel: 'Design & Architecture Exploration',
    overview:
      'An architectural and hardware design exploration for a custom flight controller built around an STM32H743 microcontroller paired with an ESP32-C6 for companion wireless connectivity and a dedicated inertial/barometric/magnetic sensor suite.',
    objective:
      'Study high-speed MCU pin allocation, sensor bus isolation, and wireless companion co-processing required for a modern custom autopilot board.',
    architectureSummary:
      'The STM32H743 core interfaces with an ICM-42688 IMU, BMP388 barometer, and IST8310 magnetometer over high-speed SPI/I2C buses, while an ESP32-C6 handles companion wireless connectivity over a dedicated serial link.',
    diagramType: 'fc',
    hardwareStack: [
      'STM32H743 MCU',
      'ESP32-C6 Companion Connectivity',
      'ICM-42688 IMU',
      'BMP388 Barometer',
      'IST8310 Magnetometer',
    ],
    softwareStack: [
      'STM32 HAL',
      'C/C++ Firmware Architecture',
      'SPI / I2C Sensor Drivers',
      'MAVLink / Telemetry Framing',
    ],
    contributions: [
      'Defined the core avionics block architecture and selected complementary IMU, barometer, and magnetometer sensors.',
      'Mapped peripheral bus assignments across STM32H743 SPI, I2C, and UART interfaces alongside ESP32-C6 companion connectivity.',
      'Evaluated power distribution and mechanical form-factor constraints for compact multi-rotor and ROV integration.',
    ],
    statusBreakdown: {
      completed: [
        'Component selection (STM32H743, ESP32-C6, ICM-42688, BMP388, IST8310) and bus architecture definition.',
      ],
      ongoing: [
        'Schematic capture, pin-mux verification, and firmware driver planning.',
      ],
      proposed: [
        'PCB layout completion, prototype fabrication, and bench bring-up testing (no fabricated board claimed yet).',
      ],
    },
    mediaGallery: [],
    integrityNote:
      'Accurately documented as an ongoing hardware/architecture exploration rather than a fabricated production board.',
  },
];

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'embedded',
    category: 'Embedded',
    summary: 'Microcontroller firmware, peripheral buses, and low-level hardware interfacing.',
    items: ['STM32 (STM32H743)', 'ESP32 / ESP32-C6', 'C / C++', 'HAL'],
  },
  {
    id: 'robotics',
    category: 'Robotics',
    summary: 'Autopilot stacks, telemetry protocols, and distributed robot software.',
    items: ['ROS 2', 'MAVLink', 'ArduPilot'],
  },
  {
    id: 'simulation',
    category: 'Simulation',
    summary: 'Virtual vehicle testing and physics-based environment integration.',
    items: ['Gazebo'],
  },
  {
    id: 'vision',
    category: 'Computer Vision',
    summary: 'Camera stream processing and object detection pipelines.',
    items: ['Python', 'OpenCV'],
  },
  {
    id: 'hardware',
    category: 'Hardware',
    summary: 'Companion compute, flight controllers, RF transceivers, and inertial sensors.',
    items: [
      'Raspberry Pi 5',
      'Pixhawk 2.4.8',
      'ICM-42688 / BMP388 / IST8310',
      'SX1278 LoRa',
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    summary: 'Development environments, version control, and mechanical design.',
    items: ['Git', 'Linux', 'CAD Modeling & Blueprints'],
  },
];

// ============================================================
// PROJECTS DATA — Edit here to add/update projects
// Images: place in /client/public/images/ and update paths below
// ============================================================

export const projects = [
  // ---- WEB PROJECTS ----
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "web",
    description: "Full-stack MERN e-commerce app with cart, auth, payment integration and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Bootstrap"],
    image: "/images/ecommerce.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 2,
    title: "Restaurant Website",
    category: "web",
    description: "Responsive restaurant website with online menu, reservation system and contact form.",
    tech: ["React", "CSS3", "Bootstrap", "Express"],
    image: "/images/restaurant.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 3,
    title: "Portfolio Template",
    category: "web",
    description: "Modern portfolio template with dark theme, animations and fully responsive design.",
    tech: ["React", "Framer Motion", "Bootstrap"],
    image: "/images/portfolio-tpl.jpg",
    liveUrl: "https://rk-kh2.netlify.app",
    githubUrl: "https://github.com",
    featured: true,
    forSale: true,
    price: "PKR 8,000",
    priceNote: "Custom modifications available",
  },
  // ---- UI/UX PROJECTS ----
  {
    id: 4,
    title: "Mobile Banking App UI",
    category: "uiux",
    description: "Complete UI/UX design for a mobile banking application with 20+ screens designed in Figma.",
    tech: ["Figma", "UI/UX", "Prototyping"],
    image: "/images/banking-ui.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 5,
    title: "Food Delivery App Design",
    category: "uiux",
    description: "Modern food delivery app UI with smooth user flow, onboarding and checkout screens.",
    tech: ["Figma", "Adobe XD", "UI/UX"],
    image: "/images/food-ui.jpg",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
  // ---- ELECTRONICS PROJECTS ----
  {
    id: 6,
    title: "Smart Home Automation",
    category: "electronics",
    description: "IoT-based smart home system using Arduino and ESP8266. Control lights, fans via mobile app over WiFi.",
    tech: ["Arduino", "ESP8266", "IoT", "C++"],
    image: "/images/smart-home.jpg",
    featured: true,
    forSale: true,
    price: "PKR 4,500",
    priceNote: "Price varies based on number of rooms and specifications",
  },
  {
    id: 7,
    title: "Line Follower Robot",
    category: "electronics",
    description: "Autonomous line follower robot with IR sensors and PID control for precision movement on tracks.",
    tech: ["Arduino", "IR Sensors", "Motor Driver", "C++"],
    image: "/images/line-follower.jpg",
    featured: false,
    forSale: true,
    price: "PKR 3,200",
    priceNote: "Price varies on custom specifications",
  },
  {
    id: 8,
    title: "Digital Voting Machine",
    category: "electronics",
    description: "Secure digital voting machine with LCD display, keypad input, and EEPROM data storage.",
    tech: ["Arduino", "LCD", "EEPROM", "C++"],
    image: "/images/voting-machine.jpg",
    featured: true,
    forSale: true,
    price: "PKR 5,800",
    priceNote: "Custom configurations available on request",
  },
  {
    id: 9,
    title: "Temperature Monitor",
    category: "electronics",
    description: "Real-time temperature and humidity monitoring with DHT22 sensor and OLED display output.",
    tech: ["Arduino", "DHT22", "OLED", "C++"],
    image: "/images/temp-monitor.jpg",
    featured: false,
    forSale: true,
    price: "PKR 2,500",
    priceNote: "Price varies on requirements",
  },
];

// ---- OTHER / HOBBY PROJECTS — Images ----
export const otherProjectImages = [
  {
    id: "o1",
    title: "Wireless Power Transfer",
    description: "Experimental wireless charging coil using resonant coupling. Charges small devices up to 5cm distance without any physical connection.",
    image: "/images/wireless-power.jpg",
    forSale: true,
    price: "PKR 1,800",
    priceNote: "Price varies based on power specifications and distance range",
  },
  {
    id: "o2",
    title: "DIY Oscilloscope",
    description: "Budget DIY oscilloscope using Arduino and Nokia 5110 LCD. Measures signals up to 10kHz. Great for electronics learning.",
    image: "/images/oscilloscope.jpg",
    forSale: true,
    price: "PKR 3,500",
    priceNote: "Price varies on required frequency range and features",
  },
  {
    id: "o3",
    title: "Gesture Controlled Car",
    description: "RC car controlled by hand gestures using MPU6050 accelerometer and nRF24L01 wireless radio module. Tilt to drive!",
    image: "/images/gesture-car.jpg",
    forSale: true,
    price: "PKR 4,200",
    priceNote: "Custom features and range available on request",
  },
  {
    id: "o4",
    title: "LED Matrix Display",
    description: "8x8 RGB LED matrix with custom patterns, scrolling text and interactive visualizations powered by Arduino.",
    image: "/images/led-matrix.jpg",
    forSale: true,
    price: "PKR 2,200",
    priceNote: "Price varies on matrix size and LED count",
  },
];

// ---- OTHER / HOBBY PROJECTS — Videos ----
export const otherProjectVideos = [
  {
    id: "v1",
    title: "Smart Home Demo",
    description: "Full walkthrough of the Smart Home Automation System — controlling lights, fans, and locks remotely via mobile app.",
    youtubeId: "dQw4w9WgXcQ", // ← Replace with your actual YouTube video ID
    thumbnail: "/images/video-thumb1.jpg",
  },
  {
    id: "v2",
    title: "Line Follower Robot in Action",
    description: "Watch the PID-controlled line follower robot navigate a complex track with smooth, precise movement.",
    youtubeId: "dQw4w9WgXcQ", // ← Replace with your actual YouTube video ID
    thumbnail: "/images/video-thumb2.jpg",
  },
  {
    id: "v3",
    title: "Gesture Car Demo",
    description: "Controlling an RC car with hand gestures in real time — live demo and full build explanation.",
    youtubeId: "dQw4w9WgXcQ", // ← Replace with your actual YouTube video ID
    thumbnail: "/images/video-thumb3.jpg",
  },
  {
    id: "v4",
    title: "Wireless Power Experiment",
    description: "Demonstrating wireless energy transfer — lighting an LED bulb with zero physical connection.",
    youtubeId: "dQw4w9WgXcQ", // ← Replace with your actual YouTube video ID
    thumbnail: "/images/video-thumb4.jpg",
  },
];

export const projects = [
  {
    slug: "borys.kotliarov.bluepotato",
    name: "Blue Potato",
    type: "app",
    slogan: { p1: "Designed for", p2: " Relax" },
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=borys.kotliarov.bluepotato",
    bugReportUrl:
      "https://github.com/BorisKotlyarov/blue_potato_issues/issues/new?template=bug_report.md",
    featureRequestUrl:
      "https://github.com/BorisKotlyarov/blue_potato_issues/issues/new?template=feature_request.md",
    icon: "/assets/blue-potato/icon.webp",
    accent: "#ffb345",
    banner: "/assets/blue-potato/banner.webp",
    screenshots: [
      "/assets/blue-potato/scr1.webp",
      "/assets/blue-potato/scr2.webp",
      "/assets/blue-potato/scr3.webp",
      "/assets/blue-potato/scr4.webp",
      "/assets/blue-potato/scr5.webp",
      "/assets/blue-potato/scr6.webp",
      "/assets/blue-potato/scr7.webp",
      "/assets/blue-potato/scr8.webp",
      "/assets/blue-potato/scr9.webp",
    ],
    longStoryShort: "Powerful, driverless Bluetooth media remote",
    description: `Turn your phone into a powerful, driverless Bluetooth media remote.
Why choose Blue Potato? Unlike other remote control apps, Blue Potato uses the standard Bluetooth HID (Human Interface Device) profile. This means you don't need to install any software, servers, or extra apps on your PC, Mac, or smart device. It works just like a real Bluetooth hardware remote!

Key Features:
• No Server Required: No need to install anything on your target device.
• Pure Bluetooth: Uses standard HID protocol for maximum compatibility.
• Cross-Platform: Control your Windows PC, Android tablet, Mac, or Smart TV.
• Media Controls: Play, Pause, Next, Previous, and Rewind at your fingertips.
• Safe & Private: Direct peer-to-peer Bluetooth connection. No cloud, no tracking.

How to use:
1. Open Bluetooth settings on your target device (e.g., your PC).
2. Pair with "Blue Potato".
3. Open the app and start controlling!

Note: Your Android device must support the Bluetooth HID profile (Android 9 or newer)`,
    features: [
      "No Server Required",
      "Pure Bluetooth",
      "Cross-Platform",
      "Media Controls",
      "Safe & Private",
    ],
  },
  {
    slug: "ua.pp.pm2.speedometr",
    name: "Speedometer",
    slogan: { p1: "Designed for", p2: "Real Life" },
    type: "app",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=ua.pp.pm2.speedometr",
    bugReportUrl:
      "https://github.com/BorisKotlyarov/speedometer_issues/issues/new?assignees=&labels=&projects=&template=bug_report.md&title=",
    featureRequestUrl:
      "https://github.com/BorisKotlyarov/speedometer_issues/issues/new?assignees=&labels=&projects=&template=feature_request.md&title=",
    banner: "/assets/speedometr/banner.webp",
    icon: "/assets/speedometr/icon.webp",
    accent: "#7da6ff",
    screenshots: [
      "/assets/speedometr/scr1.webp",
      "/assets/speedometr/scr2.webp",
      "/assets/speedometr/scr3.webp",
    ],
    longStoryShort: "The speedometer uses GPS to determine speed and distance.",
    description: `The speedometer uses GPS to determine speed and distance. Good for older cars and bicycle enthusiasts can be used as an alternative to the on-board speedometer.

Functions
✔️shows current speed
🛞 distance traveled (per session)
🗺 total distance traveled (For all sessions)
⛽️ fuel consumption (if customized)
🚲 Bike mode (from v1.0.2)`,
    features: [
      "Shows current speed",
      "Distance traveled",
      "Total distance traveled",
      "Bike mode",
    ],
  },

  {
    slug: "borys.kotliarov.fifteenpuzzle",
    name: "15 Puzzle",
    slogan: { p1: "Designed for", p2: "Enjoy" },
    type: "game",
    videoUrl: "https://youtu.be/dGiU8j7osyY",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=borys.kotliarov.fifteenpuzzle",
    bugReportUrl:
      "https://github.com/Spring-Lab-Team/15_puzzle_issue/issues/new?template=bug_report.md",
    featureRequestUrl:
      "https://github.com/Spring-Lab-Team/15_puzzle_issue/issues/new?template=feature_request.md",

    longStoryShort: `Legendary 15 Puzzle in a new format! Classic, Snake and Picture puzzles.`,
    description: `15 Puzzle: Classic and More
The "15 Puzzle" game with a set of additional modes and flexible difficulty settings. Suitable for both a quick warm-up and thoughtful solving of large grids.

Game Modes:
• Classic: standard numerical order.
• Snake: numbers are arranged sequentially, snaking across the field.
• Pictures: assembling images instead of numbers. More than 35 different pictures are available in the game. New images are unlocked during progress.

Features:
• Available grid sizes: 3x3, 4x4, 8x8, and 16x16.
• Result tracking: the game records the number of steps and time taken to solve.
• Pleasant atmosphere: concise modern design, smooth animation, and relaxing musical accompaniment.`,
    banner: "/assets/15Puzzle/banner.webp",
    icon: "/assets/15Puzzle/icon.webp",
    accent: "#96642c",
    screenshots: [
      "/assets/15Puzzle/scr1.webp",
      "/assets/15Puzzle/scr2.webp",
      "/assets/15Puzzle/scr3.webp",
      "/assets/15Puzzle/scr4.webp",
      "/assets/15Puzzle/scr5.webp",
    ],
    features: [
      "Grid sizes: 3x3, 4x4, 8x8, and 16x16",
      "3 Game Modes",
      "Result tracking",
      "Relax atmosphere",
    ],
  },
];

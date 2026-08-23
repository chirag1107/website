const gamesData = [
  {
    id: "black-myth-wukong",
    title: "Black Myth: Wukong",
    price: 59.99,
    discount: 15,
    rating: 4.9,
    genre: "Action",
    developer: "Game Science",
    releaseDate: "Aug 20, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
    tagline: "Destiny calls. Set out as the Destined One in an epic journey through Chinese mythology.",
    description: "Black Myth: Wukong is an action RPG rooted in Chinese mythology. You shall set out as the Destined One to venture into the challenges and marvels ahead, to uncover the obscured truth beneath the veil of a glorious legend from the past.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2358720/ss_49bb55ea3058866164dfb38d3876e5dbeba9f743.1920x1080.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-8400 / AMD Ryzen 5 1600", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB", storage: "130 GB available space (SSD required)" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-9700 / AMD Ryzen 5 5500", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT", storage: "130 GB SSD space" }
    },
    reviews: [
      { author: "MonkeyKingFan", rating: 5, comment: "Combat is astonishingly fluid, visuals are next-gen benchmark!" },
      { author: "MythSeeker", rating: 5, comment: "Incredible boss designs and magical transformations." }
    ]
  },
  {
    id: "elden-ring",
    title: "ELDEN RING",
    price: 59.99,
    discount: 20,
    rating: 4.9,
    genre: "RPG",
    developer: "FromSoftware Inc.",
    releaseDate: "Feb 25, 2022",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    tagline: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring.",
    description: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to become an Elden Lord in the Lands Between. A vast world where open fields with a variety of situations and huge dungeons with complex and three-dimensional designs are seamlessly connected.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-8400 / AMD Ryzen 3 3300X", ram: "12 GB RAM", gpu: "NVIDIA GeForce GTX 1060 3 GB / AMD Radeon RX 580 4 GB", storage: "60 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-8700K / AMD Ryzen 5 3600X", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1070 8 GB / AMD Radeon RX Vega 56 8 GB", storage: "60 GB SSD" }
    },
    reviews: [
      { author: "TarnishedSoul", rating: 5, comment: "One of the greatest games ever created. Absolute open-world perfection." },
      { author: "GraceFinder", rating: 5, comment: "Shadow of the Erdtree expansion pushed it beyond legendary status." }
    ]
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077: Ultimate Edition",
    price: 59.99,
    discount: 35,
    rating: 4.8,
    genre: "RPG",
    developer: "CD PROJEKT RED",
    releaseDate: "Dec 10, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    tagline: "Night City will change you. Become a cyber-enhanced mercenary.",
    description: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a cyberpunk mercenary wrapped up in a do-or-die fight for survival. Upgraded with next-gen in mind and featuring free additional content.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Core i7-6700 / Ryzen 5 1600", ram: "12 GB RAM", gpu: "GeForce GTX 1060 6GB / Radeon RX 580 8GB", storage: "70 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Core i7-12700 / Ryzen 7 7800X3D", ram: "16 GB RAM", gpu: "GeForce RTX 2060 SUPER / Radeon RX 5700 XT", storage: "70 GB SSD" }
    },
    reviews: [
      { author: "JohnnyS", rating: 5, comment: "Phantom Liberty and the 2.0 update made this a 10/10 masterwork." },
      { author: "Netrunner", rating: 5, comment: "Unrivaled atmosphere, graphics, and ray tracing visual fidelity." }
    ]
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    price: 59.99,
    discount: 50,
    rating: 4.9,
    genre: "Action",
    developer: "Rockstar Games",
    releaseDate: "Nov 5, 2019",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    tagline: "America, 1899. The end of the wild west era has begun.",
    description: "Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, RDR2 is the epic tale of outlaw Arthur Morgan and the infamous Van der Linde gang, on the run across the vast and rugged heartland of America at the dawn of the modern age.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-2500K / AMD FX-6300", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB", storage: "150 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-4770K / AMD Ryzen 5 1500X", ram: "12 GB RAM", gpu: "Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB", storage: "150 GB SSD" }
    },
    reviews: [
      { author: "ArthurMorganFan", rating: 5, comment: "The emotional depth and living world in this game has never been matched." },
      { author: "OutlawCowboy", rating: 5, comment: "A benchmark for storytelling and attention to detail in video games." }
    ]
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    price: 59.99,
    discount: 20,
    rating: 4.9,
    genre: "RPG",
    developer: "Larian Studios",
    releaseDate: "Aug 3, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    tagline: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.",
    description: "Baldur's Gate 3 is a story-rich, party-based RPG set in the universe of Dungeons & Dragons, where your choices shape a tale of fellowship, sacrifice, survival, and the lure of absolute power.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-4690 / AMD FX 8350", ram: "8 GB RAM", gpu: "Nvidia GTX 970 / RX 480 (4GB+ of VRAM)", storage: "150 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-8700K / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "Nvidia 2060 Super / RX 5700 XT (8GB+ of VRAM)", storage: "150 GB SSD" }
    },
    reviews: [
      { author: "AstarionSimp", rating: 5, comment: "Game of the Decade! The freedom and roleplay mechanics are boundless." },
      { author: "DiceRoller", rating: 5, comment: "True D&D spirit executed with staggering perfection." }
    ]
  },
  {
    id: "helldivers-2",
    title: "HELLDIVERS 2",
    price: 39.99,
    discount: 10,
    rating: 4.7,
    genre: "Shooter",
    developer: "Arrowhead Game Studios",
    releaseDate: "Feb 8, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg",
    tagline: "Spread Managed Democracy across the galaxy in fast, frantic third-person co-op action.",
    description: "The Galaxy’s Last Line of Offence. Enlist in the Helldivers and join the fight for freedom across a hostile galaxy in a fast, frantic, and ferocious third-person shooter. Call in orbital strikes, airstrikes, and heavy ordnance.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i7-4790K / AMD Ryzen 5 1500X", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 470", storage: "100 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-9700K / AMD Ryzen 7 3700X", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 6600XT", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "DemocracyOfficer", rating: 5, comment: "For Super Earth! Best co-op shooter of modern times." },
      { author: "Eagle1Pilot", rating: 5, comment: "Calling down 500kg bombs on bug swarms with friends is peak gaming." }
    ]
  },
  {
    id: "space-marine-2",
    title: "Warhammer 40,000: Space Marine 2",
    price: 59.99,
    discount: 15,
    rating: 4.8,
    genre: "Action",
    developer: "Saber Interactive",
    releaseDate: "Sep 9, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
    tagline: "Embody the superhuman skill and brutality of a Space Marine against Tyranid swarms.",
    description: "Embody the superhuman skill and brutality of a Space Marine. Unleash deadly abilities and devastating weaponry to obliterate relentless Tyranid swarms in spectacular third-person action in solo or multiplayer modes.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10/11 64-bit", cpu: "AMD Ryzen 5 2600X / Intel Core i5-8600K", ram: "16 GB RAM", gpu: "AMD Radeon RX 580 / NVIDIA GeForce GTX 1060 6GB", storage: "75 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "AMD Ryzen 7 5800X / Intel Core i7-12700", ram: "16 GB RAM", gpu: "AMD Radeon RX 6800 XT / NVIDIA GeForce RTX 3070", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "TitusWarrior", rating: 5, comment: "For the Emperor! Visceral combat and stunning swarm technology." },
      { author: "Ultramarine", rating: 5, comment: "Pure adrenaline and unmatched 40K atmosphere." }
    ]
  },
  {
    id: "ghost-of-tsushima",
    title: "Ghost of Tsushima DIRECTOR'S CUT",
    price: 59.99,
    discount: 20,
    rating: 4.9,
    genre: "Action",
    developer: "Sucker Punch Productions",
    releaseDate: "May 16, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg",
    tagline: "Forge a new path and wage an unconventional war for the freedom of Tsushima.",
    description: "A storm is coming. Discover the expanded Ghost of Tsushima experience in this Director's Cut. In the late 13th century, the Mongol empire has laid waste to entire nations. Jin Sakai must do whatever it takes to protect what remains of his island home.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-7100 / AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 960 / AMD Radeon RX 5500 XT", storage: "75 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-8600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "SamuraiWay", rating: 5, comment: "Visual poetry in motion. The combat mechanics are breathtaking." },
      { author: "KatanaMaster", rating: 5, comment: "The wind guide navigation system is brilliant game design." }
    ]
  },
  {
    id: "god-of-war-ragnarok",
    title: "God of War Ragnarök",
    price: 59.99,
    discount: 10,
    rating: 4.9,
    genre: "Action",
    developer: "Santa Monica Studio",
    releaseDate: "Sep 19, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg",
    tagline: "Kratos and Atreus embark on a mythic journey for answers before Ragnarök arrives.",
    description: "Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go. Journey through dangerous and stunning landscapes while facing a wide variety of enemy creatures, monsters and Norse gods.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-4670k / AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVIDIA GTX 1060 / AMD RX 5500 XT", storage: "190 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-8600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 Super / AMD RX 5700", storage: "190 GB SSD" }
    },
    reviews: [
      { author: "NorseGod", rating: 5, comment: "Unbelievable storytelling and jaw-dropping boss battles." },
      { author: "LeviathanAxe", rating: 5, comment: "Valhalla DLC added infinite replayability for free!" }
    ]
  },
  {
    id: "god-of-war",
    title: "God of War (2018)",
    price: 49.99,
    discount: 40,
    rating: 4.9,
    genre: "Action",
    developer: "Santa Monica Studio",
    releaseDate: "Jan 14, 2022",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
    tagline: "His vengeance against the Gods of Olympus years behind him, Kratos now lives in the realm of Norse Gods.",
    description: "His vengeance against the Gods of Olympus years behind him, Kratos now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to survive… and teach his son to do the same.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel i5-2500k / AMD FX-6300", ram: "8 GB RAM", gpu: "NVIDIA GTX 960 (4 GB) / AMD R9 290X (4 GB)", storage: "70 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i5-6600k / AMD Ryzen 5 2400 G", ram: "8 GB RAM", gpu: "NVIDIA GTX 1060 (6 GB) / AMD RX 570 (4 GB)", storage: "70 GB SSD" }
    },
    reviews: [
      { author: "Boy", rating: 5, comment: "The single shot camera presentation is revolutionary." },
      { author: "KratosFan", rating: 5, comment: "Masterpiece in every dimension." }
    ]
  },
  {
    id: "gta-v",
    title: "Grand Theft Auto V",
    price: 29.99,
    discount: 33,
    rating: 4.8,
    genre: "Action",
    developer: "Rockstar Games",
    releaseDate: "Apr 14, 2015",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    tagline: "Enter the lives of three very different criminals who risk everything in a series of daring heists.",
    description: "Grand Theft Auto V for PC offers players the option to explore the award-winning world of Los Santos and Blaine County in resolutions of up to 4k and beyond, as well as the chance to experience the game running at 60 frames per second.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-Bit", cpu: "Intel Core 2 Quad CPU Q6600 @ 2.40GHz / AMD Phenom 9850", ram: "4 GB RAM", gpu: "NVIDIA 9800 GT 1GB / AMD HD 4870 1GB", storage: "110 GB space" },
      recommended: { os: "Windows 10/11 64-Bit", cpu: "Intel Core i5 3470 @ 3.2GHz / AMD X8 FX-8350", ram: "8 GB RAM", gpu: "NVIDIA GTX 660 2GB / AMD HD 7870 2GB", storage: "110 GB SSD space" }
    },
    reviews: [
      { author: "Michael", rating: 5, comment: "One of the greatest open world games ever made." },
      { author: "Trevor", rating: 5, comment: "Insane action and chaos in Los Santos." }
    ]
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    price: 69.99,
    discount: 0,
    rating: 5.0,
    genre: "Action",
    developer: "Rockstar Games",
    releaseDate: "Fall 2025",
    platforms: ["PS5", "Xbox Series X", "PC"],
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    tagline: "Welcome to Leonida. The next evolution of the Grand Theft Auto series.",
    description: "Grand Theft Auto VI heads to the state of Leonida, home to the neon-soaked streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet.",
    screenshots: [
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Windows 11 64-bit", cpu: "Intel Core i7-10700K / AMD Ryzen 7 3700X", ram: "16 GB RAM", gpu: "NVIDIA RTX 3060 / AMD Radeon RX 6700 XT", storage: "150 GB NVMe SSD" },
      recommended: { os: "Windows 11 64-bit", cpu: "Intel Core i7-13700K / AMD Ryzen 7 7800X3D", ram: "32 GB RAM", gpu: "NVIDIA RTX 4070 Ti / AMD RX 7900 XT", storage: "150 GB NVMe SSD" }
    },
    reviews: [
      { author: "ViceCityLover", rating: 5, comment: "The most anticipated game in human history!" },
      { author: "LuciaJason", rating: 5, comment: "Graphics and physics are about to reset the entire industry." }
    ]
  },
  {
    id: "spider-man",
    title: "Marvel's Spider-Man Remastered",
    price: 59.99,
    discount: 25,
    rating: 4.8,
    genre: "Action",
    developer: "Insomniac Games",
    releaseDate: "Aug 12, 2022",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg",
    tagline: "Be Greater. Experience the action-packed life of Peter Parker in New York.",
    description: "In Marvel’s Spider-Man Remastered, the worlds of Peter Parker and Spider-Man collide in an original action-packed story. Play as an experienced Peter Parker fighting big crime and iconic villains in Marvel’s New York.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-4160 / AMD equivalent", ram: "8 GB RAM", gpu: "NVIDIA GTX 950 / AMD Radeon RX 460", storage: "75 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-4670 / AMD Ryzen 5 1600", ram: "16 GB RAM", gpu: "NVIDIA GTX 1060 6GB / AMD Radeon RX 580", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "WebSlinger", rating: 5, comment: "Swinging mechanics are absolutely perfect. Best superhero game!" },
      { author: "SpideyFan", rating: 5, comment: "NYC feels completely alive. Gorgeous graphics." }
    ]
  },
  {
    id: "spider-man-miles-morales",
    title: "Marvel’s Spider-Man: Miles Morales",
    price: 49.99,
    discount: 30,
    rating: 4.8,
    genre: "Action",
    developer: "Insomniac Games",
    releaseDate: "Nov 18, 2022",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817190/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817190/header.jpg",
    tagline: "Be Yourself. Experience the rise of Miles Morales as he masters incredible powers.",
    description: "Following the events of Marvel’s Spider-Man Remastered, teenager Miles Morales is adjusting to his new home while following in the footsteps of his mentor, Peter Parker, as a new Spider-Man.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817190/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-4160 / AMD equivalent", ram: "8 GB RAM", gpu: "NVIDIA GTX 950 / AMD RX 460", storage: "75 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-4670 / AMD Ryzen 5 1600", ram: "16 GB RAM", gpu: "NVIDIA GTX 1060 6GB / AMD RX 580 8GB", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "HarlemHero", rating: 5, comment: "Bio-electric venom blast powers make combat super kinetic!" },
      { author: "MilesFan", rating: 5, comment: "The soundtrack and winter NYC atmosphere are pure fire." }
    ]
  },
  {
    id: "spider-man-2",
    title: "Marvel's Spider-Man 2",
    price: 69.99,
    discount: 10,
    rating: 4.9,
    genre: "Action",
    developer: "Insomniac Games",
    releaseDate: "Oct 20, 2023",
    platforms: ["PS5", "PC"],
    cover: "https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800",
    tagline: "Be Greater. Together. Peter Parker and Miles Morales face the ultimate Venom threat.",
    description: "Spider-Men Peter Parker and Miles Morales return for an exciting adventure. Swing, jump, and utilize Web Wings to travel across New York, quickly switching between both heroes with symbiote superpowers.",
    screenshots: [
      "https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-8400 / AMD Ryzen 5 2600", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 / AMD RX 5700", storage: "98 GB SSD" },
      recommended: { os: "Windows 11 64-bit", cpu: "Intel Core i7-12700 / AMD Ryzen 7 7700X", ram: "16 GB RAM", gpu: "NVIDIA RTX 3070 / AMD RX 6800", storage: "98 GB NVMe SSD" }
    },
    reviews: [
      { author: "VenomHost", rating: 5, comment: "Symbiote suit combat feels outrageously powerful and smooth." },
      { author: "PeterParker", rating: 5, comment: "The Web Wings make traversing Manhattan instant and thrilling." }
    ]
  },
  {
    id: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt - Complete Edition",
    price: 39.99,
    discount: 60,
    rating: 4.9,
    genre: "RPG",
    developer: "CD PROJEKT RED",
    releaseDate: "May 18, 2015",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
    tagline: "You are Geralt of Rivia, mercenary monster slayer.",
    description: "You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will. Your current contract? Tracking down Ciri — the Child of Prophecy, a living weapon that can alter the shape of the world.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel CPU Core i5-2500K 3.3GHz / AMD A10-5800K APU", ram: "6 GB RAM", gpu: "Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870", storage: "50 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel CPU Core i7 3770 3.4 GHz / AMD CPU AMD FX-8350", ram: "8 GB RAM", gpu: "Nvidia GPU GeForce GTX 1060 / AMD GPU Radeon RX 590", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "WhiteWolf", rating: 5, comment: "Bloody Baron questline is one of the best quests in video game history." },
      { author: "GwentChampion", rating: 5, comment: "Played for 300 hours and still discovering new quests and lore." }
    ]
  },
  {
    id: "hogwarts-legacy",
    title: "Hogwarts Legacy",
    price: 59.99,
    discount: 30,
    rating: 4.8,
    genre: "RPG",
    developer: "Avalanche Software",
    releaseDate: "Feb 10, 2023",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg",
    tagline: "Live the Unwritten. Experience Hogwarts in the 1800s.",
    description: "Hogwarts Legacy is an open-world action RPG set in the world first introduced in the Harry Potter books. Embark on a journey through familiar and new locations as you explore and discover magical beasts, customize your character and craft potions, master spell casting, and upgrade talents.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-6600 / AMD Ryzen 5 1400", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 960 4GB / AMD Radeon RX 470 4GB", storage: "85 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-8700 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce 1080 Ti / AMD Radeon RX 5700 XT", storage: "85 GB SSD" }
    },
    reviews: [
      { author: "RavenclawWiz", rating: 5, comment: "Exploring Hogwarts Castle and flying on a broom is pure magic." },
      { author: "SpellCaster", rating: 5, comment: "Combat combos and spell linking feel so rewarding." }
    ]
  },
  {
    id: "palworld",
    title: "Palworld",
    price: 29.99,
    discount: 15,
    rating: 4.7,
    genre: "Adventure",
    developer: "Pocketpair",
    releaseDate: "Jan 19, 2024",
    platforms: ["PC", "Xbox Series X", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
    tagline: "Fight, farm, build and work alongside mysterious creatures called Pals.",
    description: "Fight, farm, build and work alongside mysterious creatures called 'Pals' in this completely new multi-player, open-world survival and crafting game! Collect over 100 Pals, build automated factories, and conquer dungeons.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-3570K 3.4 GHz 4 Core", ram: "16 GB RAM", gpu: "GeForce GTX 1050 (2GB)", storage: "40 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i9-9900K 3.6 GHz 8 Core", ram: "32 GB RAM", gpu: "GeForce RTX 2070", storage: "40 GB SSD" }
    },
    reviews: [
      { author: "PalTamer", rating: 5, comment: "Incredibly addictive loop of exploration, base building and combat." },
      { author: "SurvivalFan", rating: 5, comment: "Co-op with friends is chaotic fun." }
    ]
  },
  {
    id: "forza-horizon-6",
    title: "Forza Horizon 6",
    price: 69.99,
    discount: 10,
    rating: 4.9,
    genre: "Racing",
    developer: "Playground Games",
    releaseDate: "Nov 10, 2026",
    platforms: ["PC", "Xbox Series X"],
    cover: "assets/forza_6_banner.png",
    heroImage: "assets/forza_6_banner.png",
    tagline: "Experience the ultimate driving festival across breathtaking landscapes.",
    description: "Forza Horizon 6 takes the legendary driving festival to stunning new heights. Explore a massive, open-world environment featuring diverse biomes, dynamic weather cycles, and hundreds of the world's greatest cars.",
    screenshots: [
      "assets/forza_6_banner.png"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel i5-4460 / AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVidia GTX 970 / AMD RX 470", storage: "110 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i7-10700K / AMD Ryzen 7 3800XT", ram: "16 GB RAM", gpu: "NVidia RTX 3070 / AMD RX 6800 XT", storage: "110 GB NVMe SSD" }
    },
    reviews: [
      { author: "GearHead", rating: 5, comment: "The physics are perfect, and the map is the best one yet!" },
      { author: "SpeedDemon", rating: 5, comment: "Breathtaking graphics and sound design." }
    ]
  },
  {
    id: "forza-horizon-5",
    title: "Forza Horizon 5",
    price: 59.99,
    discount: 45,
    rating: 4.8,
    genre: "Racing",
    developer: "Playground Games",
    releaseDate: "Nov 9, 2021",
    platforms: ["PC", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    tagline: "Your Ultimate Horizon Adventure awaits! Explore the vibrant landscapes of Mexico.",
    description: "Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world’s greatest cars.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel i5-4460 / AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVidia GTX 970 / AMD RX 470", storage: "110 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i7-10700K / AMD Ryzen 7 3800XT", ram: "16 GB RAM", gpu: "NVidia RTX 3070 / AMD RX 6800 XT", storage: "110 GB SSD" }
    },
    reviews: [
      { author: "ApexDrifter", rating: 5, comment: "The premier open world racing benchmark." },
      { author: "SupercarLover", rating: 5, comment: "Audio recordings of engine revs are 100% authentic." }
    ]
  },
  {
    id: "the-last-of-us-part-1",
    title: "The Last of Us™ Part I",
    price: 59.99,
    discount: 33,
    rating: 4.8,
    genre: "Action",
    developer: "Naughty Dog LLC",
    releaseDate: "Mar 28, 2023",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg",
    tagline: "Experience the emotional storytelling and unforgettable characters in Joel and Ellie's journey.",
    description: "In a ravaged civilization, where infected and hardened survivors run rampant, Joel, a weary protagonist, is hired to smuggle 14-year-old Ellie out of a military quarantine zone. However, what starts as a small job soon transforms into a brutal cross-country journey.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "AMD Ryzen 5 1500X / Intel Core i7-4770K", ram: "16 GB RAM", gpu: "AMD Radeon RX 470 / NVIDIA GeForce GTX 1050 Ti 4GB", storage: "100 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "AMD Ryzen 5 3600X / Intel Core i7-8700", ram: "16 GB RAM", gpu: "AMD Radeon RX 6600 XT / NVIDIA GeForce RTX 2070 SUPER", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "EllieFan", rating: 5, comment: "One of the greatest stories ever told in entertainment history." },
      { author: "ClickerHunter", rating: 5, comment: "The facial capture and sound design are unbelievable." }
    ]
  },
  {
    id: "the-last-of-us-part-2",
    title: "The Last of Us Part II Remastered",
    price: 49.99,
    discount: 0,
    rating: 4.8,
    genre: "Action",
    developer: "Naughty Dog LLC",
    releaseDate: "Jan 19, 2024",
    platforms: ["PS5", "PC"],
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    tagline: "Five years after their dangerous journey, Ellie and Joel have settled down in Jackson, Wyoming.",
    description: "Experience the winner of over 300 Game of the Year awards, remastered with enhanced graphics, the No Return roguelike survival mode, full DualSense wireless controller integration, and more.",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "AMD Ryzen 5 3600 / Intel Core i5-8600K", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 / AMD RX 5700", storage: "100 GB SSD" },
      recommended: { os: "Windows 11 64-bit", cpu: "AMD Ryzen 7 5800X / Intel Core i7-12700K", ram: "16 GB RAM", gpu: "NVIDIA RTX 3080 / AMD RX 6800 XT", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "Survivalist", rating: 5, comment: "The stealth and melee combat mechanics are unmatched in intensity." },
      { author: "NoReturnPro", rating: 5, comment: "No Return mode is fiercely challenging and addictive." }
    ]
  },
  {
    id: "star-wars-jedi-survivor",
    title: "STAR WARS Jedi: Survivor™",
    price: 69.99,
    discount: 55,
    rating: 4.7,
    genre: "Action",
    developer: "Respawn Entertainment",
    releaseDate: "Apr 28, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
    tagline: "The story of Cal Kestis continues in Star Wars Jedi: Survivor™.",
    description: "The story of Cal Kestis continues in Star Wars Jedi: Survivor™, a third-person, galaxy-spanning, action-adventure game from Respawn Entertainment, developed in collaboration with Lucasfilm Games. Master new lightsaber stances and Force powers.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "4 core / 8 threads | Intel Core i7-7700 | Ryzen 5 1400", ram: "8 GB RAM", gpu: "8GB VRAM | GTX 1070 | Radeon RX 580", storage: "155 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "4 core / 8 threads | Intel Core i5 11600K | Ryzen 5 5600X", ram: "16 GB RAM", gpu: "8GB VRAM | RTX 2070 | RX 6700 XT", storage: "155 GB SSD" }
    },
    reviews: [
      { author: "JediKnight", rating: 5, comment: "Crossguard and blaster stances are insanely cool additions!" },
      { author: "ForceUser", rating: 5, comment: "Massive interconnected worlds and deep customization." }
    ]
  },
  {
    id: "sekiro-shadows-die-twice",
    title: "Sekiro™: Shadows Die Twice - GOTY Edition",
    price: 59.99,
    discount: 50,
    rating: 4.9,
    genre: "Action",
    developer: "FromSoftware",
    releaseDate: "Mar 22, 2019",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
    tagline: "Carve your own clever path to vengeance in this critically acclaimed adventure.",
    description: "Game of the Year - The Game Awards 2019. In Sekiro: Shadows Die Twice you are the 'one-armed wolf', a disgraced and disfigured warrior rescued from the brink of death. Explore late 1500s Sengoku Japan as you face larger than life foes with a prosthetic arm and ninja skills.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-2100 | AMD FX-6300", ram: "4 GB RAM", gpu: "NVIDIA GeForce GTX 760 | AMD Radeon HD 7950", storage: "25 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-2500K | AMD Ryzen 5 1400", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 970 | AMD Radeon RX 570", storage: "25 GB space" }
    },
    reviews: [
      { author: "ShinobiWolf", rating: 5, comment: "The parry rhythm mechanics are the purest combat high in all of gaming." },
      { author: "SwordSaint", rating: 5, comment: "Hesitation is defeat. Masterpiece." }
    ]
  },
  {
    id: "dark-souls-3",
    title: "DARK SOULS™ III",
    price: 59.99,
    discount: 50,
    rating: 4.9,
    genre: "RPG",
    developer: "FromSoftware, Inc.",
    releaseDate: "Apr 11, 2016",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
    tagline: "As fires fade and the world falls into ruin, journey into a universe filled with more colossal enemies.",
    description: "Dark Souls continues to push the boundaries with the latest, ambitious chapter in the critically-acclaimed and genre-defining series. As fires fade and the world falls into ruin, journey into a universe filled with colossal enemies and vast environments.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64bit", cpu: "Intel Core i3-2100 / AMD FX-6300", ram: "4 GB RAM", gpu: "NVIDIA GeForce GTX 750 Ti / ATI Radeon HD 7950", storage: "25 GB space" },
      recommended: { os: "Windows 10/11 64bit", cpu: "Intel Core i7-3770 / AMD FX-8350", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 970 / ATI Radeon R9 series", storage: "25 GB SSD" }
    },
    reviews: [
      { author: "AshenOne", rating: 5, comment: "Slave Knight Gael and Sister Friede are legendary boss fights." },
      { author: "PraiseTheSun", rating: 5, comment: "Incredible lore, atmosphere, and weapon variety." }
    ]
  },
  {
    id: "lies-of-p",
    title: "Lies of P",
    price: 59.99,
    discount: 25,
    rating: 4.8,
    genre: "Action",
    developer: "NEOWIZ",
    releaseDate: "Sep 18, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg",
    tagline: "A thrilling soulslike that takes the story of Pinocchio, turns it on its head and sets it in the Belle Époque.",
    description: "Lies of P is a thrilling soulslike that takes the story of Pinocchio, turns it on its head and sets it against the darkly elegant backdrop of the Belle Époque era. You must adapt yourself and your weapons to face untold horrors.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64bit", cpu: "AMD Ryzen 3 1200 / Intel Core i3-6300", ram: "8 GB RAM", gpu: "AMD Radeon RX 560 4GB / NVIDIA GeForce GTX 960 4GB", storage: "50 GB space" },
      recommended: { os: "Windows 10/11 64bit", cpu: "AMD Ryzen 5 3600 / Intel Core i7-8700", ram: "16 GB RAM", gpu: "AMD Radeon RX 6700 / NVIDIA GeForce RTX 2060 6GB", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "PuppetMaster", rating: 5, comment: "The weapon assembly system is ingenious! Best non-FromSoft soulslike." },
      { author: "BelleEpoque", rating: 5, comment: "Music records in Hotel Krat give me goosebumps." }
    ]
  },
  {
    id: "resident-evil-4-remake",
    title: "Resident Evil 4 Remake",
    price: 39.99,
    discount: 25,
    rating: 4.9,
    genre: "Horror",
    developer: "CAPCOM Co., Ltd.",
    releaseDate: "Mar 24, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
    tagline: "Survival is only the beginning. Revisit the legendary survival horror reimagined.",
    description: "Survival is only the beginning. Six years have passed since the biological disaster in Raccoon City. Leon S. Kennedy, one of the survivors, tracks the president's kidnapped daughter to a secluded European village.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64 bit)", cpu: "AMD Ryzen 3 1200 / Intel Core i5-7500", ram: "8 GB RAM", gpu: "AMD Radeon RX 560 with 4GB VRAM / NVIDIA GeForce GTX 1050 Ti with 4GB VRAM", storage: "60 GB space" },
      recommended: { os: "Windows 10/11 (64 bit)", cpu: "AMD Ryzen 5 3600 / Intel Core i7 8700", ram: "16 GB RAM", gpu: "AMD Radeon RX 5700 / NVIDIA GeForce GTX 1070", storage: "60 GB SSD" }
    },
    reviews: [
      { author: "LeonKennedy", rating: 5, comment: "Knife parrying a chainsaw will never get old. 10/10 remake!" },
      { author: "AdaWong", rating: 5, comment: "Separate Ways DLC is equally phenomenal." }
    ]
  },
  {
    id: "resident-evil-village",
    title: "Resident Evil Village",
    price: 39.99,
    discount: 50,
    rating: 4.8,
    genre: "Horror",
    developer: "CAPCOM Co., Ltd.",
    releaseDate: "May 7, 2021",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
    tagline: "Experience survival horror like never before in the 8th major installment in the series.",
    description: "Set a few years after the horrifying events in the critically acclaimed Resident Evil 7 biohazard, the all-new storyline begins with Ethan Winters and his wife Mia living peacefully in a new location, free from their past nightmares.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64 bit)", cpu: "AMD Ryzen 3 1200 / Intel Core i5-7500", ram: "8 GB RAM", gpu: "AMD Radeon RX 560 4GB / NVIDIA GeForce GTX 1050 Ti 4GB", storage: "30 GB space" },
      recommended: { os: "Windows 10/11 (64 bit)", cpu: "AMD Ryzen 5 3600 / Intel Core i7 8700", ram: "16 GB RAM", gpu: "AMD Radeon RX 5700 / NVIDIA GeForce GTX 1070", storage: "30 GB SSD" }
    },
    reviews: [
      { author: "DimitrescuFan", rating: 5, comment: "Castle Dimitrescu and House Beneviento are iconic horror levels." },
      { author: "EthanW", rating: 5, comment: "Action and gothic horror blended together wonderfully." }
    ]
  },
  {
    id: "silent-hill-2-remake",
    title: "SILENT HILL 2",
    price: 69.99,
    discount: 15,
    rating: 4.8,
    genre: "Horror",
    developer: "Bloober Team SA",
    releaseDate: "Oct 8, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg",
    tagline: "Having received a letter from his deceased wife, James heads to where they shared so many memories.",
    description: "Experience a master-class in psychological survival horror―lauded as the best in the series―on the latest hardware with chilling visuals and visceral sounds. Explore the fog-laden town of Silent Hill in over-the-shoulder perspective.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 x64", cpu: "Intel Core i7-6700K | AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1080 | AMD Radeon RX 5700", storage: "50 GB space" },
      recommended: { os: "Windows 11 x64", cpu: "Intel Core i7-8700K | AMD Ryzen 5 3600X", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 2080 | AMD Radeon 6800XT", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "PyramidHead", rating: 5, comment: "Bloober Team delivered beyond all expectations. Sound design is terrifying!" },
      { author: "JamesSunderland", rating: 5, comment: "Faithful to the original yet modernized perfectly." }
    ]
  },
  {
    id: "dead-space-remake",
    title: "Dead Space Remake",
    price: 59.99,
    discount: 60,
    rating: 4.8,
    genre: "Horror",
    developer: "Motive Studio",
    releaseDate: "Jan 27, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
    tagline: "Cut off their limbs. The sci-fi survival horror classic returns rebuilt from the ground up.",
    description: "The sci-fi survival horror classic returns, completely rebuilt from the ground up to offer a deeper and more immersive experience. This remake brings jaw-dropping visual fidelity, suspenseful atmospheric audio, and improvements to gameplay.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Ryzen 5 2600x, Core i5 8600", ram: "16 GB RAM", gpu: "AMD RX 5700, GTX 1070", storage: "50 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Ryzen 5 5600X, Core i5 11600K", ram: "16 GB RAM", gpu: "Radeon RX 6700 XT, Geforce RTX 2070", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "IsaacClarke", rating: 5, comment: "Plasma Cutter slicing Necromorph limbs in 4K HDR is gaming bliss." },
      { author: "USG_Ishimura", rating: 5, comment: "One continuous shot with zero load screens makes the USG Ishimura terrifying." }
    ]
  },
  {
    id: "call-of-duty-black-ops-6",
    title: "Call of Duty®: Black Ops 6",
    price: 69.99,
    discount: 0,
    rating: 4.7,
    genre: "Shooter",
    developer: "Treyarch, Raven Software",
    releaseDate: "Oct 25, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg",
    tagline: "Forced to go rogue. Hunted from within. This is Black Ops 6.",
    description: "Developed by Treyarch and Raven, Black Ops 6 is a spy action thriller set in the early 90s, a period of transition and upheaval in global politics. Featuring Omnimovement, a mind-bending Campaign, best-in-class Multiplayer, and Round-Based Zombies.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64 Bit", cpu: "Intel Core i5-6600 / AMD Ryzen 5 1400", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 960 / AMD Radeon RX 470", storage: "102 GB SSD" },
      recommended: { os: "Windows 10/11 64 Bit", cpu: "Intel Core i7-6700K / AMD Ryzen 5 1600X", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 3060 / AMD Radeon RX 6600XT", storage: "102 GB SSD" }
    },
    reviews: [
      { author: "ZombiesSlayer", rating: 5, comment: "Omnimovement system feels buttery smooth. Round-based zombies is back!" },
      { author: "MultiplayerGrinder", rating: 4, comment: "Fast-paced maps and fantastic gunplay feel." }
    ]
  },
  {
    id: "counter-strike-2",
    title: "Counter-Strike 2",
    price: 0.00,
    discount: 0,
    rating: 4.8,
    genre: "Shooter",
    developer: "Valve",
    releaseDate: "Sep 27, 2023",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
    tagline: "The largest technical leap forward in Counter-Strike’s history.",
    description: "For over two decades, Counter-Strike has offered an elite competitive experience, one shaped by millions of players from across the globe. Powered by the Source 2 engine, Counter-Strike 2 is updated with realistic physically-based rendering, state of the art networking, and upgraded Community Workshop tools.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/730/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "4 hardware CPU threads - Intel® Core™ i5 750 or higher", ram: "8 GB RAM", gpu: "Video card must be 1 GB or more and should be a DirectX 11-compatible", storage: "85 GB available space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-9700K / AMD Ryzen 7 5800X3D", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 3060 / AMD Radeon RX 6700 XT", storage: "85 GB SSD" }
    },
    reviews: [
      { author: "GlobalElite", rating: 5, comment: "Volumetric smoke grenade physics completely change tactical strategies." },
      { author: "AWPer", rating: 5, comment: "The gold standard of competitive tactical FPS esports." }
    ]
  },
  {
    id: "apex-legends",
    title: "Apex Legends™",
    price: 0.00,
    discount: 0,
    rating: 4.7,
    genre: "Shooter",
    developer: "Respawn Entertainment",
    releaseDate: "Nov 4, 2020",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg",
    tagline: "Conquer with character in Apex Legends, a free-to-play battle royale shooter.",
    description: "Conquer with character in Apex Legends, a free-to-play Battle Royale shooter where legendary characters with powerful abilities team up to battle for fame & fortune on the fringes of the Frontier.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg"
    ],
    specs: {
      minimum: { os: "64-bit Windows 10", cpu: "AMD FX 4350 or Equivalent, Intel Core i3 6300 or Equivalent", ram: "6 GB RAM", gpu: "AMD Radeon™ HD 7730, NVIDIA GeForce® GT 640", storage: "75 GB available space" },
      recommended: { os: "64-bit Windows 10/11", cpu: "Ryzen 5 CPU or Equivalent, Intel Core i5 3570K or Equivalent", ram: "8 GB RAM", gpu: "AMD Radeon™ R9 290, NVIDIA GeForce® GTX 970", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "WraithMain", rating: 5, comment: "Fastest and most satisfying movement mechanics of any battle royale." },
      { author: "PathfinderGrapple", rating: 5, comment: "Gunplay and legend synergy remain top tier." }
    ]
  },
  {
    id: "rainbow-six-siege",
    title: "Tom Clancy's Rainbow Six® Siege",
    price: 19.99,
    discount: 60,
    rating: 4.7,
    genre: "Shooter",
    developer: "Ubisoft Montreal",
    releaseDate: "Dec 1, 2015",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/359550/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/359550/header.jpg",
    tagline: "Master the art of destruction and gadgetry in intense tactical multiplayer.",
    description: "Tom Clancy's Rainbow Six® Siege is an elite, realistic, tactical, team-based operator shooter where superior planning and execution triumphs. Features 5v5 attack vs. defense gameplay and intense close-quarters combat in destructible environments.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/359550/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3 560 @ 3.3 GHz / AMD Phenom II X4 945 @ 3.0 GHz", ram: "6 GB RAM", gpu: "NVIDIA GeForce GTX 460 / AMD Radeon HD 5870", storage: "61 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-2500K @ 3.3 GHz / AMD FX-8120 @ 3.1 GHz", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 670 / AMD Radeon HD 7970", storage: "61 GB SSD" }
    },
    reviews: [
      { author: "TacticalBreacher", rating: 5, comment: "Environmental destruction physics make every round uniquely strategic." },
      { author: "DocMain", rating: 4, comment: "High learning curve, but immensely rewarding." }
    ]
  },
  {
    id: "doom-eternal",
    title: "DOOM Eternal",
    price: 39.99,
    discount: 75,
    rating: 4.9,
    genre: "Shooter",
    developer: "id Software",
    releaseDate: "Mar 19, 2020",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
    tagline: "Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign.",
    description: "Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions and stop the final destruction of humanity. The only thing they fear... is you.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg"
    ],
    specs: {
      minimum: { os: "64-bit Windows 10", cpu: "Intel Core i5 @ 3.3 GHz / AMD Ryzen 3 @ 3.1 GHz", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1050Ti (4GB), GTX 1060 (3GB), AMD Radeon R9 280(3GB)", storage: "50 GB space" },
      recommended: { os: "64-bit Windows 10/11", cpu: "Intel Core i7-6700K / AMD Ryzen 7 1800X", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1060 (6GB), NVIDIA GeForce 970 (4GB), AMD RX 480 (8GB)", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "DoomSlayer", rating: 5, comment: "Pure metal combat puzzle chess at 144 FPS. Mick Gordon's OST is godly." },
      { author: "SuperShotgun", rating: 5, comment: "The Meathook grapple mechanic is the greatest weapon feature ever." }
    ]
  },
  {
    id: "destiny-2",
    title: "Destiny 2: The Final Shape",
    price: 49.99,
    discount: 20,
    rating: 4.7,
    genre: "Shooter",
    developer: "Bungie",
    releaseDate: "Jun 4, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg",
    tagline: "Dive into the world of Destiny 2 to explore the mysteries of the solar system.",
    description: "Dive into the world of Destiny 2 to explore the mysteries of the solar system and experience responsive first-person shooter combat. Unlock powerful elemental abilities and collect unique gear to customize your Guardian.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 10 64-bit", cpu: "Intel® Core™ i3 3250 3.5 GHz / AMD FX-4350 4.2 GHz", ram: "6 GB RAM", gpu: "NVIDIA® GeForce® GTX 660 2GB / AMD Radeon HD 7850 2GB", storage: "105 GB space" },
      recommended: { os: "Windows® 10/11 64-bit", cpu: "Intel® Core™ i5 2400 3.4 GHz / AMD Ryzen R5 1600X 3.6 GHz", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 970 4GB / AMD R9 390 8GB", storage: "105 GB SSD" }
    },
    reviews: [
      { author: "PrismaticTitan", rating: 5, comment: "The Final Shape was the perfect culmination of a 10-year saga." },
      { author: "RaidLeader", rating: 5, comment: "Best raid mechanics in any co-op shooter." }
    ]
  },
  {
    id: "final-fantasy-vii-rebirth",
    title: "Final Fantasy VII Rebirth",
    price: 69.99,
    discount: 10,
    rating: 4.9,
    genre: "RPG",
    developer: "Square Enix",
    releaseDate: "Feb 29, 2024",
    platforms: ["PS5", "PC"],
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    tagline: "The Unknown Journey Continues. Cloud and his allies escape Midgar in pursuit of Sephiroth.",
    description: "Final Fantasy VII Rebirth is the second entry in the Final Fantasy VII remake project, which retells the story of the genre-redefining RPG across three distinct games. Cloud, Barret, Tifa, Aerith and Red XIII escape the dystopian city of Midgar and explore the planet.",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-8400 / AMD Ryzen 5 2600", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 / AMD Radeon RX 5700", storage: "150 GB SSD" },
      recommended: { os: "Windows 11 64-bit", cpu: "Intel Core i7-10700K / AMD Ryzen 7 5800X", ram: "16 GB RAM", gpu: "NVIDIA RTX 3080 / AMD Radeon RX 6800 XT", storage: "150 GB NVMe SSD" }
    },
    reviews: [
      { author: "CloudStrife", rating: 5, comment: "Queen's Blood mini-game alone is worth the price! Masterful storytelling." },
      { author: "SephirothNemesis", rating: 5, comment: "Chocobo exploration across the Gold Saucer and Cosmo Canyon is breathtaking." }
    ]
  },
  {
    id: "final-fantasy-xvi",
    title: "FINAL FANTASY XVI",
    price: 49.99,
    discount: 10,
    rating: 4.8,
    genre: "RPG",
    developer: "Square Enix",
    releaseDate: "Sep 17, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2738000/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2738000/header.jpg",
    tagline: "An epic dark fantasy world where the fate of the land is decided by the mighty Eikons.",
    description: "An epic dark fantasy world where the fate of the land is decided by the mighty Eikons and the Dominants who wield them. This is the tale of Clive Rosfield, a warrior granted the title 'First Shield of Rosaria' and sworn to protect his younger brother Joshua.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2738000/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 / 11 64-bit", cpu: "AMD Ryzen 5 1600 / Intel Core i5-8400", ram: "16 GB RAM", gpu: "AMD Radeon RX 5700 / Intel Arc A580 / NVIDIA GeForce GTX 1070", storage: "170 GB SSD" },
      recommended: { os: "Windows 10 / 11 64-bit", cpu: "AMD Ryzen 7 5700X / Intel Core i7-10700", ram: "16 GB RAM", gpu: "AMD Radeon RX 6700 XT / NVIDIA GeForce RTX 2080", storage: "170 GB SSD" }
    },
    reviews: [
      { author: "IfritClive", rating: 5, comment: "Eikon vs Eikon boss battles are the most spectacle-filled fights in video game history!" },
      { author: "BahamutFlare", rating: 5, comment: "Masayoshi Soken's musical score is an absolute triumph." }
    ]
  },
  {
    id: "persona-5-royal",
    title: "Persona 5 Royal",
    price: 59.99,
    discount: 60,
    rating: 4.9,
    genre: "RPG",
    developer: "ATLUS",
    releaseDate: "Oct 21, 2022",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
    tagline: "Wear the mask. Reveal your truth. Prepare for the award-winning RPG experience.",
    description: "Don the mask of Joker and join the Phantom Thieves of Hearts as they stage grand heists, infiltrate the minds of the corrupt, and make them change their ways! Prepare for the award-winning RPG experience in this definitive edition.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i7-4790, 3.4 GHz | AMD FX-8350, 4.2 GHz", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 650 Ti (2 GB) | AMD Radeon R7 360 (2 GB)", storage: "41 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-4790, 3.4 GHz | AMD FX-8350, 4.2 GHz", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 760 (2 GB) | AMD Radeon HD 7870 (2 GB)", storage: "41 GB SSD" }
    },
    reviews: [
      { author: "JokerLeader", rating: 5, comment: "Unbeatable style, jazz soundtrack, memorable confidants, and 120+ hours of perfection." },
      { author: "MorganaCat", rating: 5, comment: "You'll never see it coming! Absolute classic JRPG." }
    ]
  },
  {
    id: "persona-3-reload",
    title: "Persona 3 Reload",
    price: 69.99,
    discount: 35,
    rating: 4.8,
    genre: "RPG",
    developer: "ATLUS",
    releaseDate: "Feb 2, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
    tagline: "Step into the shoes of a transfer student thrust into an unexpected fate when entering the 'Dark Hour'.",
    description: "Step into the shoes of a transfer student thrust into an unexpected fate when entering the hour 'hidden' between one day and the next. Awaken an incredible power and chase the mysteries of the Dark Hour, fight for your friends, and leave a mark on their memories forever.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Core i5-2300, 2.8 GHz or AMD FX-4350, 4.2 GHz", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 650 Ti, 2 GB or AMD Radeon HD 7850, 2 GB", storage: "30 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i7-4790, 3.4 GHz or AMD Ryzen 5 1600, 3.2 GHz", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1650, 4 GB or AMD Radeon R9 290X, 4 GB", storage: "30 GB SSD" }
    },
    reviews: [
      { author: "SEESMember", rating: 5, comment: "Tartarus remake and soundtrack overhaul make this the definitive P3 experience." },
      { author: "AegisFan", rating: 5, comment: "Heartbreaking and profoundly beautiful narrative." }
    ]
  },
  {
    id: "metaphor-refantazio",
    title: "Metaphor: ReFantazio",
    price: 69.99,
    discount: 10,
    rating: 4.9,
    genre: "RPG",
    developer: "Studio Zero / ATLUS",
    releaseDate: "Oct 11, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2626480/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2626480/header.jpg",
    tagline: "From the creators of Persona 3, 4, and 5 comes a grand fantasy RPG adventure.",
    description: "From the creative minds behind Persona 3, 4, and 5 comes Metaphor: ReFantazio, a unique fantasy world where your protagonist will journey alongside his fairy companion, Gallica, to lift the curse from the kingdom’s lost prince.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2626480/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-6600 / AMD Ryzen 5 1500X", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 750 Ti / AMD Radeon R7 360", storage: "93 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-9700 / AMD Ryzen 7 3700X", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 980 / AMD Radeon RX Vega 56", storage: "93 GB SSD" }
    },
    reviews: [
      { author: "FantasyTraveler", rating: 5, comment: "The Gauntlet Runner travel and Archetype system are revolutionary." },
      { author: "MegatenVeteran", rating: 5, comment: "Katsura Hashino and Shigenori Soejima at their absolute creative peak." }
    ]
  },
  {
    id: "starfield",
    title: "Starfield",
    price: 69.99,
    discount: 33,
    rating: 4.6,
    genre: "RPG",
    developer: "Bethesda Game Studios",
    releaseDate: "Sep 6, 2023",
    platforms: ["PC", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg",
    tagline: "Explore the Settled Systems. In this next generation RPG set amongst the stars.",
    description: "Starfield is the first new universe in 25 years from Bethesda Game Studios, the award-winning creators of The Elder Scrolls V: Skyrim and Fallout 4. In this next generation role-playing game set amongst the stars, create any character you want and explore with unparalleled freedom.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 version 21H1 (10.0.19043)", cpu: "AMD Ryzen 5 2600X, Intel Core i7-6800K", ram: "16 GB RAM", gpu: "AMD Radeon RX 5700, NVIDIA GeForce GTX 1070 Ti", storage: "125 GB SSD required" },
      recommended: { os: "Windows 10/11 with updates", cpu: "AMD Ryzen 5 3600X, Intel i5-10600K", ram: "16 GB RAM", gpu: "AMD Radeon RX 6800 XT, NVIDIA GeForce RTX 2080", storage: "125 GB SSD required" }
    },
    reviews: [
      { author: "ConstellationCaptain", rating: 5, comment: "Spaceship building and planet scanning provide hundreds of hours of fun." },
      { author: "VascoBot", rating: 4, comment: "Shattered Space expansion added terrific dark horror sci-fi lore." }
    ]
  },
  {
    id: "skyrim-special-edition",
    title: "The Elder Scrolls V: Skyrim Special Edition",
    price: 39.99,
    discount: 75,
    rating: 4.9,
    genre: "RPG",
    developer: "Bethesda Game Studios",
    releaseDate: "Oct 27, 2016",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
    tagline: "Winner of more than 200 Game of the Year Awards, Skyrim Special Edition brings the epic fantasy to life.",
    description: "Winner of more than 200 Game of the Year Awards, Skyrim Special Edition brings the epic fantasy to life in stunning detail. The Special Edition includes the critically acclaimed game and add-ons with all-new features like remastered art and effects, volumetric god rays, dynamic depth of field.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7/8.1/10 (64-bit Version)", cpu: "Intel i5-750/AMD Phenom II X4-945", ram: "8 GB RAM", gpu: "NVIDIA GTX 470 1GB /AMD HD 7870 2GB", storage: "12 GB space" },
      recommended: { os: "Windows 7/8.1/10 (64-bit Version)", cpu: "Intel i5-2400/AMD FX-8320", ram: "8 GB RAM", gpu: "NVIDIA GTX 780 3GB /AMD R9 290 4GB", storage: "12 GB SSD" }
    },
    reviews: [
      { author: "Dovahkiin", rating: 5, comment: "I took an arrow in the knee... and kept playing for 1000 hours!" },
      { author: "ModderKing", rating: 5, comment: "Endless mods and replayability. Timeless masterpiece." }
    ]
  },
  {
    id: "fallout-4",
    title: "Fallout 4: Game of the Year Edition",
    price: 39.99,
    discount: 60,
    rating: 4.8,
    genre: "RPG",
    developer: "Bethesda Game Studios",
    releaseDate: "Nov 9, 2015",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    tagline: "Welcome Home. As the sole survivor of Vault 111, you enter a world destroyed by nuclear war.",
    description: "Bethesda Game Studios, the award-winning creators of Fallout 3 and The Elder Scrolls V: Skyrim, welcome you to the world of Fallout 4 – their most ambitious game ever, and the next generation of open-world gaming. As the sole survivor of Vault 111, you enter a world destroyed by nuclear war.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7/8/10 (64-bit OS required)", cpu: "Intel Core i5-2300 2.8 GHz/AMD Phenom II X4 945 3.0 GHz", ram: "8 GB RAM", gpu: "NVIDIA GTX 550 Ti 2GB/AMD Radeon HD 7870 2GB", storage: "30 GB space" },
      recommended: { os: "Windows 7/8/10 (64-bit OS required)", cpu: "Intel Core i7 4790 3.6 GHz/AMD FX-9590 4.7 GHz", ram: "8 GB RAM", gpu: "NVIDIA GTX 780 3GB/AMD Radeon R9 290X 4GB", storage: "30 GB space" }
    },
    reviews: [
      { author: "SoleSurvivor", rating: 5, comment: "Settlement building and weapon crafting are endlessly fun." },
      { author: "DogmeatBuddy", rating: 5, comment: "Post-apocalyptic Boston wasteland has phenomenal atmosphere." }
    ]
  },
  {
    id: "diablo-iv",
    title: "Diablo® IV",
    price: 49.99,
    discount: 40,
    rating: 4.7,
    genre: "RPG",
    developer: "Blizzard Entertainment, Inc.",
    releaseDate: "Jun 5, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg",
    tagline: "Abandon all hope. Join the battle for Sanctuary against Lilith.",
    description: "Diablo® IV is the next-gen action RPG experience with endless evil to slaughter, countless abilities to master, nightmarish Dungeons, and legendary loot. Embark on the campaign solo or with friends, meeting memorable characters through beautifully dark settings.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg"
    ],
    specs: {
      minimum: { os: "64-bit Windows 10 version 1909 or newer", cpu: "Intel® Core™ i5-2500K or AMD™ FX-8350", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 660 or AMD Radeon™ R9 280", storage: "90 GB SSD" },
      recommended: { os: "64-bit Windows 10/11", cpu: "Intel® Core™ i5-4670K or AMD Ryzen™ 1300X", ram: "16 GB RAM", gpu: "NVIDIA® GeForce® GTX 970 or AMD Radeon™ RX 470", storage: "90 GB SSD" }
    },
    reviews: [
      { author: "NecroLord", rating: 5, comment: "Vessel of Hatred expansion and Spiritborn class are incredible!" },
      { author: "LootLover", rating: 4, comment: "Crisp hack-and-slash combat with glorious gothic art style." }
    ]
  },
  {
    id: "dragons-dogma-2",
    title: "Dragon's Dogma 2",
    price: 69.99,
    discount: 40,
    rating: 4.7,
    genre: "RPG",
    developer: "CAPCOM Co., Ltd.",
    releaseDate: "Mar 21, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2054970/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2054970/header.jpg",
    tagline: "Dragon’s Dogma 2 is a single player, narrative driven action-RPG series that challenges the players.",
    description: "Dragon’s Dogma is a single player, narrative driven action-RPG series that challenges the players to choose their own experience – from the appearance of their Arisen, their vocation, their party, how to approach different situations and more.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2054970/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64 bit)/Windows 11 (64 bit)", cpu: "Intel Core i5 10600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1070 / AMD Radeon RX 5500 XT 8GB", storage: "100 GB space" },
      recommended: { os: "Windows 10/11 (64 bit)", cpu: "Intel Core i7-10700 / AMD Ryzen 7 3700X", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 2080 / AMD Radeon RX 6700", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "ArisenHero", rating: 5, comment: "Climbing on griffins and cyclopes mid-fight is exhilarating!" },
      { author: "PawnCompanion", rating: 4, comment: "The emergent physics and world reactivity are unmatched." }
    ]
  },
  {
    id: "monster-hunter-wilds",
    title: "Monster Hunter Wilds",
    price: 69.99,
    discount: 0,
    rating: 4.9,
    genre: "Action",
    developer: "CAPCOM Co., Ltd.",
    releaseDate: "Feb 28, 2025",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
    tagline: "The unbridled force of nature runs wild. Hunt in a dynamic, living ecosystem.",
    description: "The unbridled force of nature runs wild and relentless, with environments transforming drastically from one moment to the next. This is a story of monsters and humans and their struggles to live in harmony in a world of duality.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64-bit Required)", cpu: "Intel Core i5-10600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1660 Super / AMD Radeon RX 5600 XT", storage: "140 GB SSD" },
      recommended: { os: "Windows 11 (64-bit Required)", cpu: "Intel Core i5-11600K / AMD Ryzen 5 5600X", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 4060 Ti / AMD Radeon RX 6700 XT", storage: "140 GB SSD" }
    },
    reviews: [
      { author: "SeikretRider", rating: 5, comment: "Seamless transitions and weather storms make every hunt epic!" },
      { author: "GreatSwordUser", rating: 5, comment: "Focus Mode weapon combat feels so deep and satisfying." }
    ]
  },
  {
    id: "monster-hunter-world",
    title: "Monster Hunter: World",
    price: 29.99,
    discount: 67,
    rating: 4.8,
    genre: "Action",
    developer: "CAPCOM Co., Ltd.",
    releaseDate: "Aug 9, 2018",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
    tagline: "Welcome to a new world! Take on the role of a hunter and slay ferocious monsters.",
    description: "Welcome to a new world! In Monster Hunter: World, enjoy the ultimate hunting experience, using everything at your disposal to hunt monsters in a new world teeming with surprises and excitement.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg"
    ],
    specs: {
      minimum: { os: "WINDOWS® 10 (64-bit required)", cpu: "Intel® Core™ i5-4460, 3.20GHz or AMD FX™-6300", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 760 or AMD Radeon™ R7 260x", storage: "48 GB space" },
      recommended: { os: "WINDOWS® 10/11 (64-bit required)", cpu: "Intel® Core™ i7 3770 3.4GHz or AMD FX™-8350 4.0 Ghz", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 1060 (VRAM 3GB) or AMD Radeon™ RX 570", storage: "48 GB SSD" }
    },
    reviews: [
      { author: "IceborneMaster", rating: 5, comment: "One of the most rewarding progression systems ever made." },
      { author: "HuntingHornMain", rating: 5, comment: "Co-op hunting with a 4-player squad is pure joy." }
    ]
  },
  {
    id: "horizon-zero-dawn",
    title: "Horizon Zero Dawn™ Remastered",
    price: 49.99,
    discount: 20,
    rating: 4.8,
    genre: "Action",
    developer: "Guerrilla, Nixxes",
    releaseDate: "Oct 31, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg",
    tagline: "Experience Aloy’s legendary quest to unravel the mysteries of a future Earth ruled by Machines.",
    description: "Experience Aloy’s legendary quest to unravel the mysteries of a future Earth ruled by Machines. Use devastating tactical attacks against your prey and explore a majestic open world in this award-winning action RPG!",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-8100 / AMD Ryzen 3 1300X", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1650 4GB / AMD Radeon RX 5500 XT 4GB", storage: "135 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-8600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 3060 / AMD Radeon RX 5700", storage: "135 GB SSD" }
    },
    reviews: [
      { author: "AloySeeker", rating: 5, comment: "Dismantling robotic Thunderjaws with precision arrows is sensational." },
      { author: "HorizonFan", rating: 5, comment: "Remastered visuals and motion capture are jaw-dropping." }
    ]
  },
  {
    id: "horizon-forbidden-west",
    title: "Horizon Forbidden West™ Complete Edition",
    price: 59.99,
    discount: 20,
    rating: 4.9,
    genre: "Action",
    developer: "Guerrilla, Nixxes",
    releaseDate: "Mar 21, 2024",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg",
    tagline: "Explore distant lands, fight bigger and more awe-inspiring machines in the Forbidden West.",
    description: "Join Aloy as she braves a majestic but dangerous new frontier that conceals mysterious new threats. This Complete Edition allows you to enjoy the critically acclaimed Horizon Forbidden West in its entirety with bonus content, including the Burning Shores story expansion.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i3-8100 / AMD Ryzen 3 1300X", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1650 4GB / AMD Radeon RX 5500XT 4GB", storage: "150 GB SSD" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-8600 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA GeForce RTX 3060 / AMD Radeon RX 5700", storage: "150 GB SSD" }
    },
    reviews: [
      { author: "WestExplorer", rating: 5, comment: "Underwater exploration and the Burning Shores volcano fights are mindblowing." },
      { author: "NoraBrave", rating: 5, comment: "One of the best looking PC ports ever made." }
    ]
  },
  {
    id: "uncharted-legacy-of-thieves",
    title: "UNCHARTED™: Legacy of Thieves Collection",
    price: 49.99,
    discount: 50,
    rating: 4.8,
    genre: "Adventure",
    developer: "Naughty Dog LLC, Iron Galaxy",
    releaseDate: "Oct 19, 2022",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1659420/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1659420/header.jpg",
    tagline: "Seek your fortune and leave your mark on the map in UNCHARTED: Legacy of Thieves Collection.",
    description: "Play as Nathan Drake and Chloe Frazer in their own standalone adventures as they confront their pasts and forge their own legacies. This game includes the critically acclaimed single-player globe-trotting journeys from both UNCHARTED 4: A Thief’s End and UNCHARTED: The Lost Legacy.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1659420/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel i5-4330, AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVIDIA GTX 960 (4 GB), AMD R9 290X (4 GB)", storage: "126 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i7-4770, AMD Ryzen 5 1500X", ram: "16 GB RAM", gpu: "NVIDIA GTX 1060 (6 GB), AMD RX 570 (4 GB)", storage: "126 GB SSD" }
    },
    reviews: [
      { author: "NathanDrake", rating: 5, comment: "The Madagascar 4x4 chase sequence is unmatched cinema!" },
      { author: "TreasureHunter", rating: 5, comment: "Charming characters, witty banter, and pulse-pounding set pieces." }
    ]
  },
  {
    id: "batman-arkham-knight",
    title: "Batman™: Arkham Knight",
    price: 19.99,
    discount: 75,
    rating: 4.8,
    genre: "Action",
    developer: "Rocksteady Studios",
    releaseDate: "Jun 23, 2015",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg",
    tagline: "Be the Batman in the epic conclusion to the Arkham trilogy.",
    description: "Batman: Arkham Knight brings the award-winning Arkham trilogy from Rocksteady Studios to its epic conclusion. In this explosive finale, Batman faces the ultimate threat against the city that he is sworn to protect, as Scarecrow returns to unite the super criminals of Gotham.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg"
    ],
    specs: {
      minimum: { os: "Win 7 SP1, Win 8.1 (64-bit Operating System Required)", cpu: "Intel Core i5-750, 2.67 GHz | AMD Phenom II X4 965, 3.4 GHz", ram: "6 GB RAM", gpu: "Graphics: NVIDIA GeForce GTX 660 (2 GB Memory Minimum)", storage: "45 GB space" },
      recommended: { os: "Win 7 SP1, Win 8.1 (64-bit Operating System Required)", cpu: "Intel Core i7-3770, 3.4 GHz | AMD FX-8350, 4.0 GHz", ram: "8 GB RAM", gpu: "Graphics: NVIDIA GeForce GTX 760 - 3 GB", storage: "55 GB space" }
    },
    reviews: [
      { author: "DarkKnight", rating: 5, comment: "Still the greatest superhero combat system and Gotham atmosphere ever built." },
      { author: "BatmobileDriver", rating: 5, comment: "Ejecting out of the Batmobile into a glide across Gotham is pure joy." }
    ]
  },
  {
    id: "death-stranding-directors-cut",
    title: "DEATH STRANDING DIRECTOR'S CUT",
    price: 39.99,
    discount: 50,
    rating: 4.8,
    genre: "Adventure",
    developer: "KOJIMA PRODUCTIONS",
    releaseDate: "Mar 30, 2022",
    platforms: ["PC", "PS5"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg",
    tagline: "From legendary game creator Hideo Kojima comes a genre-defying experience.",
    description: "From legendary game creator Hideo Kojima comes a genre-defying experience, now expanded in this definitive DIRECTOR’S CUT. As Sam Bridges, your mission is to deliver hope to humanity by connecting the last survivors of a decimated America.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg"
    ],
    specs: {
      minimum: { os: "WINDOWS® 10 (64-BIT Required)", cpu: "Intel® Core™ i5-3470 or AMD Ryzen™ 3 1200", ram: "8 GB RAM", gpu: "GeForce GTX 1050 4 GB or AMD Radeon™ RX 560 4 GB", storage: "80 GB space" },
      recommended: { os: "WINDOWS® 10/11 (64-BIT Required)", cpu: "Intel™ Core i7-3770 or AMD Ryzen™ 5 1600", ram: "8 GB RAM", gpu: "GeForce GTX 1060 6 GB or AMD Radeon™ RX 590", storage: "80 GB SSD" }
    },
    reviews: [
      { author: "PorterSam", rating: 5, comment: "Hypnotic, meditative, visually astounding, and profoundly moving." },
      { author: "KojimaGenius", rating: 5, comment: "Building zipline networks and roads with other players is brilliant asynchronous multiplayer." }
    ]
  },
  {
    id: "control-ultimate-edition",
    title: "Control Ultimate Edition",
    price: 39.99,
    discount: 75,
    rating: 4.8,
    genre: "Action",
    developer: "Remedy Entertainment",
    releaseDate: "Aug 27, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
    tagline: "Winner of over 80 awards, Control is a visually stunning third-person action-adventure.",
    description: "Winner of over 80 awards, Control is a visually stunning third-person action-adventure that will keep you on the edge of your seat. Blending open-ended environments with the signature world-building and storytelling of developer Remedy Entertainment.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7, 64-bit", cpu: "Intel Core i5-4690 / AMD FX 4350", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 780 / AMD Radeon R9 280X", storage: "42 GB space" },
      recommended: { os: "Windows 10/11, 64-bit", cpu: "Intel Core i5-7600K / AMD Ryzen 5 1600X", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1060 / AMD Radeon RX 580", storage: "42 GB SSD" }
    },
    reviews: [
      { author: "FBCDirector", rating: 5, comment: "Telekinetic combat throwing forklift trucks across the Oldest House is pure magic." },
      { author: "AshtrayMaze", rating: 5, comment: "The Ashtray Maze level is one of the coolest sequences in gaming history!" }
    ]
  },
  {
    id: "ea-sports-fc-25",
    title: "EA SPORTS FC™ 25",
    price: 69.99,
    discount: 30,
    rating: 4.6,
    genre: "Sports",
    developer: "EA Canada & EA Romania",
    releaseDate: "Sep 27, 2024",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg",
    tagline: "Club together in EA SPORTS FC™ 25 with 5v5 Rush and tactical FC IQ overhaul.",
    description: "EA SPORTS FC™ 25 gives you more ways to win for the club. Team up with friends in your favourite modes with the new 5v5 Rush, and manage your club to victory as FC IQ delivers more tactical control than ever before.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 - 64-Bit", cpu: "AMD Ryzen 5 1600 or Intel Core i5 6600k", ram: "8 GB RAM", gpu: "AMD Radeon RX 570 or NVIDIA GeForce GTX 1050 Ti", storage: "100 GB space" },
      recommended: { os: "Windows 10/11 - 64-Bit", cpu: "AMD Ryzen 7 2700X or Intel Core i7 6700", ram: "12 GB RAM", gpu: "AMD Radeon RX 5600 XT or NVIDIA GeForce GTX 1660", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "FUTChampion", rating: 5, comment: "Rush 5v5 mode is the freshest multiplayer addition in years!" },
      { author: "CareerModeBoss", rating: 4, comment: "Tactical positioning and player roles feel very authentic." }
    ]
  },
  {
    id: "nba-2k25",
    title: "NBA 2K25",
    price: 69.99,
    discount: 35,
    rating: 4.5,
    genre: "Sports",
    developer: "Visual Concepts",
    releaseDate: "Sep 6, 2024",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2878980/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2878980/header.jpg",
    tagline: "Stack wins, raise banners, and make history in NBA 2K25 with ProPLAY™ technology.",
    description: "Powered by ProPLAY™, experience ultimate control of how you play with enhanced gameplay authenticity. Define your legacy in MyCAREER, MyTEAM, MyNBA, and The W. Express your personality with a wide array of customization.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2878980/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-Bit", cpu: "Intel® Core™ i3-9100 or AMD Ryzen™ 3 1200", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 960 (4 GB) or AMD Radeon™ RX 570 (4 GB)", storage: "150 GB SSD" },
      recommended: { os: "Windows 10/11 64-Bit", cpu: "Intel® Core™ i5-10600 or AMD Ryzen™ 5 3600X", ram: "16 GB RAM", gpu: "NVIDIA® GeForce® RTX 2070 (8 GB) or AMD Radeon™ RX 5700 XT (8 GB)", storage: "150 GB SSD" }
    },
    reviews: [
      { author: "Baller23", rating: 5, comment: "Next-gen engine on PC finally! ProPLAY animations look hyper-realistic." },
      { author: "HoopsFan", rating: 4, comment: "Dribble moves and shot timing feel sharp." }
    ]
  },
  {
    id: "wwe-2k24",
    title: "WWE 2K24",
    price: 59.99,
    discount: 50,
    rating: 4.7,
    genre: "Sports",
    developer: "Visual Concepts",
    releaseDate: "Mar 8, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2315690/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2315690/header.jpg",
    tagline: "Celebrate 40 Years of WrestleMania in WWE 2K24 with captivating match types and rosters.",
    description: "Forty years of WrestleMania, featuring iconic Superstars past and present, playable across a variety of match types in WWE 2K24. Experience a gripping retelling of WrestleMania’s greatest moments in 2K Showcase of the Immortals.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2315690/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-3550 / AMD FX 8150", ram: "8 GB RAM", gpu: "GeForce GTX 1060 / Radeon RX 480", storage: "90 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i7-4790 / AMD FX 8350", ram: "16 GB RAM", gpu: "GeForce GTX 1070 / Radeon RX 5600 XT", storage: "90 GB SSD" }
    },
    reviews: [
      { author: "WrestleFan", rating: 5, comment: "Special Guest Referee and Ambulance matches are absolute chaotic gold." },
      { author: "UndertakerTribute", rating: 5, comment: "Best WWE game in a decade without question." }
    ]
  },
  {
    id: "f1-24",
    title: "F1® 24",
    price: 69.99,
    discount: 50,
    rating: 4.6,
    genre: "Racing",
    developer: "Codemasters",
    releaseDate: "May 31, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2488620/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2488620/header.jpg",
    tagline: "Be One of the 20 with EA SPORTS™ F1® 24, the official video game of the 2024 FIA F1 Championship.",
    description: "Unleash your champion in pursuit of a legacy-defining F1® Career, the mode’s first major update since 2016. Drive like the greatest with EA SPORTS Dynamic Handling and feel at one with the car like never before.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2488620/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit (Version 21H1 or higher)", cpu: "Intel Core i3-2130 | Core i5-9600k (VR) or AMD FX 4300 | Ryzen 5 2600X (VR)", ram: "8 GB RAM", gpu: "NVIDIA GTX 1060 (6GB) | GTX 1660Ti (VR) or AMD RX 480 (8GB)", storage: "100 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5 9600k or AMD Ryzen 5 2600X", ram: "16 GB RAM", gpu: "NVIDIA RTX 2070 (+VR) or AMD RX 6600XT", storage: "100 GB SSD" }
    },
    reviews: [
      { author: "F1SimRacer", rating: 5, comment: "Tire temperature physics and wet weather handling are incredible." },
      { author: "MonacoMaster", rating: 4, comment: "Overhauled career mode offers deep immersion." }
    ]
  },
  {
    id: "need-for-speed-unbound",
    title: "Need for Speed™ Unbound",
    price: 69.99,
    discount: 85,
    rating: 4.6,
    genre: "Racing",
    developer: "Criterion Games",
    releaseDate: "Dec 2, 2022",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg",
    tagline: "Tear up the streets with style in Need for Speed™ Unbound.",
    description: "Race against time, outsmart the cops, and take on weekly qualifiers to reach The Grand, Lakeshore’s ultimate street racing challenge. Pack your garage with precision-tuned, custom rides and light up the streets with your style.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Ryzen 5 2600, Core i5-8600", ram: "8 GB RAM", gpu: "RX 570, GTX 1050 Ti", storage: "50 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Ryzen 5 3600, Core i7-8700", ram: "16 GB RAM", gpu: "Radeon RX 5700 (8GB), GeForce RTX 2070 (8GB)", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "StreetRacer", rating: 5, comment: "The blend of realistic cars with anime/graffiti VFX is so fresh!" },
      { author: "TurboTuner", rating: 4, comment: "High stakes cop chases make winning feel great." }
    ]
  },
  {
    id: "assetto-corsa-competizione",
    title: "Assetto Corsa Competizione",
    price: 39.99,
    discount: 70,
    rating: 4.8,
    genre: "Racing",
    developer: "Kunos Simulazioni",
    releaseDate: "May 29, 2019",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/805550/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/805550/header.jpg",
    tagline: "The official GT World Challenge videogame. Pure hardcore sim racing.",
    description: "Assetto Corsa Competizione is the new official GT World Challenge videogame. Thanks to the extraordinary quality of simulation, the game will allow you to experience the real atmosphere of the FIA GT3 homologated championship, competing against official drivers, teams, cars and circuits.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/805550/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-4460 or AMD FX-8120", ram: "4 GB RAM", gpu: "GeForce GTX 460 2GB, Radeon HD 7770", storage: "50 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-8600K or AMD Ryzen 5 2600X", ram: "16 GB RAM", gpu: "GeForce GTX 1070 8 GB, Radeon RX 580 8GB", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "SimRacerGT", rating: 5, comment: "Force feedback on direct drive wheels is the most realistic in the industry." },
      { author: "SpaFrancorchamps", rating: 5, comment: "Laser-scanned tracks and tire pressure simulation are perfection." }
    ]
  },
  {
    id: "ms-flight-simulator-2024",
    title: "Microsoft Flight Simulator 2024",
    price: 69.99,
    discount: 0,
    rating: 4.8,
    genre: "Simulation",
    developer: "Asobo Studio",
    releaseDate: "Nov 19, 2024",
    platforms: ["PC", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2537590/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2537590/header.jpg",
    tagline: "Pursue your dream of an aviation career in Microsoft Flight Simulator 2024.",
    description: "Explore the world with our largest fleet of aircraft as you take simulation to new heights while pursuing your aviation career within Microsoft Flight Simulator 2024. Featuring commercial aviation, medevac, search and rescue, aerial firefighting, and unlimited flight exploration.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2537590/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 with latest updates", cpu: "AMD Ryzen 5 2600X or Intel Core i7-6800K", ram: "16 GB RAM", gpu: "Radeon RX 5700 or GeForce GTX 970", storage: "50 GB SSD" },
      recommended: { os: "Windows 11 with latest updates", cpu: "AMD Ryzen 7 2700X or Intel Core i7-10700K", ram: "32 GB RAM", gpu: "Radeon RX 6700 XT or GeForce RTX 2080", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "CaptainAviator", rating: 5, comment: "The digital twin of planet Earth with career missions is mindblowing!" },
      { author: "CloudPilot", rating: 5, comment: "Aerodynamics physics and volumetric cloud rendering look photorealistic." }
    ]
  },
  {
    id: "euro-truck-simulator-2",
    title: "Euro Truck Simulator 2",
    price: 19.99,
    discount: 75,
    rating: 4.9,
    genre: "Simulation",
    developer: "SCS Software",
    releaseDate: "Oct 18, 2012",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
    tagline: "Travel across Europe as king of the road, a trucker who delivers important cargo across impressive distances.",
    description: "Travel across Europe as king of the road, a trucker who delivers important cargo across impressive distances! With dozens of cities to explore from the UK, Belgium, Germany, Italy, the Netherlands, Poland, and many more, your endurance, skill and speed will all be pushed to their limits.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7", cpu: "Intel Core i5-6400 or AMD Ryzen 3 1200 or similar", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 660 or AMD Radeon RX 460 or Intel HD 630 (2GB VRAM)", storage: "25 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5-9600 or AMD Ryzen 5 3600 or similar", ram: "12 GB RAM", gpu: "NVIDIA GeForce GTX 1660 or AMD Radeon RX 590 (2GB VRAM)", storage: "25 GB SSD" }
    },
    reviews: [
      { author: "HighwayCruiser", rating: 5, comment: "Listening to local radio while driving across scenic European rain is ultimate relaxation." },
      { author: "ConvoyDriver", rating: 5, comment: "1000+ hours and still relaxing every single weekend." }
    ]
  },
  {
    id: "farming-simulator-25",
    title: "Farming Simulator 25",
    price: 49.99,
    discount: 10,
    rating: 4.7,
    genre: "Simulation",
    developer: "Giants Software",
    releaseDate: "Nov 12, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2300320/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2300320/header.jpg",
    tagline: "Farming Simulator 25 floods the fields with a host of new machines, gameplay features, visual upgrades.",
    description: "Farming Simulator 25 floods the fields with a host of new machines, gameplay features, visual upgrades and even fresh water to grow rice – adding even more agricultural depth and diversity to the family-friendly series.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2300320/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64bit", cpu: "Intel Core i5-6400, AMD Ryzen 5 1400, or better", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 1050Ti, AMD Radeon RX 470 graphics card or better", storage: "45 GB space" },
      recommended: { os: "Windows 10/11 64bit", cpu: "Intel Core i7-10700, AMD Ryzen 7 3800X, or better", ram: "16 GB RAM", gpu: "Nvidia GeForce RTX 2070, AMD Radeon RX 5700 XT, Intel Arc A770", storage: "45 GB SSD" }
    },
    reviews: [
      { author: "HarvesterKing", rating: 5, comment: "Deformation ground physics and water buffalo farming are awesome!" },
      { author: "TractorDriver", rating: 5, comment: "Deep management and gorgeous machinery models." }
    ]
  },
  {
    id: "the-sims-4",
    title: "The Sims™ 4",
    price: 0.00,
    discount: 0,
    rating: 4.7,
    genre: "Simulation",
    developer: "Maxis",
    releaseDate: "Sep 2, 2014",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
    tagline: "Play with life and discover the possibilities. Unleash your imagination.",
    description: "Unleash your imagination and create a unique world of Sims that’s an expression of you! Explore and customize every detail from Sims to homes, and much more. Choose how Sims look, act, and dress, then decide how they’ll live out each day.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg"
    ],
    specs: {
      minimum: { os: "64 Bit Required. Windows 10", cpu: "3.3 GHz Intel Core i3-3220 (2 cores, 4 threads), AMD Ryzen 3 1200 3.1 GHz", ram: "4 GB RAM", gpu: "128 MB of Video RAM and support for Pixel Shader 3.0", storage: "26 GB space" },
      recommended: { os: "64 Bit Windows 10/11", cpu: "Intel core i5 (4 cores), AMD Ryzen 5 or better", ram: "8 GB RAM", gpu: "NVIDIA GTX 650, AMD Radeon HD 7750, or better", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "SimmerLife", rating: 5, comment: "Building dream architectural mansions is endlessly creative." },
      { author: "SulSul", rating: 5, comment: "Dag dag! The storytelling possibilities are infinite." }
    ]
  },
  {
    id: "cities-skylines-2",
    title: "Cities: Skylines II",
    price: 49.99,
    discount: 20,
    rating: 4.5,
    genre: "Simulation",
    developer: "Colossal Order Ltd.",
    releaseDate: "Oct 24, 2023",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/949230/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/949230/header.jpg",
    tagline: "Raise a city from the ground up and transform it into a thriving metropolis.",
    description: "Raise a city from the ground up and transform it into a thriving metropolis that only you can imagine. You've never built on this scale. With deep simulation and a living economy, Cities: Skylines II delivers world-building without limits.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/949230/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 10 Home 64 Bit", cpu: "Intel® Core™ i7-6700K | AMD® Ryzen™ 5 2600X", ram: "8 GB RAM", gpu: "Nvidia® GeForce™ GTX 970 (4 GB) | AMD® Radeon™ RX 480 (8 GB)", storage: "60 GB space" },
      recommended: { os: "Windows® 10 Home 64 Bit | Windows® 11", cpu: "Intel® Core™ i5-12600K | AMD® Ryzen™ 7 5800X", ram: "16 GB RAM", gpu: "Nvidia® GeForce™ RTX 3080 (10 GB) | AMD® Radeon™ RX 6800 XT (16 GB)", storage: "60 GB SSD" }
    },
    reviews: [
      { author: "UrbanPlanner", rating: 5, comment: "Road networking and zoning options are unmatched in scale." },
      { author: "TrafficManager", rating: 4, comment: "Building complex roundabouts and highways is super satisfying." }
    ]
  },
  {
    id: "manor-lords",
    title: "Manor Lords",
    price: 39.99,
    discount: 25,
    rating: 4.8,
    genre: "Strategy",
    developer: "Slavic Magic",
    releaseDate: "Apr 26, 2024",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1363080/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1363080/header.jpg",
    tagline: "Manor Lords is a medieval strategy game featuring in-depth city building and tactical battles.",
    description: "Manor Lords is a medieval strategy game featuring in-depth city building, large-scale tactical battles, and complex economic and social simulations. Rule your lands as a medieval lord – the seasons pass, the weather changes, and cities rise and fall.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1363080/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 10 (64-bit)", cpu: "Intel® Core™ i5-4670 (quad-core) / AMD® FX-FX-4350", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 1050 (2 GB) / AMD® Radeon™ RX-460", storage: "15 GB space" },
      recommended: { os: "Windows® 10 (64-bit)", cpu: "Intel® Core™ i5-7600 (quad-core) / AMD® Ryzen™ 3 2200G", ram: "12 GB RAM", gpu: "NVIDIA® GeForce® GTX 1060 (6 GB) / AMD® Radeon™ RX 580", storage: "15 GB SSD" }
    },
    reviews: [
      { author: "MedievalLord", rating: 5, comment: "Gridless organic building makes villages look naturally stunning!" },
      { author: "SlavicStrategist", rating: 5, comment: "Solo developer achieved what AAA studios couldn't." }
    ]
  },
  {
    id: "civilization-vii",
    title: "Sid Meier’s Civilization® VII",
    price: 69.99,
    discount: 0,
    rating: 4.8,
    genre: "Strategy",
    developer: "Firaxis Games",
    releaseDate: "Feb 11, 2025",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
    tagline: "Rule as one of history's visionary leaders and build an empire to stand the test of time.",
    description: "The award-winning strategy game franchise returns with a revolutionary new chapter. Sid Meier’s Civilization® VII empowers you to build the greatest empire the world has ever known! Guide your empire through distinct Ages of human history.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5-4690 / AMD Ryzen 3 1200", ram: "8 GB RAM", gpu: "NVIDIA GTX 1060 / AMD RX 580", storage: "20 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-8700 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 / AMD RX 6600", storage: "20 GB SSD" }
    },
    reviews: [
      { author: "OneMoreTurn", rating: 5, comment: "Just one more turn syndrome is back stronger than ever." },
      { author: "CivVeteran", rating: 5, comment: "Ages progression and leader diplomacy systems are brilliant." }
    ]
  },
  {
    id: "age-of-empires-4",
    title: "Age of Empires IV: Anniversary Edition",
    price: 39.99,
    discount: 50,
    rating: 4.8,
    genre: "Strategy",
    developer: "Relic Entertainment, World's Edge",
    releaseDate: "Oct 28, 2021",
    platforms: ["PC", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg",
    tagline: "One of the most beloved real-time strategy games returns to glory with Age of Empires IV.",
    description: "One of the most beloved real-time strategy games returns to glory with Age of Empires IV, putting you at the center of epic historical battles that shaped the world. Featuring both familiar and innovative new ways to expand your empire.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64bit", cpu: "Intel Core i5-6300U or AMD Ryzen 5 2400G", ram: "8 GB RAM", gpu: "Intel HD 520 or AMD Radeon RX Vega 11", storage: "50 GB space" },
      recommended: { os: "Windows 10/11 64bit", cpu: "3.6GHz 6-core (Intel i5-9600K or AMD Ryzen 5 3600)", ram: "16 GB RAM", gpu: "Nvidia GeForce GTX 980 or AMD Radeon RX 5600 XT", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "WololoPriest", rating: 5, comment: "Documentary style campaigns with real-life historical footage are genius." },
      { author: "RTSMaster", rating: 5, comment: "Asymmetrical civilization mechanics keep matches fresh." }
    ]
  },
  {
    id: "frostpunk-2",
    title: "Frostpunk 2",
    price: 44.99,
    discount: 15,
    rating: 4.8,
    genre: "Strategy",
    developer: "11 bit studios",
    releaseDate: "Sep 20, 2024",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1601580/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1601580/header.jpg",
    tagline: "The City must not fall. Discover a city-survival game set 30 years after an apocalyptic blizzard.",
    description: "Discover a city-survival game set 30 years after an apocalyptic blizzard ravaged Earth, transforming our world into a harsh, icy wasteland. In Frostpunk 2, you must face a new deadly threat that appears on the horizon – human nature and its unquenchable thirst for power.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1601580/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64-bit Required)", cpu: "AMD Ryzen 5 / Intel Core i5 2.5 GHz", ram: "8 GB RAM", gpu: "AMD RX 5500 XT (4 GB) / NVIDIA GTX 1050Ti (4 GB)", storage: "30 GB SSD" },
      recommended: { os: "Windows 10/11 (64-bit Required)", cpu: "AMD Ryzen 7 / Intel Core i7 2.8 GHz", ram: "16 GB RAM", gpu: "AMD RX 5700 (8 GB) / NVIDIA RTX 2060 Super (8 GB)", storage: "30 GB SSD" }
    },
    reviews: [
      { author: "CaptainOfNewLondon", rating: 5, comment: "The Council voting mechanic and faction tension create extreme drama!" },
      { author: "FrostSurvivor", rating: 5, comment: "Grim, beautiful, and deeply thought-provoking." }
    ]
  },
  {
    id: "total-war-warhammer-3",
    title: "Total War: WARHAMMER III",
    price: 59.99,
    discount: 50,
    rating: 4.7,
    genre: "Strategy",
    developer: "CREATIVE ASSEMBLY",
    releaseDate: "Feb 17, 2022",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1142710/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1142710/header.jpg",
    tagline: "The cataclysmic conclusion to the Total War: WARHAMMER trilogy is here.",
    description: "Rally your forces and step into the Realm of Chaos, a dimension of mind-bending horror where the very fate of the world will be decided. Will you conquer your Daemons... or command them? Features Immortal Empires sandbox map uniting all 3 games.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1142710/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 64-bit", cpu: "Intel i3/Ryzen 3 series", ram: "6 GB RAM", gpu: "Nvidia GTX 900/AMD RX 400 series | Intel Iris Xe Graphics", storage: "120 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel i5/Ryzen 5 series", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 1660 Ti/AMD RX 5600-XT", storage: "120 GB SSD" }
    },
    reviews: [
      { author: "ChaosCommander", rating: 5, comment: "Immortal Empires is the most massive strategy sandbox ever conceived." },
      { author: "EmpireGeneral", rating: 5, comment: "Dragons, daemons, artillery, and spells clashing in 10,000 unit battles." }
    ]
  },
  {
    id: "crusader-kings-3",
    title: "Crusader Kings III",
    price: 49.99,
    discount: 60,
    rating: 4.9,
    genre: "Strategy",
    developer: "Paradox Development Studio",
    releaseDate: "Sep 1, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1158310/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1158310/header.jpg",
    tagline: "Love, fight, scheme, and claim greatness. Determine your noble house’s legacy.",
    description: "Love, fight, scheme, and claim greatness. Determine your noble house’s legacy in the sprawling grand strategy of Crusader Kings III. Death is only the beginning as you guide your dynasty’s bloodline through the centuries in the rich and larger-than-life simulation of the Middle Ages.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1158310/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 10 Home 64 bit", cpu: "Intel® Core™ i3-2120 / AMD® FX 6350", ram: "6 GB RAM", gpu: "Nvidia® GeForce™ GTX 660 (2GB) / AMD® Radeon™ HD 7870", storage: "8 GB space" },
      recommended: { os: "Windows® 10/11 Home 64 bit", cpu: "Intel® Core™ i5-4670K / AMD® Ryzen™ 5 2400G", ram: "8 GB RAM", gpu: "Nvidia® GeForce™ GTX 1650 (4GB) / AMD® Radeon™ R9 390X", storage: "8 GB SSD" }
    },
    reviews: [
      { author: "DynastyKing", rating: 5, comment: "Unscripted emergent stories make this the greatest medieval RPG/strategy hybrid." },
      { author: "SchemingDuke", rating: 5, comment: "Plotting assassinations and arranging marriages has never been this fun." }
    ]
  },
  {
    id: "stellaris",
    title: "Stellaris",
    price: 39.99,
    discount: 75,
    rating: 4.8,
    genre: "Strategy",
    developer: "Paradox Development Studio",
    releaseDate: "May 9, 2016",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg",
    tagline: "Explore a galaxy full of wonders in this sci-fi grand strategy game.",
    description: "Explore a galaxy full of wonders in this sci-fi grand strategy game from Paradox Development Studio. Interact with diverse alien races, discover strange new worlds with unexpected events and expand the reach of your empire. Each new adventure holds almost limitless possibilities.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 7 SP1 64 Bit", cpu: "Intel® Core™ i3-530 or AMD® FX-6350", ram: "4 GB RAM", gpu: "Nvidia® GeForce® GTX 460 or AMD® ATI Radeon™ HD 5870", storage: "10 GB space" },
      recommended: { os: "Windows® 10/11 64 Bit", cpu: "Intel® Core™ i5-3570K or AMD® Ryzen™ 5 2400G", ram: "8 GB RAM", gpu: "Nvidia® GeForce® GTX 760 or AMD® Radeon™ R9 280X", storage: "10 GB SSD" }
    },
    reviews: [
      { author: "GalacticEmperor", rating: 5, comment: "Building a Dyson Sphere and fighting end-game crises is peak sci-fi." },
      { author: "HiveMindOverlord", rating: 5, comment: "Limitless customization for alien civilizations." }
    ]
  },
  {
    id: "mount-and-blade-2",
    title: "Mount & Blade II: Bannerlord",
    price: 49.99,
    discount: 50,
    rating: 4.8,
    genre: "Action",
    developer: "TaleWorlds Entertainment",
    releaseDate: "Oct 25, 2022",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/261550/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/261550/header.jpg",
    tagline: "Set horns blowing, ravens gathering. An empire is torn by civil war in medieval sandbox Calradia.",
    description: "The horns sound, the ravens gather. An empire is torn by civil war. Beyond its borders, new kingdoms rise. Gird on your sword, don your armour, summon your followers and ride forth to win glory on the battlefields of Calradia. Establish your hegemony and create a new world out of the ashes of the old.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/261550/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 (64-bit only)", cpu: "Intel® Core™ i3-8100 / AMD Ryzen™ 3 1200", ram: "6 GB RAM", gpu: "Intel® UHD Graphics 630 / NVIDIA® GeForce® GTX 660 2GB", storage: "60 GB space" },
      recommended: { os: "Windows 10/11 (64-bit only)", cpu: "Intel® Core™ i5-9600K / AMD Ryzen™ 5 3600X", ram: "8 GB RAM", gpu: "NVIDIA® GeForce® GTX 1060 3GB / AMD Radeon™ RX 580", storage: "60 GB SSD" }
    },
    reviews: [
      { author: "CavalryCommander", rating: 5, comment: "Leading 500 cavalrymen in a charge down a hill never gets old." },
      { author: "SiegeMaster", rating: 5, comment: "Castle siege mechanics with battering rams and catapults are epic." }
    ]
  },
  {
    id: "rust",
    title: "Rust",
    price: 39.99,
    discount: 40,
    rating: 4.7,
    genre: "Adventure",
    developer: "Facepunch Studios",
    releaseDate: "Feb 8, 2018",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
    tagline: "The only aim in Rust is to survive. Everything wants you to die.",
    description: "The only aim in Rust is to survive. Overcome struggles such as hunger, thirst and cold. Build a fire. Build a shelter. Kill animals. Protect yourself from other players and build clan fortresses to dominate the island.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64bit", cpu: "Intel Core i7-3770 / AMD FX-9590", ram: "10 GB RAM", gpu: "GTX 670 2GB / AMD R9 280", storage: "25 GB SSD required" },
      recommended: { os: "Windows 11 64bit", cpu: "Intel Core i7-8700 / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "GTX 1060 6GB / AMD RX 580", storage: "25 GB SSD required" }
    },
    reviews: [
      { author: "BaseRaider", rating: 5, comment: "Intense adrenaline rush during rocket raids and clan warfare." },
      { author: "ScrapCollector", rating: 4, comment: "Brutal survival game that rewards teamwork and grit." }
    ]
  },
  {
    id: "sea-of-thieves",
    title: "Sea of Thieves: 2024 Edition",
    price: 39.99,
    discount: 50,
    rating: 4.8,
    genre: "Adventure",
    developer: "Rare Ltd",
    releaseDate: "Jun 3, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172620/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172620/header.jpg",
    tagline: "Celebrate 2024 on the high seas! Be more pirate in an open ocean sandbox.",
    description: "Sea of Thieves offers the essential pirate experience, from sailing and fighting to exploring and looting – everything you need to live the pirate life and become a legend in your own right. With no set roles, you have complete freedom to approach the world, and other players, however you choose.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172620/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Q9450 @ 2.6GHz or AMD Phenom II X6 @ 3.3 GHz", ram: "4 GB RAM", gpu: "Nvidia GeForce GTX 650 or AMD Radeon 7750", storage: "50 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel i5 4690 @ 3.5GHz or AMD FX-8150 @ 3.6 GHz", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 770 or AMD Radeon R9 380x", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "PirateLegend", rating: 5, comment: "Best water graphics in gaming history and endless co-op laughter." },
      { author: "GalleonCaptain", rating: 5, comment: "Naval cannon battles and digging up hidden chests are so satisfying." }
    ]
  },
  {
    id: "ark-survival-ascended",
    title: "ARK: Survival Ascended",
    price: 44.99,
    discount: 30,
    rating: 4.6,
    genre: "Adventure",
    developer: "Studio Wildcard",
    releaseDate: "Oct 25, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2399830/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2399830/header.jpg",
    tagline: "Respawn into a new dinosaur survival experience beyond your wildest dreams in Unreal Engine 5.",
    description: "ARK is reimagined from the ground-up into the next-generation of video game technology with Unreal Engine 5! Form a tribe, tame & breed hundreds of unique dinosaurs and primeval creatures, explore, craft, build and fight your way to the top of the food-chain.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2399830/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10/11 with updates", cpu: "AMD Ryzen 5 2600X, Intel Core i7-6800K", ram: "16 GB RAM", gpu: "AMD Radeon RX 5600 XT, NVIDIA GeForce GTX 1080", storage: "80 GB SSD required" },
      recommended: { os: "Windows 10/11 with updates", cpu: "AMD Ryzen 5 3600X, Intel i5-10600K", ram: "32 GB RAM", gpu: "AMD Radeon RX 6800, NVIDIA GeForce RTX 3080", storage: "80 GB SSD required" }
    },
    reviews: [
      { author: "DinoTamer", rating: 5, comment: "Riding a T-Rex through lush UE5 jungles with dynamic physics is amazing." },
      { author: "TribeLeader", rating: 4, comment: "Cross-platform modding makes this version a massive leap forward." }
    ]
  },
  {
    id: "subnautica",
    title: "Subnautica",
    price: 29.99,
    discount: 50,
    rating: 4.9,
    genre: "Adventure",
    developer: "Unknown Worlds Entertainment",
    releaseDate: "Jan 23, 2018",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg",
    tagline: "Descend into the depths of an alien underwater world filled with wonder and peril.",
    description: "Descend into the depths of an alien underwater world filled with wonder and peril. Craft equipment, pilot submarines and out-smart wildlife to explore lush coral reefs, volcanoes, cave systems, and more - all while trying to survive.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows Vista SP2 or newer, 64-bit", cpu: "Intel Haswell 2 cores / 4 threads @ 2.5Ghz or equivalent", ram: "4 GB RAM", gpu: "Intel HD 4600 or equivalent", storage: "20 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Haswell 4 cores / 4 threads @ 3.2Ghz or equivalent", ram: "8 GB RAM", gpu: "Nvidia GTX 550 Ti or equivalent, 2GB VRAM", storage: "20 GB SSD" }
    },
    reviews: [
      { author: "OceanExplorer", rating: 5, comment: "Masterpiece of thalassophobia, wonder, and exploration." },
      { author: "CyclopsPilot", rating: 5, comment: "Piloting the Cyclops submarine into the deep void is unforgettable." }
    ]
  },
  {
    id: "subnautica-below-zero",
    title: "Subnautica: Below Zero",
    price: 29.99,
    discount: 50,
    rating: 4.8,
    genre: "Adventure",
    developer: "Unknown Worlds Entertainment",
    releaseDate: "May 14, 2021",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/848450/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/848450/header.jpg",
    tagline: "Dive into a freezing underwater adventure on an alien planet.",
    description: "Dive into a freezing underwater adventure on an alien planet. Set one year after the original Subnautica, Below Zero challenges you to survive the icy biomes both above and below the surface.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/848450/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 64-bit", cpu: "Intel Core i3 / AMD Ryzen 3 2.6ghz+", ram: "8 GB RAM", gpu: "Intel HD 530 or better", storage: "15 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i5 / AMD Ryzen 5 @ 3Ghz +", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 1050 Ti / AMD Radeon 570, 4GB VRAM", storage: "15 GB SSD" }
    },
    reviews: [
      { author: "ArcticDiver", rating: 5, comment: "Seatruck modular vehicle is super cool to build and drive!" },
      { author: "FrostExplorer", rating: 5, comment: "Stunning bioluminescent arctic fauna." }
    ]
  },
  {
    id: "phasmophobia",
    title: "Phasmophobia",
    price: 19.99,
    discount: 20,
    rating: 4.8,
    genre: "Horror",
    developer: "Kinetic Games",
    releaseDate: "Sep 18, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg",
    tagline: "Phasmophobia is a 4 player online co-op psychological horror where you and your paranormal team investigate.",
    description: "Phasmophobia is a 4 player online co-op psychological horror. Paranormal activity is on the rise and it’s up to you and your team to use all the ghost hunting equipment at your disposal in order to gather as much evidence as you can.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64Bit", cpu: "Intel Core i5-4590 / AMD FX 8350", ram: "8 GB RAM", gpu: "NVIDIA GTX 970 / AMD Radeon R9 290", storage: "21 GB space" },
      recommended: { os: "Windows 10/11 64Bit", cpu: "Intel Core i7-4770 / AMD Ryzen 5 2600", ram: "16 GB RAM", gpu: "NVIDIA RTX 2060 / AMD Radeon RX 5700", storage: "21 GB SSD" }
    },
    reviews: [
      { author: "GhostHunter", rating: 5, comment: "Voice recognition makes ghosts hear your real whispers. Truly terrifying!" },
      { author: "EMFReader", rating: 5, comment: "Best cooperative horror game to play with friends on Discord." }
    ]
  },
  {
    id: "lethal-company",
    title: "Lethal Company",
    price: 9.99,
    discount: 10,
    rating: 4.9,
    genre: "Horror",
    developer: "Zeekerss",
    releaseDate: "Oct 23, 2023",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1966720/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1966720/header.jpg",
    tagline: "A co-op horror about scavenging at abandoned moons to sell scrap to the Company.",
    description: "You are a contracted worker for the Company. Your job is to collect scrap from abandoned, industrialized moons to meet the Company's profit quota. You can use the cash you earn to travel to new moons with higher risks and higher rewards.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1966720/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Core i5-7400 CPU @ 3.00GHz ; Direct3D Feature Level 11", ram: "4 GB RAM", gpu: "NVIDIA GeForce GTX 1050", storage: "1 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5-7400 CPU @ 3.00GHz", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1060", storage: "1 GB space" }
    },
    reviews: [
      { author: "ScrapCollector", rating: 5, comment: "Proximity voice chat leads to the funniest and scariest moments in gaming!" },
      { author: "GreatAsset", rating: 5, comment: "For the Company! Pure chaotic brilliance." }
    ]
  },
  {
    id: "content-warning",
    title: "Content Warning",
    price: 7.99,
    discount: 25,
    rating: 4.7,
    genre: "Horror",
    developer: "Skog, Zorro, Wilnyl, Philip, thePetHen",
    releaseDate: "Apr 1, 2024",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2881650/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2881650/header.jpg",
    tagline: "Film your friends doing scary things to become SpookTube famous!",
    description: "Film your friends doing scary things to become SpookTube famous! Squad up, customize your face, grab a camera and dive into the Old World to film monsters, cursed relics, and funny moments to rack up views.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2881650/header.jpg"
    ],
    specs: {
      minimum: { os: "Win 10", cpu: "Intel Core i5 @ 2.5 GHz or equivalent", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 1050 ti or AMD R9 380", storage: "4 GB space" },
      recommended: { os: "Win 11", cpu: "Intel Core i5 @ 3.0 GHz or AMD Ryzen 5 or equivalent", ram: "16 GB RAM", gpu: "NVIDIA GeForce GTX 1060 or AMD RX 470 or equivalent", storage: "4 GB SSD" }
    },
    reviews: [
      { author: "SpookTuber", rating: 5, comment: "Watching the uploaded video on the in-game living room TV is peak comedy." },
      { author: "Cameraman", rating: 5, comment: "Endless laughs and jumpscares." }
    ]
  },
  {
    id: "balatro",
    title: "Balatro",
    price: 14.99,
    discount: 10,
    rating: 4.9,
    genre: "Indie",
    developer: "LocalThunk",
    releaseDate: "Feb 20, 2024",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg",
    tagline: "The poker roguelike. Balatro is a hypnotically satisfying deckbuilder.",
    description: "The poker roguelike. Balatro is a hypnotically satisfying deckbuilder where you play illegal poker hands, discover game-changing jokers, and trigger adrenaline-pumping, outrageous combos.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Core i3", ram: "1 GB RAM", gpu: "OpenGL 2.1 compatible graphics card, integrated graphics", storage: "150 MB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5", ram: "2 GB RAM", gpu: "Dedicated GPU", storage: "150 MB space" }
    },
    reviews: [
      { author: "JokerStrategist", rating: 5, comment: "Most addictive game created in the last 5 years. Trillions of chips scored!" },
      { author: "DeckBuilderPro", rating: 5, comment: "Perfect sound design, CRT shader aesthetics, and roguelike synergy." }
    ]
  },
  {
    id: "hades-2",
    title: "Hades II",
    price: 29.99,
    discount: 0,
    rating: 4.9,
    genre: "Indie",
    developer: "Supergiant Games",
    releaseDate: "May 6, 2024",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
    tagline: "Battle beyond the Underworld using dark sorcery to take on the Titan of Time.",
    description: "Battle beyond the Underworld using dark sorcery to take on the Titan of Time in this bewitching sequel to the award-winning rogue-like dungeon crawler. Play as Melinoë, Princess of the Underworld, harnessing witchcraft and Olympic boons.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Dual Core 2.4 GHz", ram: "8 GB RAM", gpu: "GeForce GTX 950, Radeon R7 360, or Intel HD Graphics 630", storage: "10 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Quad Core 2.4ghz", ram: "16 GB RAM", gpu: "GeForce RTX 2060, Radeon RX 5600 XT, or Intel Arc A580", storage: "10 GB SSD" }
    },
    reviews: [
      { author: "MelinoeSorceress", rating: 5, comment: "Supergiant Games has done it again. Incredible combat, art, and music!" },
      { author: "OlympianFan", rating: 5, comment: "Deeper weapon builds and cast spells than the original." }
    ]
  },
  {
    id: "hades",
    title: "Hades",
    price: 24.99,
    discount: 66,
    rating: 4.9,
    genre: "Indie",
    developer: "Supergiant Games",
    releaseDate: "Sep 17, 2020",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
    tagline: "Defy the god of the dead as you hack and slash out of the Underworld.",
    description: "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler from the creators of Bastion, Transistor, and Pyre. Winner of over 50 Game of the Year awards.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 SP1", cpu: "Dual Core 2.4 GHz", ram: "4 GB RAM", gpu: "1GB VRAM / DirectX 10+ support", storage: "15 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Dual Core 3.0 GHz+", ram: "8 GB RAM", gpu: "2GB VRAM / DirectX 11+", storage: "15 GB SSD" }
    },
    reviews: [
      { author: "ZagreusPrince", rating: 5, comment: "The voice acting, combat flow, and Greek myth narrative are flawless." },
      { author: "UnderworldEscapee", rating: 5, comment: "One of the greatest indie video games of all time." }
    ]
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    price: 14.99,
    discount: 50,
    rating: 4.9,
    genre: "Indie",
    developer: "Team Cherry",
    releaseDate: "Feb 24, 2017",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
    tagline: "Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom.",
    description: "Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes. Explore twisting caverns, battle tainted creatures and befriend bizarre bugs, all in a classic, hand-drawn 2D style.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7", cpu: "Intel Core 2 Duo E5200", ram: "4 GB RAM", gpu: "GeForce 9800GTX+ (1GB)", storage: "9 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5", ram: "8 GB RAM", gpu: "GeForce GTX 560", storage: "9 GB SSD" }
    },
    reviews: [
      { author: "HallownestKnight", rating: 5, comment: "The quintessential Metroidvania benchmark. Christopher Larkin's music is majestic." },
      { author: "RadianceChallenger", rating: 5, comment: "Pantheon of Hallownest is the ultimate boss test." }
    ]
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    price: 14.99,
    discount: 20,
    rating: 4.9,
    genre: "Indie",
    developer: "ConcernedApe",
    releaseDate: "Feb 26, 2016",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    tagline: "You've inherited your grandfather's old farm plot in Stardew Valley.",
    description: "You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows Vista or greater", cpu: "2 Ghz", ram: "2 GB RAM", gpu: "256 mb video memory, shader model 3.0+", storage: "500 MB space" },
      recommended: { os: "Windows 10/11", cpu: "2 Ghz+", ram: "4 GB RAM", gpu: "Dedicated GPU", storage: "500 MB space" }
    },
    reviews: [
      { author: "PelicanTownResident", rating: 5, comment: "1.6 update brought so much new content! Pure wholesome cozy perfection." },
      { author: "JunimoFriend", rating: 5, comment: "Most relaxing game in history. ConcernedApe is a legend." }
    ]
  },
  {
    id: "dead-cells",
    title: "Dead Cells",
    price: 24.99,
    discount: 50,
    rating: 4.8,
    genre: "Indie",
    developer: "Motion Twin, Evil Empire",
    releaseDate: "Aug 6, 2018",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg",
    tagline: "Dead Cells is a rogue-lite, metroidvania inspired, action-platformer.",
    description: "Dead Cells is a rogue-lite, metroidvania inspired, action-platformer. You'll explore a sprawling, ever-changing castle... assuming you’re able to fight your way past its keepers in 2D souls-lite combat. No checkpoints. Kill, die, learn, repeat.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7+", cpu: "Intel i5+", ram: "2 GB RAM", gpu: "Nvidia 450 GTS / Radeon HD 5750 or better", storage: "500 MB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel i5+", ram: "4 GB RAM", gpu: "Nvidia GTX 460 / Radeon HD 7800 or better", storage: "500 MB space" }
    },
    reviews: [
      { author: "BeheadedHero", rating: 5, comment: "Fastest, snappiest 2D combat ever made. Return to Castlevania DLC is pure nostalgia." },
      { author: "RogueRunner", rating: 5, comment: "Hundreds of weapons and skills to combine." }
    ]
  },
  {
    id: "celeste",
    title: "Celeste",
    price: 19.99,
    discount: 75,
    rating: 4.9,
    genre: "Indie",
    developer: "Maddy Makes Games",
    releaseDate: "Jan 25, 2018",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
    tagline: "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain.",
    description: "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain, in this super-tight, hand-crafted platformer from the creators of multiplayer classic TowerFall. A narrative-driven, single-player adventure with a charming cast of characters.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 or newer", cpu: "Intel Core i3 M380", ram: "2 GB RAM", gpu: "Intel HD 4000", storage: "1200 MB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5", ram: "4 GB RAM", gpu: "Dedicated GPU", storage: "1200 MB space" }
    },
    reviews: [
      { author: "MountainClimber", rating: 5, comment: "Lena Raine's soundtrack and the emotional narrative touched my heart." },
      { author: "StrawberryCollector", rating: 5, comment: "Challenging yet intensely fair and accessible." }
    ]
  },
  {
    id: "cuphead",
    title: "Cuphead",
    price: 19.99,
    discount: 30,
    rating: 4.9,
    genre: "Indie",
    developer: "Studio MDHR Entertainment Inc.",
    releaseDate: "Sep 29, 2017",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg",
    tagline: "Cuphead is a classic run and gun action game heavily focused on boss battles.",
    description: "Cuphead is a classic run and gun action game heavily focused on boss battles. Inspired by cartoons of the 1930s, the visuals and audio are painstakingly created with the same techniques of the era, i.e. traditional hand drawn cel animation, watercolor backgrounds, and original jazz recordings.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7", cpu: "Intel Core2 Duo E8400, 3.0GHz or AMD Athlon 64 X2 6000+, 3.0GHz", ram: "3 GB RAM", gpu: "Geforce 9600 GT or AMD HD 3870 512MB", storage: "4 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5", ram: "4 GB RAM", gpu: "Dedicated GPU", storage: "4 GB space" }
    },
    reviews: [
      { author: "MugmanPal", rating: 5, comment: "The hand-drawn 1930s animation is a work of pure genius." },
      { author: "DevilBuster", rating: 5, comment: "Brutal difficulty with delicious big band jazz music." }
    ]
  },
  {
    id: "dave-the-diver",
    title: "DAVE THE DIVER",
    price: 19.99,
    discount: 30,
    rating: 4.9,
    genre: "Indie",
    developer: "MINTROCKET",
    releaseDate: "Jun 28, 2023",
    platforms: ["PC", "PS5", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg",
    tagline: "Explore the mysterious Blue Hole by day, run a booming sushi restaurant by night.",
    description: "DAVE THE DIVER is a casual, singleplayer adventure RPG featuring deep-sea exploration and fishing during the day and sushi restaurant management at night. Join Dave and his quirky friends as they uncover the secrets of the mysterious Blue Hole.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 64bit", cpu: "Intel Core i3 Dual Core", ram: "8 GB RAM", gpu: "NVIDIA Geforce GTS 450 or AMD Radeon HD 5570", storage: "5 GB space" },
      recommended: { os: "Windows 10/11 64bit", cpu: "Intel Core i5 - i7 Quad Core", ram: "16 GB RAM", gpu: "NVIDIA Geforce GTX 750Ti or AMD Radeon HD 7790", storage: "5 GB SSD" }
    },
    reviews: [
      { author: "BanchoSushiChef", rating: 5, comment: "Serving wasabi and sashimi cutscenes are peak cinematic animation!" },
      { author: "DeepDiverDave", rating: 5, comment: "Incredibly cozy gameplay loop with endless minigames." }
    ]
  },
  {
    id: "slay-the-spire",
    title: "Slay the Spire",
    price: 24.99,
    discount: 66,
    rating: 4.9,
    genre: "Indie",
    developer: "Mega Crit Games",
    releaseDate: "Jan 23, 2019",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg",
    tagline: "We fused card games and roguelikes together to make the best single player deckbuilder we could.",
    description: "We fused card games and roguelikes together to make the best single player deckbuilder we could. Craft a unique deck, encounter bizarre creatures, discover relics of immense power, and Slay the Spire! Features Ironclad, Silent, Defect, and Watcher classes.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows XP, Vista, 7, 8/8.1, 10", cpu: "2.0 Ghz", ram: "2 GB RAM", gpu: "128mb Video Memory, capable of Shader Model 2.0+", storage: "1 GB space" },
      recommended: { os: "Windows 10/11", cpu: "2.0 Ghz+", ram: "4 GB RAM", gpu: "Dedicated GPU", storage: "1 GB space" }
    },
    reviews: [
      { author: "DefectPowerOrbs", rating: 5, comment: "The father of modern deckbuilder roguelikes. Flawlessly balanced." },
      { author: "SpireClimber", rating: 5, comment: "Ascension 20 victories are the most satisfying achievement in gaming." }
    ]
  },
  {
    id: "terraria",
    title: "Terraria",
    price: 9.99,
    discount: 50,
    rating: 4.9,
    genre: "Indie",
    developer: "Re-Logic",
    releaseDate: "May 16, 2011",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    tagline: "Dig, Fight, Explore, Build: The very world is at your fingertips as you fight for survival.",
    description: "Dig, Fight, Explore, Build: The very world is at your fingertips as you fight for survival, fortune, and glory. Delve deep into cavernous expanses, test your mettle against ever-greater foes in combat, or construct your own city - in the World of Terraria, the choice is yours!",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows Xp, Vista, 7, 8/8.1, 10", cpu: "1.6 Ghz", ram: "2.5 GB RAM", gpu: "128mb Video Memory, capable of Shader Model 2.0+", storage: "200 MB space" },
      recommended: { os: "Windows 10/11", cpu: "Dual Core 3.0 Ghz", ram: "4 GB RAM", gpu: "256mb Video Memory, capable of Shader Model 2.0+", storage: "200 MB space" }
    },
    reviews: [
      { author: "ZenithCrafter", rating: 5, comment: "Over 1000 items, dozens of epic bosses, and endless creativity." },
      { author: "MoonLordSlayer", rating: 5, comment: "One of the highest rated games in Steam history for a reason!" }
    ]
  },
  {
    id: "outer-wilds",
    title: "Outer Wilds",
    price: 24.99,
    discount: 40,
    rating: 4.9,
    genre: "Indie",
    developer: "Mobius Digital",
    releaseDate: "Jun 18, 2020",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/753640/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/753640/header.jpg",
    tagline: "Winner of Game of the Year at the 2020 BAFTA Games Awards. An open world mystery in a 22-minute time loop.",
    description: "Outer Wilds is an open world mystery about a solar system trapped in an endless time loop. You're the newest recruit of Outer Wilds Ventures, a fledgling space program searching for answers in a strange, constantly evolving solar system.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/753640/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7", cpu: "Intel Core i5-2300 or AMD FX-4350", ram: "6 GB RAM", gpu: "Nvidia GeForce GTX 660, 2 GB or AMD Radeon HD 7870, 2 GB", storage: "8 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5-8400 or AMD Ryzen 5 2600X", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 1060 or AMD Radeon RX 580", storage: "8 GB SSD" }
    },
    reviews: [
      { author: "HearthianAstronaut", rating: 5, comment: "A once-in-a-lifetime experience. Play it completely blind!" },
      { author: "SupernovaWatcher", rating: 5, comment: "The ending brought tears to my eyes. True art." }
    ]
  },
  {
    id: "undertale",
    title: "Undertale",
    price: 9.99,
    discount: 70,
    rating: 4.9,
    genre: "Indie",
    developer: "tobyfox",
    releaseDate: "Sep 15, 2015",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/391540/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/391540/header.jpg",
    tagline: "UNDERTALE! The RPG game where you don't have to destroy anyone.",
    description: "Welcome to UNDERTALE. In this RPG, you control a human who falls underground into the world of monsters. Now you must find your way out... or stay trapped forever. Killing is unnecessary: negotiate out of danger using the unique battle system.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/391540/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows XP, Vista, 7, 8, or 10", cpu: "2GHz+", ram: "2 GB RAM", gpu: "128MB", storage: "200 MB space" },
      recommended: { os: "Windows 10/11", cpu: "2GHz+", ram: "4 GB RAM", gpu: "512MB", storage: "200 MB space" }
    },
    reviews: [
      { author: "MegalovaniaSans", rating: 5, comment: "Megalovania and Hopes and Dreams are legendary OST tracks!" },
      { author: "PapyrusFriend", rating: 5, comment: "Filled with Determination. Masterful writing." }
    ]
  },
  {
    id: "ori-and-the-will-of-the-wisps",
    title: "Ori and the Will of the Wisps",
    price: 29.99,
    discount: 67,
    rating: 4.9,
    genre: "Adventure",
    developer: "Moon Studios GmbH",
    releaseDate: "Mar 11, 2020",
    platforms: ["PC", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1057090/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1057090/header.jpg",
    tagline: "Embark on an all-new adventure in a vast, exotic world where you’ll encounter towering enemies.",
    description: "The little spirit Ori is no stranger to peril, but when a fateful flight puts the owlet Ku in harm’s way, it will take more than bravery to bring a family back together, heal a broken land, and discover Ori’s true destiny.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1057090/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 Version 18362.0 or higher", cpu: "AMD Athlon X4 | Intel Core i5 4460", ram: "8 GB RAM", gpu: "Nvidia GTX 950 | AMD R7 370", storage: "20 GB space" },
      recommended: { os: "Windows 10/11 Version 18362.0 or higher", cpu: "AMD Ryzen 3 | Intel i5 Skylake", ram: "8 GB RAM", gpu: "Nvidia GTX 970 | AMD RX 570", storage: "20 GB SSD" }
    },
    reviews: [
      { author: "SpiritGuardian", rating: 5, comment: "The escape sequences and Gareth Coker's music are breathtaking!" },
      { author: "KuFeather", rating: 5, comment: "Visually one of the most stunning games ever created." }
    ]
  },
  {
    id: "stray",
    title: "Stray",
    price: 29.99,
    discount: 40,
    rating: 4.8,
    genre: "Adventure",
    developer: "BlueTwelve Studio",
    releaseDate: "Jul 19, 2022",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg",
    tagline: "Lost, alone and separated from family, a stray cat must untangle an ancient mystery.",
    description: "Lost, alone and separated from family, a stray cat must untangle an ancient mystery to escape a long-forgotten cybercity and find their way home. Roam surroundings high and low, defend against unforeseen threats and solve the puzzles.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Core i5-2300 | AMD FX-6350", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB", storage: "10 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i5-8400 | AMD Ryzen 5 2600", ram: "8 GB RAM", gpu: "NVIDIA GeForce GTX 780, 3 GB | AMD Radeon R9 290X, 4 GB", storage: "10 GB SSD" }
    },
    reviews: [
      { author: "CatLover99", rating: 5, comment: "Dedicated meow button! Incredible cyberpunk atmosphere and robot companions." },
      { author: "B12Drone", rating: 5, comment: "Warm, emotional, and delightfully cozy adventure." }
    ]
  },
  {
    id: "it-takes-two",
    title: "It Takes Two",
    price: 39.99,
    discount: 65,
    rating: 4.9,
    genre: "Adventure",
    developer: "Hazelight Studios",
    releaseDate: "Mar 26, 2021",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg",
    tagline: "Embark on the craziest journey of your life in It Takes Two, winner of Game of the Year 2021.",
    description: "Embark on the craziest journey of your life in It Takes Two, a genre-bending platform adventure created purely for co-op. Invite a friend to join for free with Friend’s Pass and work together across a huge variety of gleefully disruptive gameplay challenges.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 8.1 64-bit or Windows 10 64-bit", cpu: "Intel Core i3-2100T or AMD FX 6100", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 660 or AMD R7 260x", storage: "50 GB space" },
      recommended: { os: "Windows 8.1 64-bit or Windows 10/11 64-bit", cpu: "Intel Core i5 3570K or AMD FX 8350", ram: "16 GB RAM", gpu: "Nvidia GeForce GTX 980 or AMD R9 290", storage: "50 GB SSD" }
    },
    reviews: [
      { author: "CoopDuo", rating: 5, comment: "Best co-op game ever designed! Constant inventive mechanics every 10 minutes." },
      { author: "BookOfLove", rating: 5, comment: "Dr. Hakim and the tool shed bosses had us laughing non-stop." }
    ]
  },
  {
    id: "portal-2",
    title: "Portal 2",
    price: 9.99,
    discount: 90,
    rating: 4.9,
    genre: "Adventure",
    developer: "Valve",
    releaseDate: "Apr 19, 2011",
    platforms: ["PC", "Switch"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
    tagline: "The 'Perpetual Testing Initiative' has been expanded. Pure puzzle comedy genius.",
    description: "Portal 2 draws from the award-winning formula of innovative gameplay, story, and music that earned the original Portal over 70 industry accolades and created a cult following. Features single player and a full two-player co-operative campaign.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/620/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 / Vista / XP", cpu: "3.0 GHz P4, Dual Core 2.0 (or higher) or AMD64X2 (or higher)", ram: "2 GB RAM", gpu: "Video card must be 128 MB or more and with support for Pixel Shader 2.0b", storage: "8 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Dual Core 3.0 GHz+", ram: "4 GB RAM", gpu: "Dedicated GPU 512MB+", storage: "8 GB SSD" }
    },
    reviews: [
      { author: "GLaDOSObserver", rating: 5, comment: "The cake was a lie, but Wheatley and Cave Johnson are immortal!" },
      { author: "ApertureTester", rating: 5, comment: "Arguably the most perfectly written puzzle game in history." }
    ]
  },
  {
    id: "left-4-dead-2",
    title: "Left 4 Dead 2",
    price: 9.99,
    discount: 90,
    rating: 4.9,
    genre: "Shooter",
    developer: "Valve",
    releaseDate: "Nov 17, 2009",
    platforms: ["PC"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/550/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/550/header.jpg",
    tagline: "Set in the zombie apocalypse, Left 4 Dead 2 is the highly anticipated sequel to the award-winning Left 4 Dead.",
    description: "Set in the zombie apocalypse, Left 4 Dead 2 (L4D2) is the highly anticipated sequel to the award-winning Left 4 Dead, the #1 co-op game of 2008. This co-operative action horror FPS takes you and your friends through the cities, swamps and cemeteries of the Deep South.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/550/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows® 7 32/64-bit / Vista 32/64 / XP", cpu: "Pentium 4 3.0GHz", ram: "2 GB RAM", gpu: "Video card with 128 MB, Shader model 2.0. ATI X800, NVidia 6600 or better", storage: "13 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel core 2 duo 2.4GHz", ram: "4 GB RAM", gpu: "Video Card Shader model 3.0. NVidia 7600, ATI X1600 or better", storage: "13 GB SSD" }
    },
    reviews: [
      { author: "CoachFan", rating: 5, comment: "Pills here! The AI Director makes every single run unique." },
      { author: "TankHunter", rating: 5, comment: "15 years later and thousands of players are still blasting hordes daily." }
    ]
  },
  {
    id: "titanfall-2",
    title: "Titanfall® 2: Ultimate Edition",
    price: 29.99,
    discount: 90,
    rating: 4.9,
    genre: "Shooter",
    developer: "Respawn Entertainment",
    releaseDate: "Oct 28, 2016",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg",
    tagline: "Pilot and Titan unite as never before in Respawn Entertainment’s highly acclaimed Titanfall® 2.",
    description: "Respawn Entertainment gives you the most advanced titan technology in their new, single player campaign & multiplayer experience. Combine & conquer with new titans & pilots, deadlier weapons, & customization and progression systems.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg"
    ],
    specs: {
      minimum: { os: "Win 7/8/8.1/10 64bit", cpu: "Intel Core i3-6300t or equivalent", ram: "8 GB RAM", gpu: "NVIDIA Geforce GTX 660 2GB, AMD Radeon HD 7850 2GB", storage: "45 GB space" },
      recommended: { os: "Win 7/8/8.1/10/11 64bit", cpu: "Intel Core i5-6600 or equivalent", ram: "16 GB RAM", gpu: "NVIDIA Geforce GTX 1060 6GB, AMD Radeon RX 480 8GB", storage: "45 GB SSD" }
    },
    reviews: [
      { author: "BT7274", rating: 5, comment: "Protocol 3: Protect the Pilot. The best single player FPS campaign ever created." },
      { author: "WallRunner", rating: 5, comment: "The time-travel wrist device level 'Effect and Cause' is masterclass level design." }
    ]
  },
  {
    id: "borderlands-3",
    title: "Borderlands 3",
    price: 59.99,
    discount: 85,
    rating: 4.7,
    genre: "Shooter",
    developer: "Gearbox Software",
    releaseDate: "Mar 13, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/397540/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/397540/header.jpg",
    tagline: "The original shooter-looter returns, packing bazillions of guns and an all-new mayhem-fueled adventure!",
    description: "The original shooter-looter returns, packing bazillions of guns and an all-new mayhem-fueled adventure! Blast through new worlds and enemies as one of four brand-new Vault Hunters, each with deep skill trees, abilities and customization.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/397540/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7/10 (latest service pack)", cpu: "AMD FX-8350 or Intel i5-3570", ram: "6 GB RAM", gpu: "AMD Radeon™ HD 7970 or NVIDIA GeForce GTX 680 2 GB", storage: "75 GB space" },
      recommended: { os: "Windows 7/10/11 (latest service pack)", cpu: "AMD Ryzen™ 5 2600 or Intel i7-4770", ram: "16 GB RAM", gpu: "AMD Radeon™ RX 590 or NVIDIA GeForce GTX 1060 6GB", storage: "75 GB SSD" }
    },
    reviews: [
      { author: "VaultHunterMoze", rating: 5, comment: "Iron Bear mech and gun variety with guns shooting burgers and swords!" },
      { author: "ClaptrapLover", rating: 4, comment: "Peak co-op chaos and looter-shooter mechanics." }
    ]
  },
  {
    id: "far-cry-6",
    title: "Far Cry® 6",
    price: 59.99,
    discount: 75,
    rating: 4.6,
    genre: "Action",
    developer: "Ubisoft Toronto",
    releaseDate: "May 11, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg",
    tagline: "Welcome to Yara, a tropical paradise frozen in time. As the dictator of Yara, Antón Castillo.",
    description: "Welcome to Yara, a tropical paradise frozen in time. As the dictator of Yara, Antón Castillo is intent on restoring his nation to its former glory by any means, with his son, Diego, following in his bloody footsteps. Their oppressive rule has ignited a revolution.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (20H1 or newer) – 64 bit only", cpu: "AMD Ryzen 3 1200 @ 3. GHz or Intel Core i5-4460 @ 3.1 GHz", ram: "8 GB (Dual-channel mode)", gpu: "AMD RX 460 (4 GB) or NVIDIA GeForce GTX 960 (4 GB)", storage: "60 GB space" },
      recommended: { os: "Windows 10 (20H1 or newer) – 64 bit only", cpu: "AMD Ryzen 5 3600X @ 3.8 GHz or Intel Core i7-7700 @ 3.6 GHz", ram: "16 GB (Dual-channel mode)", gpu: "AMD RX VEGA64 (8 GB) or NVIDIA GeForce GTX 1080 (8 GB)", storage: "60 GB SSD" }
    },
    reviews: [
      { author: "GuerrillaFighter", rating: 5, comment: "Giancarlo Esposito is fantastic as the villain Antón Castillo." },
      { author: "ChorizoFan", rating: 4, comment: "Chorizo the little disabled puppy companion is the best amigo!" }
    ]
  },
  {
    id: "deep-rock-galactic",
    title: "Deep Rock Galactic",
    price: 29.99,
    discount: 67,
    rating: 4.9,
    genre: "Shooter",
    developer: "Ghost Ship Games",
    releaseDate: "May 13, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/548430/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/548430/header.jpg",
    tagline: "Rock and Stone! 1-4 player co-op FPS featuring badass space Dwarves and 100% destructible caves.",
    description: "Deep Rock Galactic is a 1-4 player co-op FPS featuring badass space Dwarves, 100% destructible environments, procedurally-generated caves, and endless hordes of alien monsters. Work together to dig, explore, and fight your way through a massive cave system.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/548430/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 7 64 Bit", cpu: "2.4 GHz Dual Core", ram: "6 GB RAM", gpu: "NVIDIA GeForce GTX 460 or AMD Radeon HD 5770 /w 1GB VRAM", storage: "3 GB space" },
      recommended: { os: "Windows 10/11 64 Bit", cpu: "3.0 GHz Quad Core", ram: "8 GB RAM", gpu: "Nvidia GeForce GTX 970 / AMD Radeon R9 290", storage: "3 GB SSD" }
    },
    reviews: [
      { author: "DwarfMiner", rating: 5, comment: "ROCK AND STONE TO THE BONE! Friendliest community in all of gaming." },
      { author: "DrillerEngineer", rating: 5, comment: "Completely procedural destructible caves and high adrenaline extractions." }
    ]
  },
  {
    id: "zelda-tears-of-the-kingdom",
    title: "The Legend of Zelda™: Tears of the Kingdom",
    price: 69.99,
    discount: 0,
    rating: 5.0,
    genre: "Adventure",
    developer: "Nintendo EPD",
    releaseDate: "May 12, 2023",
    platforms: ["Switch"],
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    tagline: "An epic adventure across the land, skies, and depths of Hyrule awaits in Tears of the Kingdom.",
    description: "In this sequel to The Legend of Zelda: Breath of the Wild, you’ll decide your own path through the sprawling landscapes of Hyrule and the mysterious islands floating in the vast skies above. Master the Ultrahand ability to build limitless inventions.",
    screenshots: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "16 GB storage" },
      recommended: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "16 GB storage" }
    },
    reviews: [
      { author: "HyruleEngineer", rating: 5, comment: "The Ultrahand building physics are engineering witchcraft. Flawless 10/10." },
      { author: "LinkHero", rating: 5, comment: "Diving from the sky islands down into the Depths without a single loading screen is magic." }
    ]
  },
  {
    id: "zelda-breath-of-the-wild",
    title: "The Legend of Zelda™: Breath of the Wild",
    price: 59.99,
    discount: 20,
    rating: 5.0,
    genre: "Adventure",
    developer: "Nintendo EPD",
    releaseDate: "Mar 3, 2017",
    platforms: ["Switch"],
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    tagline: "Step into a world of discovery, exploration, and adventure in The Legend of Zelda: Breath of the Wild.",
    description: "Forget everything you know about The Legend of Zelda games. Step into a world of discovery, exploration, and adventure in The Legend of Zelda: Breath of the Wild, a boundary-breaking new game in the acclaimed series. Travel across vast fields, through forests, and to mountain peaks.",
    screenshots: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "14 GB storage" },
      recommended: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "14 GB storage" }
    },
    reviews: [
      { author: "ZeldaMaster", rating: 5, comment: "Redefined what open world game design could be. Masterpiece." },
      { author: "ClimberLink", rating: 5, comment: "Paragliding and chemistry engine interactions are unmatched." }
    ]
  },
  {
    id: "super-mario-odyssey",
    title: "Super Mario Odyssey™",
    price: 59.99,
    discount: 15,
    rating: 4.9,
    genre: "Adventure",
    developer: "Nintendo EPD",
    releaseDate: "Oct 27, 2017",
    platforms: ["Switch"],
    cover: "https://images.unsplash.com/photo-1612287233207-63a2a7f5b331?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1612287233207-63a2a7f5b331?auto=format&fit=crop&q=80&w=800",
    tagline: "Join Mario on a massive, globe-trotting 3D adventure with his new ally, Cappy!",
    description: "Explore incredible places far from the Mushroom Kingdom as you join Mario and his new ally Cappy on a massive, globe-trotting 3D adventure. Use amazing new abilities—like the power to capture and control objects, animals, and enemies—to collect Power Moons.",
    screenshots: [
      "https://images.unsplash.com/photo-1612287233207-63a2a7f5b331?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "6 GB storage" },
      recommended: { os: "Nintendo Switch OS", cpu: "Custom Nvidia Tegra X1", ram: "4 GB LPDDR4", gpu: "Custom Maxwell GPU", storage: "6 GB storage" }
    },
    reviews: [
      { author: "CappyJump", rating: 5, comment: "New Donk City festival and T-Rex captures are pure unadulterated joy!" },
      { author: "MarioFanatic", rating: 5, comment: "The tightest, most expressive 3D platforming controls ever made." }
    ]
  },
  {
    id: "astro-bot",
    title: "Astro Bot",
    price: 59.99,
    discount: 0,
    rating: 5.0,
    genre: "Action",
    developer: "Team ASOBI",
    releaseDate: "Sep 6, 2024",
    platforms: ["PS5"],
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    tagline: "Join ASTRO on a supersized space adventure in over 50 planets full of fun, danger and surprises.",
    description: "The PS5® mother ship has been attacked by ASTRO’s long-standing galactic nemesis, scrambling its wires and scattering the crew across space. Only ASTRO can make things right! Setting off on his biggest mission yet, he needs your help to rescue the stranded crew.",
    screenshots: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: { os: "PlayStation 5 OS", cpu: "Custom AMD Zen 2", ram: "16 GB GDDR6", gpu: "Custom AMD RDNA 2", storage: "66 GB SSD" },
      recommended: { os: "PlayStation 5 OS", cpu: "Custom AMD Zen 2", ram: "16 GB GDDR6", gpu: "Custom AMD RDNA 2", storage: "66 GB SSD" }
    },
    reviews: [
      { author: "DualSenseMaster", rating: 5, comment: "DualSense haptics are astonishing. Pure love letter to gaming history!" },
      { author: "PlayStationFan", rating: 5, comment: "Game of the Year 2024 without a doubt. Joy in every frame." }
    ]
  },
  {
    id: "assassins-creed-mirage",
    title: "Assassin's Creed Mirage",
    price: 49.99,
    discount: 50,
    rating: 4.7,
    genre: "Action",
    developer: "Ubisoft",
    releaseDate: "Oct 5, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
    tagline: "Experience the story of Basim in ninth-century Baghdad, returning to the roots of the series.",
    description: "Experience the story of Basim, a cunning street thief with nightmarish visions, seeking answers and justice as he navigates the bustling streets of ninth-century Baghdad. Through a mysterious, ancient organization known as the Hidden Ones, he will become a deadly Master Assassin.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i7-4790K / AMD Ryzen 5 1600", ram: "8 GB RAM", gpu: "Intel Arc A380 6GB / NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 570 4GB", storage: "40 GB space" },
      recommended: { os: "Windows 10/11 64-bit", cpu: "Intel Core i7-8700K / AMD Ryzen 5 3600", ram: "16 GB RAM", gpu: "Intel Arc A750 8GB / NVIDIA GeForce GTX 1660 Ti 6GB / AMD Radeon RX 5600 XT 6GB", storage: "40 GB SSD" }
    },
    reviews: [
      { author: "HiddenOne", rating: 5, comment: "Focus on stealth, parkour, and assassinations in Baghdad is wonderful." },
      { author: "EagleVision", rating: 4, comment: "Great return to classic Assassin's Creed feel." }
    ]
  },
  {
    id: "assassins-creed-valhalla",
    title: "Assassin's Creed Valhalla",
    price: 59.99,
    discount: 75,
    rating: 4.7,
    genre: "Action",
    developer: "Ubisoft Montreal",
    releaseDate: "Nov 10, 2020",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg",
    tagline: "Lead epic Viking raids against Saxon troops and fortresses across England.",
    description: "Become Eivor, a legendary Viking warrior on a quest for glory. Explore England’s Dark Ages as you raid your enemies, grow your settlement, and build your political power. Dual-wield powerful weapons such as axes, swords, and even shields.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10 (64-bit only)", cpu: "AMD Ryzen 3 1200 3.1 GHz / Intel Core i5-4460 3.2 GHz", ram: "8 GB (Dual-channel mode)", gpu: "AMD R9 380 4GB / NVIDIA GeForce GTX 960 4GB", storage: "160 GB space" },
      recommended: { os: "Windows 10/11 (64-bit only)", cpu: "AMD Ryzen 5 3600X 3.8 GHz / Intel Core i7-8700K 3.7 GHz", ram: "16 GB (Dual-channel mode)", gpu: "AMD RX 5700XT 8GB / NVIDIA GeForce RTX 2080 8GB", storage: "160 GB SSD" }
    },
    reviews: [
      { author: "VikingEivor", rating: 5, comment: "River raids and Saxon castle assaults are massive in scale." },
      { author: "OdinRaven", rating: 4, comment: "Engaging Norse mythology storylines with Odin." }
    ]
  },
  {
    id: "payday-3",
    title: "PAYDAY 3",
    price: 39.99,
    discount: 50,
    rating: 4.5,
    genre: "Shooter",
    developer: "Starbreeze Studios",
    releaseDate: "Sep 21, 2023",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1272080/header.jpg",
    heroImage: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1272080/header.jpg",
    tagline: "Step out of retirement back into the life of crime in the shoes of the Payday Gang.",
    description: "PAYDAY 3 is the much-anticipated sequel to one of the most popular co-op shooters ever. Since its release, PAYDAY-players have been reveling in the thrill of a perfectly planned and executed heist. That’s what makes PAYDAY a high-octane, co-op FPS experience without equal.",
    screenshots: [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1272080/header.jpg"
    ],
    specs: {
      minimum: { os: "Windows 10", cpu: "Intel Core i5-9400F", ram: "16 GB RAM", gpu: "Nvidia GTX 1650 (4 GB)", storage: "65 GB space" },
      recommended: { os: "Windows 10/11", cpu: "Intel Core i7-9700K", ram: "16 GB RAM", gpu: "Nvidia GTX 1080 (8GB)", storage: "65 GB SSD" }
    },
    reviews: [
      { author: "MaskedHeister", rating: 4, comment: "Stealth mechanics and guard manipulation are vastly improved over Payday 2." },
      { author: "DallasMedic", rating: 4, comment: "Gold & Sharke bank heist is classic Payday action." }
    ]
  }
];

export default gamesData;

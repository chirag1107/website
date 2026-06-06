const gamesData = [
  {
    id: "forza-horizon-6",
    title: "Forza Horizon 6",
    price: 69.99,
    discount: 10,
    rating: 4.9,
    genre: "Simulation",
    developer: "Playground Games",
    releaseDate: "Nov 10, 2026",
    platforms: ["PC", "Xbox Series X"],
    cover: "assets/forza_6_banner.png",
    heroImage: "assets/forza_6_banner.png",
    tagline: "Experience the ultimate driving festival across breathtaking landscapes.",
    description: "Forza Horizon 6 takes the legendary driving festival to stunning new heights. Explore a massive, open-world environment featuring diverse biomes, dynamic weather cycles, and hundreds of the world's greatest cars. Compete in thrilling races, customize your dream rides, and share your creations with a massive global community.",
    screenshots: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: {
        os: "Windows 10 64-bit (v1909 or higher)",
        cpu: "Intel i5-4460 or AMD Ryzen 3 1200",
        ram: "8 GB RAM",
        gpu: "NVidia GTX 970 or AMD RX 470",
        storage: "110 GB available space (SSD required)"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel i7-10700K or AMD Ryzen 7 3800XT",
        ram: "16 GB RAM",
        gpu: "NVidia RTX 3070 or AMD RX 6800 XT",
        storage: "110 GB NVMe SSD space"
      }
    },
    reviews: [
      { author: "GearHead", rating: 5, comment: "The physics are perfect, and the map is the best one yet. Truly a masterpiece!" },
      { author: "SpeedDemon", rating: 5, comment: "Breathtaking graphics and sound design. The engine sounds are so realistic!" },
      { author: "TrackRacer", rating: 4, comment: "Amazing car roster. Just wish there were more dirt racing events." }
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
    releaseDate: "Sep 17, 2013",
    platforms: ["PC", "PS5", "Xbox Series X"],
    cover: "assets/gta_v_banner.png",
    heroImage: "assets/gta_v_banner.png",
    tagline: "Enter the lives of three very different criminals who risk everything in a series of daring heists.",
    description: "Grand Theft Auto V for PC offers players the option to explore the award-winning world of Los Santos and Blaine County in resolutions of up to 4k and beyond, as well as the chance to experience the game running at 60 frames per second.",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: {
        os: "Windows 10 64-Bit",
        cpu: "Intel Core 2 Quad CPU Q6600 @ 2.40GHz / AMD Phenom 9850 Quad-Core Processor @ 2.5GHz",
        ram: "4 GB RAM",
        gpu: "NVIDIA 9800 GT 1GB / AMD HD 4870 1GB (DX 10, 10.1, 11)",
        storage: "90 GB available space"
      },
      recommended: {
        os: "Windows 10 64-Bit",
        cpu: "Intel Core i5 3470 @ 3.2GHz / AMD X8 FX-8350 @ 4GHz",
        ram: "8 GB RAM",
        gpu: "NVIDIA GTX 660 2GB / AMD HD 7870 2GB",
        storage: "90 GB available space"
      }
    },
    reviews: [
      { author: "Michael", rating: 5, comment: "One of the greatest open world games ever made. Los Santos is alive!" },
      { author: "Trevor", rating: 5, comment: "Insane action and chaos. Wreaking havoc never gets old." },
      { author: "Franklin", rating: 5, comment: "Great story, great characters, and amazing heist missions." }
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
    cover: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=800",
    tagline: "Be Greater. Experience the action-packed life of Peter Parker in New York.",
    description: "In Marvel’s Spider-Man Remastered, the worlds of Peter Parker and Spider-Man collide in an original action-packed story. Play as an experienced Peter Parker, fighting big crime and iconic villains in Marvel’s New York. Swing through vibrant neighborhoods and defeat villains with epic takedowns.",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i3-4160 or AMD equivalent",
        ram: "8 GB RAM",
        gpu: "NVIDIA GTX 950 or AMD Radeon RX 460",
        storage: "75 GB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel Core i5-4670 or AMD Ryzen 5 1600",
        ram: "16 GB RAM",
        gpu: "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB",
        storage: "75 GB SSD space"
      }
    },
    reviews: [
      { author: "WebSlinger", rating: 5, comment: "Swinging mechanics are absolutely perfect. The story is better than most movies!" },
      { author: "DailyBugle", rating: 4, comment: "A menace! But the game is incredibly fun to play." }
    ]
  },
  {
    id: "spider-man-2",
    title: "Marvel's Spider-Man 2",
    price: 69.99,
    discount: 0,
    rating: 4.9,
    genre: "Action",
    developer: "Insomniac Games",
    releaseDate: "Oct 20, 2023",
    platforms: ["PS5"],
    cover: "https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800",
    heroImage: "https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800",
    tagline: "Be Greater. Together. Peter Parker and Miles Morales return for an epic new adventure.",
    description: "Spider-Men Peter Parker and Miles Morales return for an exciting new adventure in the critically acclaimed Marvel’s Spider-Man franchise. Swing, jump, and utilize the new Web Wings to travel across Marvel’s New York, quickly switching between Peter Parker and Miles Morales to experience different stories and epic new powers, as the iconic villain Venom threatens to destroy their lives, their city, and the ones they love.",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      minimum: {
        os: "PS5 System Software",
        cpu: "Custom AMD Zen 2",
        ram: "16 GB GDDR6",
        gpu: "Custom AMD RDNA 2",
        storage: "90 GB SSD space required"
      },
      recommended: {
        os: "PS5 System Software",
        cpu: "Custom AMD Zen 2",
        ram: "16 GB GDDR6",
        gpu: "Custom AMD RDNA 2",
        storage: "90 GB SSD space required"
      }
    },
    reviews: [
      { author: "MilesM", rating: 5, comment: "Dual-character switching is seamless. Wielding the symbiote suit is insanely satisfying!" },
      { author: "VenomFan", rating: 5, comment: "Best superhero game ever made. Hands down." }
    ]
  }
];

export default gamesData;

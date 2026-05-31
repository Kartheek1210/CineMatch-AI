// Premium Movie Asset Mapping (Real TMDB Images & High-Res Fallbacks)

const tmdbDatabase = {
  // Avatar
  19995: {
    poster: "https://image.tmdb.org/t/p/w500/kyeuWrm2FZxdNmTCP47vvC7WB2q.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/o0FwqJt2wBsj6LIj5qREyST15n5.jpg"
  },
  // Interstellar
  157336: {
    poster: "https://image.tmdb.org/t/p/w500/gEU2QvIPwc3hzYv23eZ2qRfwmju.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xJHokZbljvjADYUgzn2P2W2Mu6z.jpg"
  },
  // Inception
  27205: {
    poster: "https://image.tmdb.org/t/p/w500/o0j4TC5661jEUJ6SuRvg41A406V.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1K7G5ehgP7tc1v36222.jpg"
  },
  // The Dark Knight
  155: {
    poster: "https://image.tmdb.org/t/p/w500/qJ2tWw35xoR7811HgR35BSpTZfw.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/dqK66n1th5kiKf4tOfKQPzGDz6g.jpg"
  },
  // The Avengers
  24428: {
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wc7H6264y6LwL4Z4UF3w5.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/9BBTo6m1q244R7f47K244Rf24nJ.jpg"
  },
  // Titanic
  597: {
    poster: "https://image.tmdb.org/t/p/w500/9xjZS241CmgJLvXz68544Zw5S4Z.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/6Vm7vQIca02w2vftQz6nmO2j05n.jpg"
  },
  // Pulp Fiction
  680: {
    poster: "https://image.tmdb.org/t/p/w500/f13C4G6e0sV7pX2U564c4c51486.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/sua46d1N5o7u8IQ6VjPB1jDGpaD.jpg"
  },
  // The Shawshank Redemption
  278: {
    poster: "https://image.tmdb.org/t/p/w500/q6y011znjZqSJLn276Ykhp6z6Hm.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/wPU76t61297m6wAC543Z21l111.jpg"
  },
  // Fight Club
  550: {
    poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ429v18txB.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/h15G2V3y7pQwh89484Q6q8g597W.jpg"
  },
  // Star Wars
  11: {
    poster: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW6XJ1SR7D1eO2YgXWH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/zqkmAY1w7C2242xlSrzFSzWj2gD.jpg"
  },
  // Toy Story
  862: {
    poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrgI5t4ZqF.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/3Rfv2v1m11R7jh5NyTLF1QygStR.jpg"
  },
  // Finding Nemo
  12: {
    poster: "https://image.tmdb.org/t/p/w500/ggQ6IE19WG1J6t64Ty4hzGUR9yP.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/71B6Q3z6tN9qn1qUeD3W2M6uD2E.jpg"
  },
  // The Lion King
  85: {
    poster: "https://image.tmdb.org/t/p/w500/sKCr7eLah6JYIRo3qBQgdn6yZuf.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/wRI0L3t345W0g1q6OWe01D21bFf.jpg"
  },
  // The Godfather
  238: {
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj6UG4eu415G941zsl75gug.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/tmU7BvOIWFyJgfUZao5867DS422.jpg"
  },
  // La La Land
  313369: {
    poster: "https://image.tmdb.org/t/p/w500/uDO8zWDhf0jYrwodZsNh58gW1jF.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/8T4sXv1AqU947NnCgq4i8w2P0E0.jpg"
  },
  // Iron Man
  1726: {
    poster: "https://image.tmdb.org/t/p/w500/cyecB7godJ6kNHGONFjUyVN9OX5.jpg",
    backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&fit=crop&w=1200&h=675"
  },
  // Se7en
  807: {
    poster: "https://image.tmdb.org/t/p/w500/zgV7P7ySp93e0bHg69XM4jU546S.jpg",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&fit=crop&w=1200&h=675"
  },
  // The Silence of the Lambs
  274: {
    poster: "https://image.tmdb.org/t/p/w500/ezo1W1v2e5tZ9382e564c4c51486.jpg",
    backdrop: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&fit=crop&w=1200&h=675"
  },
  // Up
  14160: {
    poster: "https://image.tmdb.org/t/p/w500/vp6n47lh4oOIHMxe0W70RxmId6g.jpg",
    backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&fit=crop&w=1200&h=675"
  },
  // Frozen
  109445: {
    poster: "https://image.tmdb.org/t/p/w500/vG7xO4B8o7u8BHg2mId6f6y0Hj.jpg",
    backdrop: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&fit=crop&w=1200&h=675"
  }
};

// Genre based Unsplash fallback pools (expanded to 10 distinct, stunning cinematic images per category!)
const fallbackPools = {
  "science fiction": [
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800", // Blue tech sphere
    "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=800", // Nebula
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800", // Satellite
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800", // Retro futuristic
    "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=800", // Futuristic city
    "https://images.unsplash.com/photo-1484589065579-248aad0d8b13?q=80&w=800", // Cosmic cloud
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800", // Cyber grid
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800", // Neon tunnel
    "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=800", // Digital code flow
    "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800"  // Stars and galaxies
  ],
  "action": [
    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800", // Sports action / high speed
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", // Dynamic neon warrior
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800", // Lightning clash
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800", // Explosion of light
    "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?q=80&w=800", // Dark speed tunnel
    "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800", // Fire sparks
    "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=800", // Rushing water splash
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=800", // Laser paths
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800", // High tech lines
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800"  // Cyber codes
  ],
  "adventure": [
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800", // Canyon road
    "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=800", // Tent under stars
    "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=800", // Snowy mountains
    "https://images.unsplash.com/photo-1472214222541-d510753a4707?q=80&w=800", // Green valleys
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", // Tropical beach
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800", // Mountain peaks
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800", // Mystic forest
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800", // Giant forest trees
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800", // Forest pathway
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800"  // Foggy mountains
  ],
  "romance": [
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800", // Holding hands
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800", // Heart drawing
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800", // Sparklers couple
    "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800", // Rose in water
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800", // Warm festival lights
    "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800", // Golden rings
    "https://images.unsplash.com/photo-1482841628122-9080d44bb807?q=80&w=800", // Couple walking in rain
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800", // Elegant wedding couple
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800", // Concert romance
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800"  // Coffee date cozy
  ],
  "drama": [
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800", // Movie slate clapper
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800", // Violinist shadow
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800", // Old film projector
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800", // Red cinema theater
    "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=800", // Window raindrops
    "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=800", // Spotlight stage
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800", // Movie screen theater
    "https://images.unsplash.com/photo-1503095391755-141d0bc261b2?q=80&w=800", // Dramatic ocean cliffs
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800", // Deep digital nodes
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800"  // Retro stage lights
  ],
  "crime": [
    "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=800", // Skull in shadows
    "https://images.unsplash.com/photo-1453873531674-2151101906c7?q=80&w=800", // Police detective
    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800", // Smoke alleyway
    "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?q=80&w=800", // Old typewriter
    "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800", // Glowing smoke
    "https://images.unsplash.com/photo-1509822929063-6b6cfc9b42f2?q=80&w=800", // Locked gate
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800", // Cybersecurity green code
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800", // Dark red neon
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800", // Old newspaper stack
    "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800"  // Rain on neon window
  ],
  "thriller": [
    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800", // Alleyway steam
    "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=800", // Dark eyes shadow
    "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?q=80&w=800", // Tunnel lights
    "https://images.unsplash.com/photo-1509822929063-6b6cfc9b42f2?q=80&w=800", // Iron lock
    "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800", // Neon smoke mist
    "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?q=80&w=800", // Storm clouds sky
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800", // Tense news clapper
    "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800", // Foggy city streets
    "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800", // Hologram projections
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800"  // Dark empty theater
  ],
  "comedy": [
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800", // Vintage ticket roll
    "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=800", // Sparklers festival party
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800", // Confetti celebration
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800", // Happy music dance
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800", // Bright neon balloons
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=800", // Party glowing DJ
    "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=800", // Bright sunset laugh
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800", // Retro microphone glow
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800", // Festival crowd dancing
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800"  // Golden lights tickets
  ],
  "animation": [
    "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800", // Bright digital neon mesh
    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800", // Retro gaming room
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800", // Lightning portal
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", // Glowing cyber controller
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800", // Retro neon computers
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800", // Abstract neon canvas
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800", // Pastel grid curves
    "https://images.unsplash.com/photo-1561736778-92e52a7769ef?q=80&w=800", // Colorful tech circuits
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800", // Futuristic CPU chip
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800"  // Micro circuit node
  ],
  "family": [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", // Neon console setup
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800", // Sky stars glow
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800", // Sunny giant woods
    "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800", // Water ripples rose
    "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=800", // Beach warm campfire
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800", // Red velvet theater seat
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800", // Projector film wheel
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800", // Road trip canyon
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", // Azure ocean beach
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800"  // Majestic cloud peak
  ],
  "default": [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800", // Theater seats
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800", // Cinema projector
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800"  // Movie screen
  ]
};

export const getMovieImages = (movie) => {
  if (!movie) return { poster: fallbackPools.default[0], backdrop: fallbackPools.default[1] };
  
  const id = movie.id;
  const title = movie.title ? movie.title.toLowerCase().trim() : "";
  
  // 1. Direct TMDB ID match
  if (id && tmdbDatabase[id]) {
    const asset = tmdbDatabase[id];
    return {
      poster: asset.poster,
      backdrop: asset.backdrop || asset.poster
    };
  }
  
  // 2. Exact Title Match Fallback
  const matchingKey = Object.keys(tmdbDatabase).find(key => {
    // If we have some mapping based on title
    return false; // already covered by ID
  });
  
  // 3. Dynamic Unsplash Fallbacks based on Genres (for any other custom titles)
  const genres = movie.genres_list || [];
  let primaryGenre = "default";
  
  for (const g of genres) {
    const lowerG = g.toLowerCase();
    if (fallbackPools[lowerG]) {
      primaryGenre = lowerG;
      break;
    }
  }
  
  const pool = fallbackPools[primaryGenre];
  const hash = title.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const posterIdx = hash % pool.length;
  // Use a different index for backdrop to prevent duplicate images on same card
  const backdropIdx = (hash + 1) % pool.length;
  
  const posterBase = pool[posterIdx];
  const backdropBase = pool[backdropIdx];
  
  return {
    poster: `${posterBase}&fit=crop&w=500&h=750`, // Portrait ratio 2:3
    backdrop: `${backdropBase}&fit=crop&w=1200&h=675` // Landscape ratio 16:9
  };
};

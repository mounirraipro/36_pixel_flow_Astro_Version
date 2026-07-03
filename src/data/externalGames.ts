export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  accent: string;
  accentClass: string;
};

const thumbnail = (slug: string) => "/game-thumbs/playgama/" + slug + ".webp";

export const externalGames = [
  {
    slug: "pixel-color-flow",
    title: "Pixel Color Flow",
    shortTitle: "Pixel Color",
    description: "Play Pixel Color Flow, a close color conveyor puzzle where cute pieces clear matching pixel cubes.",
    seoOverview: "Pixel Color Flow is the closest companion to Pixel Flow because it uses the same readable color-order puzzle loop. Players study the row of colored targets, send matching pieces at the right moment, and keep the conveyor from becoming crowded. It is a natural next game for players who like planning a sequence before committing a move.",
    howToPlay: "Watch the colored blocks and choose the matching piece when the conveyor lane can accept it. The goal is to remove each matching color without wasting a slot or sending the wrong color into the line. Keep checking the next targets so the board stays open.",
    strategyGuide: "Start with colors that appear in tight groups, then leave flexible colors for later. When several colors are available, choose the move that clears a lane or creates the most space for the next wave. Avoid spending a rare color unless it immediately connects with the target blocks.",
    playerTips: [
      "Clear grouped colors before isolated blocks.",
      "Keep one lane open for emergency moves.",
      "Check the next color before tapping quickly.",
      "Use slower moments to plan two moves ahead."
    ],
    category: "Color puzzle",
    thumbnail: thumbnail("pixel-color-flow"),
    iframeUrl: "https://pixel-color-flow.games.playgama.com/cmqg6k5ug00p5ln0hs44sbr1v/index.html?platform_id=playgama",
    accent: "#20b8d8",
    accentClass: "accent-sky",
  },
  {
    slug: "sort-the-colored-hexagons",
    title: "Sort The Colored Hexagons",
    shortTitle: "Hexagons",
    description: "Sort colorful hexagon stacks by matching hues, freeing space, and planning clean moves.",
    seoOverview: "Sort The Colored Hexagons keeps the focus on color logic. Instead of a conveyor, it asks players to organize layered hexagon stacks so matching colors collect together. It fits Pixel Flow players because every move has to preserve space for future color matches.",
    howToPlay: "Move hexagon groups between open spaces and compatible stacks. Matching colors can combine, while blocked colors have to wait until the top layer clears. Finish by organizing the board into clean color groups.",
    strategyGuide: "Use empty spaces as temporary parking, not storage. Move colors that unlock hidden layers first, then combine matching groups when the destination will stay useful. The best moves open future choices instead of only making one stack prettier.",
    playerTips: [
      "Protect empty spaces for awkward stacks.",
      "Expose buried colors before making final groups.",
      "Move the tallest blockers early.",
      "Merge only when the target stack remains useful."
    ],
    category: "Sorting",
    thumbnail: thumbnail("sort-the-colored-hexagons"),
    iframeUrl: "https://sort-the-colored-hexagons.games.playgama.com/cmks5vemu00yqly0gmudogxgm/index.html?platform_id=playgama",
    accent: "#f6b63d",
    accentClass: "accent-gold",
  },
  {
    slug: "screw-match",
    title: "Screw Match",
    shortTitle: "Screw Match",
    description: "Match colored screws to boxes and solve compact hardware puzzles with careful order planning.",
    seoOverview: "Screw Match is a color-matching puzzle with a mechanical theme. It asks players to remove screws in the right order and send them to matching containers. Pixel Flow fans will recognize the same pressure: a wrong color can clog the available space, while a smart sequence clears the board smoothly.",
    howToPlay: "Tap screws that can move, then match them with the correct color container. Some screws are blocked until nearby pieces are removed. Continue clearing by color until the board is empty.",
    strategyGuide: "Look for containers that are almost full and finish those first. Avoid freeing too many colors at once unless you have enough space for them. When a piece is blocked, remove the smallest chain of screws needed to open it.",
    playerTips: [
      "Finish near-complete containers first.",
      "Do not overload storage with mixed colors.",
      "Open blocked screws with short move chains.",
      "Scan all visible colors before tapping."
    ],
    category: "Logic",
    thumbnail: thumbnail("screw-match"),
    iframeUrl: "https://screw-match.games.playgama.com/cmfzhojfk00fojx0hresy722j/index.html?platform_id=playgama",
    accent: "#ff5e4d",
    accentClass: "accent-coral",
  },
  {
    slug: "nuts-puzzle-sort-by-color",
    title: "Nuts Puzzle: Sort By Color",
    shortTitle: "Nuts Sort",
    description: "Sort nuts by color on bolts, using empty pegs and clean sequencing to solve each puzzle.",
    seoOverview: "Nuts Puzzle: Sort By Color turns color planning into a bolt-and-nut sorting board. It is slower than Pixel Flow, but the mental skill is similar: keep track of colors, preserve open spaces, and avoid locking the last pieces behind a bad early move.",
    howToPlay: "Move a nut from one bolt to another when the destination is empty or has the same color on top. Group identical colors together until every bolt is solved.",
    strategyGuide: "Use one empty bolt as a buffer and another as a staging area when possible. Free buried colors before filling a bolt completely. A solved bolt is useful, but only if it does not trap colors needed elsewhere.",
    playerTips: [
      "Keep a buffer bolt open as long as possible.",
      "Uncover hidden colors before final sorting.",
      "Move repeated colors together in batches.",
      "Avoid filling every open slot too early."
    ],
    category: "Sorting",
    thumbnail: thumbnail("nuts-puzzle-sort-by-color"),
    iframeUrl: "https://nuts-puzzle-sort-by-color.games.playgama.com/cmlazouc200dhlw0hg2psdq4h/index.html?platform_id=playgama",
    accent: "#f6b63d",
    accentClass: "accent-gold",
  },
  {
    slug: "blockibo-color-blocks",
    title: "Blockibo: Color Blocks",
    shortTitle: "Blockibo",
    description: "Place color blocks, clear compact boards, and solve bright spatial puzzles.",
    seoOverview: "Blockibo: Color Blocks keeps the colorful look of Pixel Flow but shifts the challenge toward spatial placement. Players fit color blocks into tight layouts and look for the cleanest way to use every piece.",
    howToPlay: "Drag the available colored blocks onto the board. Pieces must fit the open space, and each placement changes what remains possible. Complete the objective by filling or clearing the required areas.",
    strategyGuide: "Place awkward shapes before the board gets crowded. Keep the center flexible and avoid isolated holes. When a piece has only one good home, use that information to organize the rest of the layout.",
    playerTips: [
      "Place large shapes while space is flexible.",
      "Avoid single-cell holes.",
      "Use rare shapes as anchors.",
      "Check the whole board before dropping a block."
    ],
    category: "Blocks",
    thumbnail: thumbnail("blockibo-color-blocks"),
    iframeUrl: "https://blockibo-color-blocks.games.playgama.com/cmnj3xkny006xma0gkttn1347/index.html?platform_id=playgama",
    accent: "#23cc88",
    accentClass: "accent-green",
  },
  {
    slug: "yarn-fever-unravel-puzzle",
    title: "Yarn Fever! Unravel Puzzle",
    shortTitle: "Yarn Fever",
    description: "Untangle colorful yarn paths by reading crossings, blockers, and the safest order.",
    seoOverview: "Yarn Fever! Unravel Puzzle uses color, order, and obstruction logic in a softer visual style. Pixel Flow players who enjoy planning before tapping will find a similar rhythm in choosing which strand to free first.",
    howToPlay: "Select yarn paths and move them through the board without creating new tangles. Clear blockers, open the safest route, and keep each color path readable.",
    strategyGuide: "Find the strand with the fewest blockers and clear it first. Work from outside paths toward the center, and avoid moves that tighten another strand. If a route looks trapped, free its crossing point before pulling it.",
    playerTips: [
      "Clear outside strands first.",
      "Watch crossing points before moving.",
      "Free blocked colors in small steps.",
      "Do not pull a strand into a tighter knot."
    ],
    category: "Logic",
    thumbnail: thumbnail("yarn-fever-unravel-puzzle"),
    iframeUrl: "https://yarn-fever-unravel-puzzle-83d0-1.games.playgama.com/cmkkuelj300xbkq0hxjgwjfik/index.html?platform_id=playgama",
    accent: "#8b5cf6",
    accentClass: "accent-violet",
  },
  {
    slug: "good-sort-master",
    title: "Good Sort Master: Triple Match",
    shortTitle: "Good Sort",
    description: "Sort items into clean triples by scanning shelves, freeing blockers, and matching sets.",
    seoOverview: "Good Sort Master: Triple Match is a tidy matching puzzle where players collect identical items into sets of three. It complements Pixel Flow because both games reward controlled scanning and careful use of limited space.",
    howToPlay: "Move visible items into the matching tray and complete triples to clear them. Hidden items become available as the shelf opens. The round ends when every required set has been matched.",
    strategyGuide: "Complete obvious triples first, but keep an eye on hidden spaces that may reveal better matches. Do not fill the tray with unrelated items. When in doubt, choose the item that opens the most shelf space.",
    playerTips: [
      "Finish triples instead of starting too many sets.",
      "Use matches that reveal hidden shelf slots.",
      "Keep tray space available.",
      "Scan for repeated shapes before choosing."
    ],
    category: "Matching",
    thumbnail: thumbnail("good-sort-master"),
    iframeUrl: "https://good-sort-master.games.playgama.com/cmd9aq1u6003mim0h6ts98f8f/index.html?platform_id=playgama",
    accent: "#f97316",
    accentClass: "accent-orange",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);

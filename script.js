// ═══════════════════════════════════════════════
//   AMAZON URL DATASET
// ═══════════════════════════════════════════════
const AMAZON_GRAPH = {
  "amazon.com": {
    url: "https://www.amazon.com/",
    label: "Home",
    category: "root",
    priority: 100,
    links: ["amazon.com/electronics","amazon.com/books","amazon.com/fashion","amazon.com/deals","amazon.com/prime","amazon.com/fresh"]
  },
  "amazon.com/electronics": {
    url: "https://www.amazon.com/s?rh=n:172282",
    label: "Electronics",
    category: "category",
    priority: 90,
    links: ["amazon.com/electronics/phones","amazon.com/electronics/laptops","amazon.com/electronics/cameras","amazon.com/electronics/audio"]
  },
  "amazon.com/books": {
    url: "https://www.amazon.com/s?rh=n:283155",
    label: "Books",
    category: "category",
    priority: 85,
    links: ["amazon.com/books/fiction","amazon.com/books/tech","amazon.com/books/bestsellers"]
  },
  "amazon.com/fashion": {
    url: "https://www.amazon.com/s?rh=n:7141123011",
    label: "Fashion",
    category: "category",
    priority: 80,
    links: ["amazon.com/fashion/men","amazon.com/fashion/women","amazon.com/fashion/kids"]
  },
  "amazon.com/deals": {
    url: "https://www.amazon.com/deals",
    label: "Today's Deals",
    category: "deals",
    priority: 95,
    links: ["amazon.com/deals/lightning","amazon.com/deals/prime","amazon.com/deals/clearance"]
  },
  "amazon.com/prime": {
    url: "https://www.amazon.com/prime",
    label: "Prime",
    category: "service",
    priority: 88,
    links: ["amazon.com/prime/video","amazon.com/prime/music","amazon.com/prime/reading"]
  },
  "amazon.com/fresh": {
    url: "https://www.amazon.com/fresh",
    label: "Fresh",
    category: "grocery",
    priority: 75,
    links: ["amazon.com/fresh/produce","amazon.com/fresh/dairy","amazon.com/fresh/snacks"]
  },

  // Level 2 — Electronics
  "amazon.com/electronics/phones": {
    url: "https://www.amazon.com/s?k=smartphones",
    label: "Smartphones",
    category: "subcategory",
    priority: 82,
    links: ["amazon.com/dp/iphone15","amazon.com/dp/pixel8","amazon.com/dp/samsung-s24"]
  },
  "amazon.com/electronics/laptops": {
    url: "https://www.amazon.com/s?k=laptops",
    label: "Laptops",
    category: "subcategory",
    priority: 80,
    links: ["amazon.com/dp/macbook-air","amazon.com/dp/dell-xps","amazon.com/dp/hp-spectre"]
  },
  "amazon.com/electronics/cameras": {
    url: "https://www.amazon.com/s?k=digital+cameras",
    label: "Cameras",
    category: "subcategory",
    priority: 70,
    links: ["amazon.com/dp/canon-eos","amazon.com/dp/sony-a7"]
  },
  "amazon.com/electronics/audio": {
    url: "https://www.amazon.com/s?k=headphones",
    label: "Audio",
    category: "subcategory",
    priority: 72,
    links: ["amazon.com/dp/sony-wh1000xm5","amazon.com/dp/airpods-pro"]
  },

  // Level 2 — Books
  "amazon.com/books/fiction": {
    url: "https://www.amazon.com/s?rh=n:4&bbn=4",
    label: "Fiction",
    category: "subcategory",
    priority: 70,
    links: ["amazon.com/dp/book-dune","amazon.com/dp/book-project-hail-mary"]
  },
  "amazon.com/books/tech": {
    url: "https://www.amazon.com/s?k=programming+books",
    label: "Tech Books",
    category: "subcategory",
    priority: 72,
    links: ["amazon.com/dp/book-clean-code","amazon.com/dp/book-grokking"]
  },
  "amazon.com/books/bestsellers": {
    url: "https://www.amazon.com/Best-Sellers-Books/zgbs/books",
    label: "Bestsellers",
    category: "subcategory",
    priority: 85,
    links: []
  },

  // Level 2 — Fashion
  "amazon.com/fashion/men": {
    url: "https://www.amazon.com/s?rh=n:1040658",
    label: "Men's Fashion",
    category: "subcategory",
    priority: 65,
    links: ["amazon.com/dp/levi-jeans","amazon.com/dp/nike-hoodie"]
  },
  "amazon.com/fashion/women": {
    url: "https://www.amazon.com/s?rh=n:1040660",
    label: "Women's Fashion",
    category: "subcategory",
    priority: 65,
    links: ["amazon.com/dp/summer-dress"]
  },
  "amazon.com/fashion/kids": {
    url: "https://www.amazon.com/s?rh=n:1040661",
    label: "Kids' Fashion",
    category: "subcategory",
    priority: 60,
    links: []
  },

  // Level 2 — Deals
  "amazon.com/deals/lightning": {
    url: "https://www.amazon.com/deals?dealType=LIGHTNING_DEAL",
    label: "Lightning Deals",
    category: "deals",
    priority: 92,
    links: []
  },
  "amazon.com/deals/prime": {
    url: "https://www.amazon.com/deals?dealType=PRIME_EXCLUSIVE",
    label: "Prime Deals",
    category: "deals",
    priority: 90,
    links: []
  },
  "amazon.com/deals/clearance": {
    url: "https://www.amazon.com/deals?dealType=CLEARANCE",
    label: "Clearance",
    category: "deals",
    priority: 75,
    links: []
  },

  // Level 2 — Prime
  "amazon.com/prime/video": {
    url: "https://www.amazon.com/Prime-Video",
    label: "Prime Video",
    category: "service",
    priority: 80,
    links: []
  },
  "amazon.com/prime/music": {
    url: "https://www.amazon.com/music",
    label: "Prime Music",
    category: "service",
    priority: 78,
    links: []
  },
  "amazon.com/prime/reading": {
    url: "https://www.amazon.com/kindle-dbs/fd/nonprime",
    label: "Prime Reading",
    category: "service",
    priority: 72,
    links: []
  },

  // Level 2 — Fresh
  "amazon.com/fresh/produce": {
    url: "https://www.amazon.com/fresh/produce",
    label: "Produce",
    category: "grocery",
    priority: 65,
    links: []
  },
  "amazon.com/fresh/dairy": {
    url: "https://www.amazon.com/fresh/dairy",
    label: "Dairy",
    category: "grocery",
    priority: 62,
    links: []
  },
  "amazon.com/fresh/snacks": {
    url: "https://www.amazon.com/fresh/snacks",
    label: "Snacks",
    category: "grocery",
    priority: 60,
    links: []
  },

  // Level 3 — Products
  "amazon.com/dp/iphone15":             { url: "https://www.amazon.com/dp/B0CHX1W1XY",  label: "iPhone 15",          category: "product", priority: 55, links: [] },
  "amazon.com/dp/pixel8":               { url: "https://www.amazon.com/dp/B0CGTJ12Z2",  label: "Google Pixel 8",     category: "product", priority: 54, links: [] },
  "amazon.com/dp/samsung-s24":          { url: "https://www.amazon.com/dp/B0CMD18P4X",  label: "Samsung S24",        category: "product", priority: 54, links: [] },
  "amazon.com/dp/macbook-air":          { url: "https://www.amazon.com/dp/B0CWDQKJ23",  label: "MacBook Air M3",     category: "product", priority: 58, links: [] },
  "amazon.com/dp/dell-xps":             { url: "https://www.amazon.com/dp/B0BL3PFQT4",  label: "Dell XPS 15",        category: "product", priority: 56, links: [] },
  "amazon.com/dp/hp-spectre":           { url: "https://www.amazon.com/dp/B0CQ7DL2DS",  label: "HP Spectre x360",   category: "product", priority: 55, links: [] },
  "amazon.com/dp/canon-eos":            { url: "https://www.amazon.com/dp/B09THKK16R",  label: "Canon EOS R8",       category: "product", priority: 52, links: [] },
  "amazon.com/dp/sony-a7":              { url: "https://www.amazon.com/dp/B0BHSZ9CNR",  label: "Sony A7 IV",         category: "product", priority: 53, links: [] },
  "amazon.com/dp/sony-wh1000xm5":       { url: "https://www.amazon.com/dp/B09XS7JWHH",  label: "Sony WH-1000XM5",   category: "product", priority: 57, links: [] },
  "amazon.com/dp/airpods-pro":          { url: "https://www.amazon.com/dp/B0BDHWDR12",  label: "AirPods Pro 2",      category: "product", priority: 58, links: [] },
  "amazon.com/dp/book-dune":            { url: "https://www.amazon.com/dp/0441013597",  label: "Dune",               category: "product", priority: 50, links: [] },
  "amazon.com/dp/book-project-hail-mary": { url: "https://www.amazon.com/dp/0593135229", label: "Project Hail Mary", category: "product", priority: 50, links: [] },
  "amazon.com/dp/book-clean-code":      { url: "https://www.amazon.com/dp/0132350882",  label: "Clean Code",         category: "product", priority: 50, links: [] },
  "amazon.com/dp/book-grokking":        { url: "https://www.amazon.com/dp/1617292230",  label: "Grokking Algorithms",category: "product", priority: 51, links: [] },
  "amazon.com/dp/levi-jeans":           { url: "https://www.amazon.com/dp/B0001WVEGW",  label: "Levi's 501 Jeans",  category: "product", priority: 48, links: [] },
  "amazon.com/dp/nike-hoodie":          { url: "https://www.amazon.com/dp/B09NKZV3K4",  label: "Nike Hoodie",        category: "product", priority: 47, links: [] },
  "amazon.com/dp/summer-dress":         { url: "https://www.amazon.com/dp/B07KQPN16D",  label: "Summer Dress",       category: "product", priority: 46, links: [] }
};

// ═══════════════════════════════════════════════
//   CONSTANTS & LOOKUP MAPS
// ═══════════════════════════════════════════════
const CATEGORY_STARTS = {
  home:        "amazon.com",
  electronics: "amazon.com/electronics",
  books:       "amazon.com/books",
  fashion:     "amazon.com/fashion",
  deals:       "amazon.com/deals"
};

const ALGO_DESCRIPTIONS = {
  bfs:      `<strong style="color:var(--amazon-orange)">Breadth-First Search</strong><br>Explores all pages at current depth before going deeper. Finds shortest path. Uses a <em>Queue (FIFO)</em>. Good for discovering site structure level by level.`,
  dfs:      `<strong style="color:var(--amazon-orange)">Depth-First Search</strong><br>Follows links as deep as possible before backtracking. Uses a <em>Stack (LIFO)</em>. Good for deep crawling specific branches — e.g. diving into a product category.`,
  priority: `<strong style="color:var(--amazon-orange)">Priority Queue Crawl</strong><br>Visits highest-priority pages first (home > category > product). Uses a <em>Max-Heap / Priority Queue</em>. Great for SEO crawls where important pages come first.`
};

const NODE_RADIUS = 22;

const CATEGORY_COLORS = {
  root:        '#FF9900',
  category:    '#00a8e1',
  deals:       '#e85d04',
  service:     '#8957e5',
  grocery:     '#1aa34a',
  subcategory: '#388bfd',
  product:     '#6e7681'
};

// ═══════════════════════════════════════════════
//   STATE
// ═══════════════════════════════════════════════
let canvas, ctx;
let nodes = {};     // id -> { x, y, state, depth, label, category, priority }
let edges = [];     // { from, to, active }
let crawlState  = { running: false, paused: false, algo: 'bfs', timer: null };
let visitedSet  = new Set();
let crawlQueue  = null;
let skippedCount = 0;
let startTime   = 0;

// ═══════════════════════════════════════════════
//   PRIORITY QUEUE CLASS
// ═══════════════════════════════════════════════
class PriorityQueue {
  constructor() { this.heap = []; }

  push(item) {
    this.heap.push(item);
    // Sort descending so index-0 is always the highest priority
    this.heap.sort((a, b) => b.priority - a.priority);
  }

  pop() { return this.heap.shift(); }

  get size() { return this.heap.length; }
}

// ═══════════════════════════════════════════════
//   GRAPH LAYOUT  (hierarchical, 4 levels)
// ═══════════════════════════════════════════════
function buildLayout() {
  const levels = {
    0: ["amazon.com"],
    1: ["amazon.com/electronics","amazon.com/books","amazon.com/fashion",
        "amazon.com/deals","amazon.com/prime","amazon.com/fresh"],
    2: [
      "amazon.com/electronics/phones","amazon.com/electronics/laptops",
      "amazon.com/electronics/cameras","amazon.com/electronics/audio",
      "amazon.com/books/fiction","amazon.com/books/tech","amazon.com/books/bestsellers",
      "amazon.com/fashion/men","amazon.com/fashion/women","amazon.com/fashion/kids",
      "amazon.com/deals/lightning","amazon.com/deals/prime","amazon.com/deals/clearance",
      "amazon.com/prime/video","amazon.com/prime/music","amazon.com/prime/reading",
      "amazon.com/fresh/produce","amazon.com/fresh/dairy","amazon.com/fresh/snacks"
    ],
    3: Object.keys(AMAZON_GRAPH).filter(k => k.startsWith("amazon.com/dp/"))
  };

  const W = canvas.width;
  const H = canvas.height;
  const padY   = 80;
  const layerH = (H - padY * 2) / 3;

  nodes = {};

  // Level 0 — root centred
  levels[0].forEach(id => {
    const d = AMAZON_GRAPH[id];
    nodes[id] = { id, x: W / 2, y: padY, state: 'idle', depth: 0,
                  label: d.label, category: d.category, priority: d.priority };
  });

  // Level 1 — evenly spaced
  levels[1].forEach((id, i) => {
    const d   = AMAZON_GRAPH[id];
    const n   = levels[1].length;
    const pad = 60;
    nodes[id] = { id,
      x: pad + (i / (n - 1)) * (W - pad * 2),
      y: padY + layerH,
      state: 'idle', depth: 1,
      label: d.label, category: d.category, priority: d.priority
    };
  });

  // Level 2 — cluster children under their parent's X
  const l2Groups = {
    "amazon.com/electronics": levels[2].filter(id => id.startsWith("amazon.com/electronics/")),
    "amazon.com/books":       levels[2].filter(id => id.startsWith("amazon.com/books/")),
    "amazon.com/fashion":     levels[2].filter(id => id.startsWith("amazon.com/fashion/")),
    "amazon.com/deals":       levels[2].filter(id => id.startsWith("amazon.com/deals/")),
    "amazon.com/prime":       levels[2].filter(id => id.startsWith("amazon.com/prime/")),
    "amazon.com/fresh":       levels[2].filter(id => id.startsWith("amazon.com/fresh/"))
  };

  levels[1].forEach(parentId => {
    const children = l2Groups[parentId] || [];
    const parentX  = nodes[parentId].x;
    children.forEach((cid, ci) => {
      if (!AMAZON_GRAPH[cid]) return;
      const offset = (ci - (children.length - 1) / 2) * 52;
      const d = AMAZON_GRAPH[cid];
      nodes[cid] = { id: cid,
        x: parentX + offset,
        y: padY + layerH * 2,
        state: 'idle', depth: 2,
        label: d.label, category: d.category, priority: d.priority
      };
    });
  });

  // Level 3 — products under their subcategory parent
  levels[3].forEach(id => {
    if (!AMAZON_GRAPH[id]) return;
    let parentId = null;
    for (const [pid, pdata] of Object.entries(AMAZON_GRAPH)) {
      if (pdata.links && pdata.links.includes(id)) { parentId = pid; break; }
    }
    const parentX = parentId && nodes[parentId] ? nodes[parentId].x : W / 2;
    const siblings = levels[3].filter(sid => {
      for (const [, pdata] of Object.entries(AMAZON_GRAPH)) {
        if (pdata.links && pdata.links.includes(id) && pdata.links.includes(sid)) return true;
      }
      return false;
    });
    const si     = siblings.indexOf(id);
    const offset = (si - (siblings.length - 1) / 2) * 44;
    const d = AMAZON_GRAPH[id];
    nodes[id] = { id,
      x: parentX + offset,
      y: padY + layerH * 3,
      state: 'idle', depth: 3,
      label: d.label, category: d.category, priority: d.priority
    };
  });

  // Build edge list
  edges = [];
  for (const [id, data] of Object.entries(AMAZON_GRAPH)) {
    (data.links || []).forEach(lid => {
      if (nodes[id] && nodes[lid]) {
        edges.push({ from: id, to: lid, active: false });
      }
    });
  }
}

// ═══════════════════════════════════════════════
//   DRAWING
// ═══════════════════════════════════════════════
function getNodeColor(node) {
  switch (node.state) {
    case 'processing': return '#00a8e1';
    case 'visited':    return '#1aa34a';
    case 'queued':     return crawlState.algo === 'priority' ? '#8957e5' : '#FF9900';
    case 'skipped':    return '#e53e3e';
    default:           return '#21262d';
  }
}

function draw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background grid
  ctx.strokeStyle = 'rgba(48,54,61,0.3)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  // Depth level labels + separator lines
  const padY   = 80;
  const layerH = (canvas.height - padY * 2) / 3;
  ['Root', 'Category', 'Subcategory', 'Product'].forEach((lbl, i) => {
    ctx.font      = '10px JetBrains Mono';
    ctx.fillStyle = 'rgba(139,148,158,0.5)';
    ctx.textAlign = 'left';
    ctx.fillText(`L${i}: ${lbl}`, 8, padY + layerH * i + 5);

    if (i > 0) {
      ctx.strokeStyle = 'rgba(48,54,61,0.5)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, padY + layerH * i - 30);
      ctx.lineTo(canvas.width, padY + layerH * i - 30);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });

  // Edges
  edges.forEach(edge => {
    const from = nodes[edge.from];
    const to   = nodes[edge.to];
    if (!from || !to) return;
    const isActive = from.state === 'visited' || from.state === 'processing';
    ctx.strokeStyle = isActive ? 'rgba(255,153,0,0.25)' : 'rgba(48,54,61,0.5)';
    ctx.lineWidth   = isActive ? 1.5 : 0.7;
    ctx.setLineDash(isActive ? [] : [3, 3]);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2;
    ctx.quadraticCurveTo(mx, my - 20, to.x, to.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arrowhead
    if (isActive) {
      const angle = Math.atan2(to.y - from.y, to.x - from.x);
      const ex = to.x - NODE_RADIUS * Math.cos(angle);
      const ey = to.y - NODE_RADIUS * Math.sin(angle);
      ctx.fillStyle = 'rgba(255,153,0,0.4)';
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - 8 * Math.cos(angle - 0.4), ey - 8 * Math.sin(angle - 0.4));
      ctx.lineTo(ex - 8 * Math.cos(angle + 0.4), ey - 8 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fill();
    }
  });

  // Nodes
  Object.values(nodes).forEach(node => {
    const color = getNodeColor(node);
    const r     = node.state === 'processing' ? NODE_RADIUS + 3 : NODE_RADIUS;

    if (node.state === 'processing') {
      ctx.shadowColor = color;
      ctx.shadowBlur  = 20;
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
    ctx.fillStyle   = node.state === 'idle' ? '#161b22' : color + '33';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth   = node.state === 'idle' ? 1 : 2.5;
    ctx.stroke();
    ctx.shadowBlur  = 0;

    // Small category-colour dot when idle
    if (node.state === 'idle') {
      const catColor = CATEGORY_COLORS[node.category] || '#6e7681';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = catColor + '88';
      ctx.fill();
    }

    // Label
    const shortLabel = node.label.length > 10 ? node.label.slice(0, 9) + '…' : node.label;
    ctx.font        = node.state === 'processing' ? 'bold 10px JetBrains Mono' : '9px JetBrains Mono';
    ctx.fillStyle   = node.state === 'idle' ? '#8b949e' : '#c9d1d9';
    ctx.textAlign   = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(shortLabel, node.x, node.y);

    // Priority badge (priority mode only)
    if (crawlState.algo === 'priority' && node.state === 'queued') {
      ctx.font      = 'bold 8px JetBrains Mono';
      ctx.fillStyle = '#fff';
      ctx.fillText(node.priority, node.x + r - 3, node.y - r + 3);
    }
  });
}

// ═══════════════════════════════════════════════
//   CRAWL — INIT
// ═══════════════════════════════════════════════
function initCrawl() {
  const startId = CATEGORY_STARTS[document.getElementById('startCategory').value];

  visitedSet.clear();
  skippedCount = 0;

  Object.values(nodes).forEach(n => n.state = 'idle');
  edges.forEach(e => e.active = false);

  const startNode = { id: startId, depth: 0, priority: AMAZON_GRAPH[startId].priority };

  if (crawlState.algo === 'priority') {
    crawlQueue = new PriorityQueue();
    crawlQueue.push(startNode);
  } else {
    // BFS uses shift() from front; DFS uses pop() from back — same array, different read end
    crawlQueue = [startNode];
  }

  if (nodes[startId]) nodes[startId].state = 'queued';
  updateStats();
}

// ═══════════════════════════════════════════════
//   CRAWL — STEP
// ═══════════════════════════════════════════════
async function stepCrawl() {
  if (crawlState.paused) return;

  const maxU  = parseInt(document.getElementById('maxSlider').value);
  const maxD  = parseInt(document.getElementById('depthSlider').value);
  const qSize = crawlQueue instanceof PriorityQueue ? crawlQueue.size : crawlQueue.length;

  if (qSize === 0 || visitedSet.size >= maxU) {
    finishCrawl();
    return;
  }

  let current;
  if (crawlState.algo === 'bfs') {
    current = crawlQueue.shift();   // FIFO — take from front
  } else if (crawlState.algo === 'dfs') {
    current = crawlQueue.pop();     // LIFO — take from back
  } else {
    current = crawlQueue.pop();     // Priority — always index-0 (highest score)
  }

  if (!current) { finishCrawl(); return; }

  // Skip if already visited
  if (visitedSet.has(current.id)) {
    if (nodes[current.id]) nodes[current.id].state = 'skipped';
    skippedCount++;
    draw();
    updateStats();
    scheduleNext();
    return;
  }

  // Skip if depth exceeded
  if (current.depth > maxD) {
    if (nodes[current.id]) nodes[current.id].state = 'skipped';
    skippedCount++;
    draw();
    updateStats();
    scheduleNext();
    return;
  }

  // Mark as processing
  if (nodes[current.id]) nodes[current.id].state = 'processing';
  draw();

  await sleep(parseInt(document.getElementById('speedSlider').value) * 0.6);

  // Mark as visited
  visitedSet.add(current.id);
  if (nodes[current.id]) nodes[current.id].state = 'visited';

  // Enqueue unvisited neighbours
  const data = AMAZON_GRAPH[current.id];
  if (data && data.links) {
    data.links.forEach(lid => {
      if (!visitedSet.has(lid) && nodes[lid]) {
        nodes[lid].state = 'queued';
        const child = { id: lid, depth: current.depth + 1, priority: AMAZON_GRAPH[lid]?.priority || 50 };
        crawlQueue instanceof PriorityQueue ? crawlQueue.push(child) : crawlQueue.push(child);
      }
    });
  }

  // Activate outgoing edges
  edges.forEach(e => { if (e.from === current.id) e.active = true; });

  draw();
  updateStats();
  updateProgress();
  scheduleNext();
}

function scheduleNext() {
  const delay = parseInt(document.getElementById('speedSlider').value);
  crawlState.timer = setTimeout(stepCrawl, delay * 0.4);
}

function finishCrawl() {
  crawlState.running = false;
  crawlState.paused  = false;
  document.getElementById('startBtn').disabled  = false;
  document.getElementById('pauseBtn').disabled  = true;
  document.getElementById('progressWrap').style.display = 'none';
  updateStats();
  draw();
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ═══════════════════════════════════════════════
//   STATS & PROGRESS
// ═══════════════════════════════════════════════
function updateStats() {
  document.getElementById('s-visited').textContent = visitedSet.size;
  const qSize = crawlQueue
    ? (crawlQueue instanceof PriorityQueue ? crawlQueue.size : crawlQueue.length)
    : 0;
  document.getElementById('s-queued').textContent  = qSize;
  const maxD = Math.max(0, ...Array.from(visitedSet).map(id => nodes[id]?.depth || 0));
  document.getElementById('s-depth').textContent   = maxD;
  document.getElementById('s-skipped').textContent = skippedCount;
}

function updateProgress() {
  const maxU = parseInt(document.getElementById('maxSlider').value);
  const pct  = Math.min(100, Math.round((visitedSet.size / maxU) * 100));
  document.getElementById('progFill').style.width   = pct + '%';
  document.getElementById('prog-pct').textContent   = pct + '%';
}

// ═══════════════════════════════════════════════
//   PUBLIC CONTROLS (called from HTML)
// ═══════════════════════════════════════════════
function setAlgo(algo) {
  crawlState.algo = algo;
  ['bfs', 'dfs', 'priority'].forEach(a => {
    document.getElementById('btn-' + a).classList.toggle('active', a === algo);
  });
  document.getElementById('algo-desc').innerHTML    = ALGO_DESCRIPTIONS[algo];
  document.getElementById('algoBadge').textContent  = algo.toUpperCase();
}

function startCrawl() {
  if (crawlState.running) return;
  crawlState.running = true;
  crawlState.paused  = false;
  startTime = Date.now();
  document.getElementById('startBtn').disabled  = true;
  document.getElementById('pauseBtn').disabled  = false;
  document.getElementById('progressWrap').style.display = 'block';
  initCrawl();
  scheduleNext();
}

function togglePause() {
  crawlState.paused = !crawlState.paused;
  document.getElementById('pauseBtn').textContent = crawlState.paused ? '▶ Resume' : '⏸ Pause';
  if (!crawlState.paused) scheduleNext();
}

function resetCrawl() {
  clearTimeout(crawlState.timer);
  crawlState.running = false;
  crawlState.paused  = false;
  visitedSet.clear();
  skippedCount = 0;
  document.getElementById('startBtn').disabled  = false;
  document.getElementById('pauseBtn').disabled  = true;
  document.getElementById('pauseBtn').textContent = '⏸ Pause';
  document.getElementById('progressWrap').style.display = 'none';
  Object.values(nodes).forEach(n => n.state = 'idle');
  edges.forEach(e => e.active = false);
  updateStats();
  draw();
}

// ═══════════════════════════════════════════════
//   TOOLTIP
// ═══════════════════════════════════════════════
function setupTooltip() {
  const tooltip = document.getElementById('tooltip');

  canvas.addEventListener('mousemove', e => {
    const rect   = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top)  * scaleY;

    let found = null;
    for (const node of Object.values(nodes)) {
      if (Math.sqrt((mx - node.x) ** 2 + (my - node.y) ** 2) < NODE_RADIUS + 5) {
        found = node; break;
      }
    }

    if (found) {
      const data   = AMAZON_GRAPH[found.id];
      const states = { idle: 'Not crawled', queued: 'In queue', processing: 'Crawling…', visited: '✓ Visited', skipped: 'Skipped' };
      tooltip.innerHTML = `
        <strong>${found.label}</strong>
        <div class="tp-url">${data?.url || found.id}</div>
        <div class="tp-status">
          Category: <span style="color:${CATEGORY_COLORS[found.category]}">${found.category}</span><br>
          State: ${states[found.state] || found.state}<br>
          Depth: ${found.depth}<br>
          Priority: ${found.priority}<br>
          Links: ${data?.links?.length || 0} outbound
        </div>`;
      tooltip.style.display = 'block';
      tooltip.style.left    = (e.clientX - rect.left + 16) + 'px';
      tooltip.style.top     = (e.clientY - rect.top  - 10) + 'px';
    } else {
      tooltip.style.display = 'none';
    }
  });

  canvas.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
}

// ═══════════════════════════════════════════════
//   INIT
// ═══════════════════════════════════════════════
window.addEventListener('load', () => {
  canvas = document.getElementById('graphCanvas');
  ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    buildLayout();
    draw();
  }

  window.addEventListener('resize', resize);
  resize();
  setupTooltip();

  document.getElementById('speedSlider').addEventListener('input', e => {
    document.getElementById('speedInd').textContent = e.target.value + 'ms / step';
  });

  // Animation loop
  (function animLoop() {
    if (crawlState.running && !crawlState.paused) draw();
    requestAnimationFrame(animLoop);
  })();
});
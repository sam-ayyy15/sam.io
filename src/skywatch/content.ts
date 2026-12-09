import type { Diagram } from "../components/PipelineDiagram";

// Written for people who want to understand the product, not audit it:
// what it is, what it's for, how it fits together, how it looks and what it
// was built with. Everything here comes from the SkyWatch Bharat repo.

export const LIVE = "https://sky-watch-bharat.vercel.app";
export const REPO = "https://github.com/sam-ayyy15/SkyWatch_Bharat";

export const facts = [
  { value: "5", label: "kinds of hazard" },
  { value: "5", label: "public data sources" },
  { value: "3×", label: "updated a day" },
  { value: "6", label: "pages to explore" },
];

export const intents = [
  {
    title: "Everything in one place",
    text: "Fires, earthquakes, floods, cyclones and air pollution side by side, instead of on five different agency websites.",
  },
  {
    title: "Made for India",
    text: "Every record is placed in an Indian state and district, so you can look up the place you care about.",
  },
  {
    title: "Easy to read",
    text: "It reads like a daily newspaper, in plain words, so you don't need to be a scientist to follow it.",
  },
  {
    title: "Honest about time",
    text: "It isn't live. It updates three times a day, and every page tells you when it last did.",
  },
];

export const hazards = [
  {
    name: "Fires",
    source: "NASA FIRMS",
    what: "See where crop and forest fires are burning, and which states have the most",
  },
  {
    name: "Earthquakes",
    source: "USGS",
    what: "Look up a quake near India, how strong it was and how deep it started",
  },
  {
    name: "Floods & droughts",
    source: "GDACS · NASA EONET",
    what: "Follow the disaster alerts that are still open, and how serious they are",
  },
  {
    name: "Cyclones",
    source: "GDACS · NASA EONET",
    what: "Watch a storm's path drawn across the map",
  },
  {
    name: "Air pollution",
    source: "OpenAQ",
    what: "Check how clean the air is in your city or state",
  },
];

export const architecture: Diagram = {
  caption:
    "Five public data sources feed a Python program that runs on GitHub Actions. It saves the cleaned data in a Supabase database and sends an email if something goes wrong. Older data is moved to an archive. The website on Vercel reads from the database.",
  nodes: [
    { id: "firms", x: 20, y: 14, label: "NASA FIRMS", sub: "fires" },
    { id: "usgs", x: 20, y: 89, label: "USGS", sub: "earthquakes" },
    { id: "eonet", x: 20, y: 164, label: "NASA EONET", sub: "natural events" },
    { id: "gdacs", x: 20, y: 239, label: "GDACS", sub: "disaster alerts" },
    { id: "oaq", x: 20, y: 314, label: "OpenAQ", sub: "air pollution" },
    { id: "etl", x: 215, y: 164, label: "Python program", sub: "GitHub Actions", accent: true },
    { id: "pg", x: 410, y: 89, label: "Database", sub: "Supabase" },
    { id: "hc", x: 410, y: 270, label: "Alerts", sub: "email if it breaks" },
    { id: "web", x: 600, y: 40, label: "Website", sub: "React · Vercel" },
    { id: "arc", x: 600, y: 170, label: "Archive", sub: "older data" },
  ],
  edges: [
    ["firms", "etl"],
    ["usgs", "etl"],
    ["eonet", "etl"],
    ["gdacs", "etl"],
    ["oaq", "etl"],
    ["etl", "pg"],
    ["etl", "hc"],
    ["pg", "web"],
    ["pg", "arc"],
  ],
};

export const roles = [
  {
    lead: "Collect.",
    rest: "Three times a day, a Python program asks all five sources for their latest data.",
  },
  {
    lead: "Clean.",
    rest: "It checks each record, places it in an Indian state and district, and puts the numbers in the same units.",
  },
  {
    lead: "Store.",
    rest: "The cleaned data goes into a database, and older data is moved to an archive instead of being thrown away.",
  },
  {
    lead: "Show.",
    rest: "The website reads the database and turns it into maps, charts and stories.",
  },
];

export const stages = [
  { name: "Collect", text: "Ask each of the five sources for its newest data." },
  { name: "Check", text: "Set aside anything broken, like a missing place or an impossible date." },
  { name: "Place", text: "Work out which Indian state and district each record belongs to." },
  { name: "Tidy", text: "Put every number in the same units, so they can be compared." },
  { name: "Save", text: "Store it in the database, ready for the website." },
];

export const decisions = [
  {
    title: "Checked before it's shown",
    body: "Each record is checked before it reaches the website. Anything broken is set aside with a note saying why, and the rest still goes through.",
  },
  {
    title: "No double counting",
    body: "Two agencies sometimes report the same flood or cyclone under different names. They are linked together, so it appears once.",
  },
  {
    title: "Nothing is thrown away",
    body: "To keep the database small, older data moves to an archive. It is only removed from the database after the archive copy has been checked.",
  },
  {
    title: "It speaks up when it breaks",
    body: "If a source stops answering or its data goes stale, an email goes out, and the website's status page shows which source is behind.",
  },
];

export const stack = [
  "Python",
  "GitHub Actions",
  "Supabase",
  "PostgreSQL",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "MapLibre",
  "deck.gl",
  "ECharts",
  "Three.js",
  "Vercel",
];

export const webArchitecture: Diagram = {
  caption:
    "A visitor opens the React website on Vercel. It fetches data from the Supabase database and draws it with map and chart libraries. When a link is shared in a chat app, a small Vercel function makes its preview.",
  nodes: [
    { id: "you", x: 20, y: 70, label: "You", sub: "any browser" },
    { id: "chat", x: 20, y: 270, label: "Chat app", sub: "a shared link" },
    { id: "app", x: 215, y: 70, label: "Website", sub: "React · Vercel", accent: true },
    { id: "fn", x: 215, y: 270, label: "Preview maker", sub: "Vercel function" },
    { id: "draw", x: 410, y: 20, label: "Maps", sub: "MapLibre · deck.gl" },
    { id: "charts", x: 410, y: 140, label: "Charts", sub: "ECharts" },
    { id: "db", x: 600, y: 170, label: "Database", sub: "Supabase" },
  ],
  edges: [
    ["you", "app"],
    ["app", "draw"],
    ["app", "charts"],
    ["app", "db"],
    ["chat", "fn"],
    ["fn", "db"],
  ],
};

export const webRoles = [
  {
    lead: "One website, six pages.",
    rest: "Built with React and TypeScript, styled with Tailwind CSS, and hosted on Vercel.",
  },
  {
    lead: "Straight from the database.",
    rest: "The website reads the data directly from Supabase, using access that can only read.",
  },
  {
    lead: "Maps and charts.",
    rest: "MapLibre and deck.gl draw the maps, ECharts draws the charts, and Three.js draws a 3D view of earthquakes.",
  },
  {
    lead: "Nice to share.",
    rest: "A shared link shows a proper preview in chat apps, made by a small Vercel function.",
  },
];

export const pages = [
  {
    label: "Page 1",
    title: "Overview",
    route: "/",
    image: "/images/skywatch/overview-light.webp",
    text: "The day's front page. A headline story written from the latest data, the newest events, and the city with the worst air.",
    tools: "React · Tailwind CSS",
  },
  {
    label: "Page 2",
    title: "Map",
    route: "/map",
    image: "/images/skywatch/map.webp",
    text: "Every hazard on one map. Turn layers on and off, pick how many days to show, and press play to watch fires appear over time. Open an earthquake to see a 3D view of how deep it was.",
    tools: "MapLibre · deck.gl · Three.js",
  },
  {
    label: "From the map or search",
    title: "State profile",
    route: "/state/uttar-pradesh",
    image: "/images/skywatch/state.webp",
    text: "One page for each state: its map, recent fires and earthquakes, alerts, and air quality city by city.",
    tools: "MapLibre · ECharts",
  },
  {
    label: "Page 3",
    title: "Analytics",
    route: "/analytics",
    image: "/images/skywatch/analytics.webp",
    text: "Charts of fires by day and by state, how often each hazard happens, and how air pollution changes over time. Each chart can also be read as a table.",
    tools: "ECharts",
  },
  {
    label: "Page 4",
    title: "Pipeline status",
    route: "/status",
    image: "/images/skywatch/pipeline.webp",
    text: "Shows whether each data source is healthy and when it last sent new data, so you know how fresh the numbers are.",
    tools: "React · Supabase",
  },
  {
    label: "Page 5",
    title: "Sources",
    route: "/sources",
    image: "/images/skywatch/sources.webp",
    text: "Where every number comes from: each agency, what it measures and how often it updates.",
    tools: "React",
  },
];

export const tools = [
  {
    group: "Collecting the data",
    items: [
      { name: "Python", use: "the program that collects and cleans the data" },
      { name: "GitHub Actions", use: "runs it automatically, three times a day" },
    ],
  },
  {
    group: "Storing it",
    items: [{ name: "Supabase", use: "the PostgreSQL database and the archive" }],
  },
  {
    group: "Building the website",
    items: [
      { name: "React + TypeScript", use: "the website itself" },
      { name: "Tailwind CSS", use: "the styling" },
      { name: "MapLibre + deck.gl", use: "the maps" },
      { name: "ECharts", use: "the charts" },
      { name: "Three.js", use: "the 3D earthquake view" },
    ],
  },
  {
    group: "Running it",
    items: [
      { name: "Vercel", use: "hosts the website" },
      { name: "Healthchecks.io", use: "sends an email if a run fails" },
    ],
  },
];

export const team = ["Samay Shetty", "Sherin Das", "Sumanth L", "Srujan BN"];

// ── The data pipeline, for engineers ──
// Taken from docs/data-pipeline.md and the code in pipeline/.

export const DEEP_DIVE = `${REPO}/blob/main/docs/data-pipeline.md`;

export const pipelineSpec = [
  { k: "Pattern", v: "Scheduled batch ETL" },
  { k: "Schedule", v: "Cron, 3 runs a day" },
  { k: "Language", v: "Python 3.11" },
  { k: "Orchestration", v: "GitHub Actions" },
  { k: "Storage", v: "PostgreSQL · SQLite archive" },
  { k: "Monitoring", v: "Run history · Healthchecks.io" },
];

// The architecture diagram, taken from the repo
// (pipeline/*.py, pipeline/migrations/*.sql, .github/workflows/*.yml).

export const flowSources = [
  { name: "NASA FIRMS", d: "Fire hotspots" },
  { name: "USGS", d: "Earthquakes" },
  { name: "NASA EONET", d: "Natural events" },
  { name: "GDACS", d: "Disaster alerts" },
  { name: "OpenAQ", d: "Air quality" },
];

export const flowStages: { name: string; d: string; pin?: number }[] = [
  { name: "Extract", d: "fetchers/" },
  { name: "Validate", d: "validate.py", pin: 2 },
  { name: "Transform", d: "normalize.py · geo.py", pin: 3 },
  { name: "Dedupe", d: "pipeline.py" },
  { name: "Load", d: "db.py · upsert", pin: 4 },
];

export const flowTables = ["events", "aqi_readings", "pipeline_runs"];
export const flowViews = ["events_canonical", "events_daily", "aqi_latest", "source_status"];

export const flowNotes = [
  {
    n: 1,
    title: "Scheduling",
    text: "GitHub Actions runs ingest.yml at 05:47, 13:47 and 21:47 IST. Each source is fetched and loaded separately.",
  },
  {
    n: 2,
    title: "Validation",
    text: "validate.py checks required fields, coordinates, timestamps and categories. Rows that fail are logged and skipped.",
  },
  {
    n: 3,
    title: "Transform",
    text: "Each point is matched to an Indian state and district with Shapely. Pollutant values are converted to CPCB units.",
  },
  {
    n: 4,
    title: "Load",
    text: "Rows are upserted into PostgreSQL on a fixed id, in batches of 500.",
  },
  {
    n: 5,
    title: "Duplicates",
    text: "Events reported by both GDACS and EONET are linked with duplicate_of. The events_canonical view shows each event once.",
  },
  {
    n: 6,
    title: "Archive",
    text: "archive.yml runs daily. It moves older rows into monthly SQLite files in Supabase Storage, then deletes them from the database.",
  },
  {
    n: 7,
    title: "Monitoring",
    text: "Each run writes one row per source to pipeline_runs. Healthchecks.io sends an email when a run fails.",
  },
];

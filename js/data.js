/* =====================================================================
   NYSAF 2027 Annual Meeting app — CONTENT
   ---------------------------------------------------------------------
   Everything attendees see lives in this one file, so it can be edited
   without touching the app code. Later this can be fed from a Google
   Sheet that NYSAF staff edit.

   Source: NYSAF 2027 agenda PDF (Reference/NYSAF_2027_Agenda.pdf) and
   the Saratoga Hilton floor map (Reference/Saratoga_Hilton_Floor_Plan.pdf).
   Session summaries are short paraphrases written for phones; NYSAF can
   supply official descriptions once they approve the app.

   Items marked  TODO / VERIFY  still need to be confirmed.
   Times are Eastern Standard Time (-05:00).
   ===================================================================== */

const EVENT = {
  name: "2027 NYSAF Annual Meeting",
  short: "NYSAF 2027",
  theme: "A State of Transition: New York's Changing Forest Sector",
  dates: "February 3–5, 2027",
  start: "2027-02-03T12:00:00-05:00",   // registration opens
  end:   "2027-02-05T16:30:00-05:00",   // last field trip ends
  venue: "Saratoga Hilton & Saratoga Springs City Center",
  address: "534 Broadway, Saratoga Springs, NY 12866", // VERIFY
  lat: 43.0832,
  lon: -73.7849,
  timeZone: "America/New_York",
  auctionFinalBids: "2027-02-05T10:30:00-05:00",
  days: [
    { id: "wed", label: "Wed", long: "Wednesday, Feb 3", date: "2027-02-03" },
    { id: "thu", label: "Thu", long: "Thursday, Feb 4",  date: "2027-02-04" },
    { id: "fri", label: "Fri", long: "Friday, Feb 5",    date: "2027-02-05" }
  ]
};

/* Rooms. `level` decides which map tab a room is on:
   hotel = Hilton lower level, cc = City Center upper level,
   tbd = not on the floor plan yet, offsite = field trip locations. */
const ROOMS = {
  "north-lobby":    { name: "North Lobby", level: "tbd", note: "Not labeled on the hotel floor plan. TODO: confirm with NYSAF (it may be the Upper Lobby near the front desk)." },
  "upper-lobby":    { name: "Upper Lobby", level: "hotel" },
  "lower-lobby":    { name: "Lower Lobby", level: "hotel", note: "Registration desk Thursday and Friday." },
  "gallery":        { name: "Gallery", level: "hotel", note: "Exhibitors, breakfast and coffee breaks. The corridor beside the Lower Lobby." },
  "cc-2ab":         { name: "City Center Meeting Rooms 2A & 2B", level: "cc", note: "Second floor of the Saratoga Springs City Center. All general sessions are here." },
  "broadway-12":    { name: "Broadway Ballroom 1-2", level: "hotel" },
  "broadway-34":    { name: "Broadway Ballroom 3-4", level: "hotel" },
  "saratoga-12":    { name: "Saratoga Ballroom 1-2", level: "hotel", note: "Off the Saratoga Foyer near the Main Entrance." },
  "travers":        { name: "Travers", level: "hotel" },
  "alabama":        { name: "Alabama", level: "hotel" },
  "whitney":        { name: "Whitney", level: "hotel" },
  "highrock":       { name: "Highrock", level: "hotel" },
  "winners-circle": { name: "Winners Circle", level: "tbd", note: "Silent auction & raffle. Not shown on the floor plan. TODO: confirm location." },
  "tbd":            { name: "Location to be announced", level: "tbd" },
  "big-bend":       { name: "Moreau Lake State Park (Big Bend Preserve)", level: "offsite", address: "Old Bend Rd, Fort Edward, NY 12828" },
  "tree-nursery":   { name: "Saratoga Tree Nursery", level: "offsite", address: "2369 NY-50, Saratoga Springs, NY 12866" }
};

const TYPES = {
  general:   { label: "General Session", color: "#204A2B" },
  breakout:  { label: "Breakout",        color: "#2F6B3E" },
  workshop:  { label: "Workshop",        color: "#6B4F2A" },
  meal:      { label: "Meals & Breaks",  color: "#B8862F" },
  meeting:   { label: "Meetings",        color: "#4A5A6A" },
  social:    { label: "Social",          color: "#8A4F6B" },
  auction:   { label: "Auction",         color: "#9A6A1F" },
  fieldtrip: { label: "Field Trip",      color: "#3E6B5E" },
  info:      { label: "Registration",    color: "#6A6A5A" }
};

/* Speakers are { name, org }. */
const SESSIONS = [
  /* ---------- Wednesday, Feb 3 ---------- */
  { id: "academy", day: "wed", allDay: true, dateLabel: "Mon Feb 1 – Wed Feb 3",
    start: "2027-02-03T00:00:00-05:00", end: "2027-02-03T00:00:00-05:00",
    title: "SAF Leadership Academy", type: "meeting", room: [],
    summary: "Runs Monday through Wednesday ahead of the Annual Meeting. TODO: times and room." },

  { id: "reg-wed", day: "wed", start: "2027-02-03T12:00:00-05:00", end: "2027-02-03T16:00:00-05:00",
    title: "Meeting Registration Open", type: "info", room: ["north-lobby"] },

  { id: "ws-a", day: "wed", start: "2027-02-03T12:30:00-05:00", end: "2027-02-03T16:30:00-05:00",
    title: "Workshop A: Introduction to GIS & QGIS", type: "workshop", room: ["travers"], fee: true,
    speakers: [ { name: "Sean Alexander", org: "Private Forest Stewardship Coordinator, NYSDEC" },
                { name: "DEC GIS Training Staff", org: "NYSDEC" } ],
    summary: "A beginner-friendly, hands-on start with free QGIS software: spatial data basics, finding your way around QGIS, bringing in and styling your own data, and making a print-ready map. Handy for 480a properties." },

  { id: "ws-b", day: "wed", start: "2027-02-03T12:30:00-05:00", end: "2027-02-03T16:30:00-05:00",
    title: "Workshop B: Audubon Forester Training — Managing Forests for Birds", type: "workshop", room: ["whitney"], fee: true,
    speakers: [ { name: "Suzanne Treyger", org: "Audubon Connecticut & New York" },
                { name: "Claire Mann", org: "Audubon Connecticut & New York" },
                { name: "Rosa Goldman", org: "Audubon Connecticut & New York" } ],
    summary: "Audubon's approach to managing forest habitat for priority bird species while balancing timber, water quality, recreation and resilience. Completes steps 1 and 2 of Audubon's Forester Endorsement Program." },

  { id: "ws-c", day: "wed", start: "2027-02-03T12:30:00-05:00", end: "2027-02-03T16:30:00-05:00",
    title: "Workshop C: Navigating DEC Lands & Forests Grant Opportunities", type: "workshop", room: ["alabama"], fee: true,
    speakers: [ { name: "Molly Hassett", org: "NYSDEC" }, { name: "Scott Moxham", org: "NYSDEC" },
                { name: "Ian Crisman", org: "NYSDEC" }, { name: "Sean Alexander", org: "NYSDEC" } ],
    summary: "A guided tour of DEC Lands & Forests grant programs: reading the Request for Applications, eligibility, match funding, project design, and the Statewide Financial System (SFS) portal." },

  { id: "exh-setup", day: "wed", start: "2027-02-03T14:00:00-05:00", end: "2027-02-03T17:00:00-05:00",
    title: "Exhibitor Set-up", type: "info", room: ["gallery"] },

  { id: "exec", day: "wed", start: "2027-02-03T17:00:00-05:00", end: "2027-02-03T20:00:00-05:00",
    title: "NYSAF Executive Committee Meeting", type: "meeting", room: ["highrock"] },

  /* ---------- Thursday, Feb 4 ---------- */
  { id: "reg-thu", day: "thu", start: "2027-02-04T07:30:00-05:00", end: "2027-02-04T17:00:00-05:00",
    title: "Meeting Registration Open", type: "info", room: ["lower-lobby"] },

  { id: "bkf-thu", day: "thu", start: "2027-02-04T07:30:00-05:00", end: "2027-02-04T08:30:00-05:00",
    title: "Continental Breakfast Buffet", type: "meal", room: ["gallery"], sponsor: "TBA" },

  { id: "auc-thu", day: "thu", start: "2027-02-04T08:00:00-05:00", end: "2027-02-04T17:00:00-05:00",
    title: "Silent Auction & Raffle", type: "auction", room: ["winners-circle"],
    summary: "Browse and bid all day. Final bids are due Friday at 10:30 AM." },

  { id: "gs1", day: "thu", start: "2027-02-04T08:45:00-05:00", end: "2027-02-04T09:00:00-05:00",
    title: "Welcome & Presentation of the NYSAF Chair's Commendation Award", type: "general", room: ["cc-2ab"],
    speakers: [ { name: "Marianne Patinelli-Dubay", org: "SUNY ESF & NYSAF Chair" },
                { name: "Jill Rahn", org: "SUNY ESF & NYSAF Chair-Elect" } ] },

  { id: "keynote", day: "thu", start: "2027-02-04T09:00:00-05:00", end: "2027-02-04T10:00:00-05:00",
    title: "Keynote Address: Steve Bick", type: "general", room: ["cc-2ab"],
    speakers: [ { name: "Steve Bick", org: "Northeast Forests LLC; The Forest Business School" } ],
    summary: "A Vermont consulting forester with more than 30 years across the whole forest products supply chain. He led a U.S. Forest Service study of the Northeast's forest products supply chain and its vulnerability to climate change, which became the book Wet Woods.",
    links: [ { label: "LoggingChance.com", url: "https://www.loggingchance.com/" } ] },

  { id: "brk-am-thu", day: "thu", start: "2027-02-04T10:00:00-05:00", end: "2027-02-04T10:30:00-05:00",
    title: "Morning Coffee Break", type: "meal", room: ["gallery"], sponsor: "TBA" },

  { id: "gs2", day: "thu", start: "2027-02-04T10:30:00-05:00", end: "2027-02-04T12:00:00-05:00",
    title: "State of NY Forests and Forestry", type: "general", room: ["cc-2ab"],
    speakers: [ { name: "Courtney Woods-Johnson", org: "Executive Director, ESFPA" },
                { name: "Fiona Watt", org: "Director of Lands and Forests, NYS DEC" } ] },

  { id: "lunch-thu", day: "thu", start: "2027-02-04T12:00:00-05:00", end: "2027-02-04T13:45:00-05:00",
    title: "Lunch & Awards Presentation", type: "meal", room: [], sponsor: "TBA",
    speakers: [ { name: "David Newman", org: "SUNY ESF (Moderator)" } ],
    summary: "Awards: NYSAF Forester of the Year · Society Commendation · Distinguished Service · Forestry Communications and Education Award · Young Forester Leadership.",
    note: "Room is not listed on the agenda. TODO: confirm." },

  { id: "gs3", day: "thu", start: "2027-02-04T14:00:00-05:00", end: "2027-02-04T15:15:00-05:00",
    title: "Restoring Fire's Role in Ecosystem Health: An Rx Fire Case Study in Barrens and Biodiversity", type: "general", room: ["cc-2ab"],
    speakers: [ { name: "Neil Gifford", org: "Conservation Director, Albany Pine Bush Preserve Commission" } ],
    summary: "Lessons from more than 30 years of bringing fire back to the Albany Pine Bush's pitch pine–scrub oak barrens, including the recovery of the Karner blue butterfly and the return of the eastern whip-poor-will, while lowering wildfire risk at the edge of the Capital." },

  { id: "brk-pm-thu", day: "thu", start: "2027-02-04T15:15:00-05:00", end: "2027-02-04T15:45:00-05:00",
    title: "Afternoon Coffee Break", type: "meal", room: ["gallery"], sponsor: "TBA" },

  { id: "bo1a", day: "thu", start: "2027-02-04T15:45:00-05:00", end: "2027-02-04T17:00:00-05:00",
    title: "Breakout 1A: Nobody Gets Left in the Woods", type: "breakout", room: ["cc-2ab"],
    speakers: [ { name: "Gabe DeBrita", org: "Panelist" }, { name: "Eric LaClair", org: "Panelist" },
                { name: "Pat Sadler", org: "Panelist" }, { name: "Mark Mowrey", org: "Panelist" },
                { name: "Kellen Murphy", org: "Panelist" }, { name: "Mark Keister", org: "Panelist" },
                { name: "Claire Mann", org: "Panelist" },
                { name: "Erika Scott, PhD", org: "Deputy Director, NY Center for Agricultural Medicine and Health; Northeast Center for Occupational Health and Safety; Bassett Healthcare Network" } ],
    summary: "A committee of foresters, formed after the loss of a colleague, shares a year of statewide outreach. Then Dr. Erika Scott covers resources for the physical and mental health of foresters and others who often work alone in remote places.",
    links: [ { label: "NY Center for Agricultural Medicine and Health", url: "https://www.nycamh.org/" } ] },

  { id: "bo1b", day: "thu", start: "2027-02-04T15:45:00-05:00", end: "2027-02-04T17:00:00-05:00",
    title: "Breakout 1B: Graduate Student Presentations", type: "breakout", room: ["broadway-12"] },

  { id: "mentor", day: "thu", start: "2027-02-04T17:15:00-05:00", end: "2027-02-04T18:30:00-05:00",
    title: "Mentorship Meetup", type: "social", room: ["broadway-34"],
    speakers: [ { name: "Terry Baker", org: "CEO, Society of American Foresters" } ],
    summary: "For students and mentors in the NYSAF Mentorship Program: meet your mentor in person and network in a smaller setting." },

  { id: "nyicf", day: "thu", start: "2027-02-04T17:30:00-05:00", end: "2027-02-04T19:00:00-05:00",
    title: "NY Institute of Consulting Foresters Meeting", type: "meeting", room: ["whitney"],
    speakers: [ { name: "Chris Prentis", org: "Organizer" } ] },

  { id: "esf-social", day: "thu", start: "2027-02-04T18:30:00-05:00", end: "2027-02-04T20:00:00-05:00",
    title: "SUNY ESF Alumni Social", type: "social", room: ["tbd"],
    note: "Location to be announced." },

  /* ---------- Friday, Feb 5 ---------- */
  { id: "bkf-fri", day: "fri", start: "2027-02-05T07:00:00-05:00", end: "2027-02-05T08:15:00-05:00",
    title: "Breakfast Buffet", type: "meal", room: ["saratoga-12"], sponsor: "TBA" },

  { id: "reg-fri", day: "fri", start: "2027-02-05T08:00:00-05:00", end: "2027-02-05T11:00:00-05:00",
    title: "Registration Open", type: "info", room: ["lower-lobby"] },

  { id: "caucus", day: "fri", start: "2027-02-05T08:30:00-05:00", end: "2027-02-05T08:50:00-05:00",
    title: "Chapter Caucuses", type: "meeting", room: ["travers", "alabama", "saratoga-12"],
    summary: "Adirondack: Travers · Central: Alabama · Iroquois, Lower Hudson, Western NY and Student Chapters: Saratoga Ballroom 1-2." },

  { id: "bo2a", day: "fri", start: "2027-02-05T09:00:00-05:00", end: "2027-02-05T10:15:00-05:00",
    title: "Breakout 2A: Rooted in Change — Growing a Stronger Forestry Profession", type: "breakout", room: ["travers", "alabama"],
    speakers: [ { name: "Claire Mann", org: "NY Women in Forestry" }, { name: "Emily Mills", org: "NY Women in Forestry" },
                { name: "Rebecca McBride", org: "NY Women in Forestry" } ],
    summary: "An interactive small-group session hosted by NY Women in Forestry on workplace culture, leadership, recruitment, retention, fieldwork and safety. Everyone is welcome." },

  { id: "bo2b", day: "fri", start: "2027-02-05T09:00:00-05:00", end: "2027-02-05T10:15:00-05:00",
    title: "Breakout 2B: DEC Forestry and Reforestation Policy and Program Updates", type: "breakout", room: ["broadway-12"],
    speakers: [ { name: "Jason Drobnack", org: "Bureau Chief, Bureau of Forest Resource Management, NYSDEC" },
                { name: "Molly Hassett", org: "NYSDEC" }, { name: "Scott Moxham", org: "NYSDEC" } ],
    summary: "Updates from DEC Lands & Forests on private lands, state forest and urban forestry programs, including the 480-a regulation changes and the Regenerate NY and Advancing Forest Markets grants. Includes Q&A." },

  { id: "bo2c", day: "fri", start: "2027-02-05T09:00:00-05:00", end: "2027-02-05T10:15:00-05:00",
    title: "Breakout 2C: Forest Health — Pressing Tree Pests & Diseases", type: "breakout", room: ["broadway-34"],
    summary: "The most pressing tree pests and diseases, and the tools available to treat them.",
    note: "Speakers to be announced." },

  { id: "auc-fri", day: "fri", start: "2027-02-05T09:00:00-05:00", end: "2027-02-05T10:30:00-05:00",
    title: "Silent Auction & Raffle — Final Bids at 10:30", type: "auction", room: ["winners-circle"] },

  { id: "brk-fri", day: "fri", start: "2027-02-05T10:15:00-05:00", end: "2027-02-05T10:45:00-05:00",
    title: "Morning Coffee Break", type: "meal", room: ["gallery"], sponsor: "TBA" },

  { id: "bo3a", day: "fri", start: "2027-02-05T10:45:00-05:00", end: "2027-02-05T12:00:00-05:00",
    title: "Breakout 3A: The Seedling Supply Chain — Species for Climate Resilience & Healthy Root Structure", type: "breakout", room: ["broadway-12"],
    speakers: [ { name: "Dr. Deborah Hillbert", org: "SUNY ESF" } ],
    summary: "Why so many planted trees fail: problems in the nursery supply chain, barriers to native species diversity, and how healthy root development helps young trees survive and mature." },

  { id: "bo3b", day: "fri", start: "2027-02-05T10:45:00-05:00", end: "2027-02-05T12:00:00-05:00",
    title: "Breakout 3B: Forest Economy", type: "breakout", room: ["broadway-34"],
    speakers: [ { name: "Jeffrey Kehoe", org: "NYS Agriculture & Markets; Wood Products Development Council" },
                { name: "Scott Moxham", org: "NYS DEC" }, { name: "Dr. Mariela Cavo", org: "" } ],
    summary: "The Wood Products Development Council's work; findings from the Glens Falls pulp mill closure survey and its regional impacts; and a new analysis of the forest products sector's contribution to New York's economy." },

  { id: "biz", day: "fri", start: "2027-02-05T12:00:00-05:00", end: "2027-02-05T13:30:00-05:00",
    title: "Business Meeting with Box Lunch", type: "meal", room: ["saratoga-12"], sponsor: "TBA" },

  { id: "ft1", day: "fri", start: "2027-02-05T12:30:00-05:00", end: "2027-02-05T16:30:00-05:00",
    title: "Field Trip 1: Invasive Species Management at Big Bend Preserve", type: "fieldtrip", room: ["big-bend"], fee: true,
    speakers: [ { name: "Jennifer Selfridge", org: "Restoration Ecologist, New York State Parks" } ],
    summary: "Starts indoors with products, application methods and best practices, then heads into the field to see demonstration plots and how well ongoing treatments are working.",
    note: "Pesticide certification credits: TBD. Dress for February in the field." },

  { id: "ft2", day: "fri", start: "2027-02-05T13:00:00-05:00", end: "2027-02-05T16:00:00-05:00",
    title: "Field Trip 2: Saratoga Tree Nursery", type: "fieldtrip", room: ["tree-nursery"], fee: true,
    speakers: [ { name: "Saratoga Tree Nursery staff", org: "NYS DEC" }, { name: "Dr. Deborah Hillbert", org: "SUNY ESF" } ],
    summary: "See the upcoming upgrades to the state tree nursery, and learn to read seedling root systems to judge their chances of survival. Useful for urban foresters and for reforestation professionals.",
    note: "Dress for February in the field." }
];

const CAUCUSES = [
  { chapter: "Adirondack Chapter",  room: "travers" },
  { chapter: "Central Chapter",     room: "alabama" },
  { chapter: "Iroquois Chapter",    room: "saratoga-12" },
  { chapter: "Lower Hudson Chapter",room: "saratoga-12" },
  { chapter: "Western NY Chapter",  room: "saratoga-12" },
  { chapter: "Student Chapters",    room: "saratoga-12" }
];

/* Announcements shown at the top of Home. Newest first. */
const ANNOUNCEMENTS = [
  { date: "2026-12-09", text: "This is a first draft of the meeting app. Times and rooms follow the current NYSAF agenda and may change." },
  { date: "2026-12-09", text: "SUNY ESF Alumni Social (Thu 6:30 PM): location to be announced." }
];

/* Nearby places. DRAFT: every entry needs to be verified (still open,
   address, winter hours) before launch. Walk times from the hotel are
   rough estimates. */
const PLACES = [
  { name: "Hotel Restaurant (on site)", cat: "food", walk: 0, address: "Saratoga Hilton, lower level", blurb: "Full-service restaurant inside the hotel, next to Highrock.", noDirections: true },
  { name: "Max London's", cat: "food", walk: 3, address: "466 Broadway, Saratoga Springs, NY", blurb: "Wood-fired and seasonal; good for a sit-down dinner." },
  { name: "15 Church", cat: "food", walk: 4, address: "15 Church St, Saratoga Springs, NY", blurb: "Upscale steak and seafood. Reservations recommended." },
  { name: "Wheatfields Restaurant & Wine Bar", cat: "food", walk: 5, address: "440 Broadway, Saratoga Springs, NY", blurb: "Fresh pasta and Italian, right on Broadway." },
  { name: "Putnam Market", cat: "food", walk: 5, address: "435 Broadway, Saratoga Springs, NY", blurb: "Gourmet market with sandwiches and prepared food to go." },
  { name: "Hattie's Restaurant", cat: "food", walk: 7, address: "45 Phila St, Saratoga Springs, NY", blurb: "Southern comfort food and fried chicken." },
  { name: "Sushi Thai Garden", cat: "food", walk: 7, address: "44 Phila St, Saratoga Springs, NY", blurb: "Sushi and Thai." },
  { name: "Olde Bryan Inn", cat: "food", walk: 8, address: "123 Maple Ave, Saratoga Springs, NY", blurb: "Classic American fare in a historic stone building. Group-friendly." },
  { name: "Circus Café", cat: "food", walk: 8, address: "392 Broadway, Saratoga Springs, NY", blurb: "Casual and lively; big menu." },

  { name: "The Merry Monk", cat: "bar", walk: 6, address: "84 Henry St, Saratoga Springs, NY", blurb: "Belgian beers and mussels." },
  { name: "Henry Street Taproom", cat: "bar", walk: 6, address: "86 Henry St, Saratoga Springs, NY", blurb: "Craft beer on tap." },
  { name: "Saratoga City Tavern", cat: "bar", walk: 7, address: "19 Phila St, Saratoga Springs, NY", blurb: "Big sports bar; good for groups." },
  { name: "Gaffney's", cat: "bar", walk: 8, address: "16 Caroline St, Saratoga Springs, NY", blurb: "Bar and restaurant on Caroline Street." },
  { name: "The Parting Glass", cat: "bar", walk: 8, address: "40 Lake Ave, Saratoga Springs, NY", blurb: "Irish pub with pub food." },
  { name: "Druthers Brewing Co.", cat: "bar", walk: 9, address: "381 Broadway, Saratoga Springs, NY", blurb: "Local brewpub with a full menu." },

  { name: "Mrs. London's Bakery", cat: "coffee", walk: 3, address: "464 Broadway, Saratoga Springs, NY", blurb: "Pastries and coffee." },
  { name: "Saratoga Coffee Traders", cat: "coffee", walk: 4, address: "447 Broadway, Saratoga Springs, NY", blurb: "Local coffee roaster." },
  { name: "Uncommon Grounds", cat: "coffee", walk: 7, address: "402 Broadway, Saratoga Springs, NY", blurb: "Coffee and bagels." }
];

const RESOURCES = [
  { label: "Society of American Foresters", url: "https://www.eforester.org/" },
  { label: "NYS DEC — Lands & Forests", url: "https://dec.ny.gov/" },
  { label: "LoggingChance.com (Steve Bick)", url: "https://www.loggingchance.com/" },
  { label: "Northeast Forests LLC", url: "https://www.northeastforests.com/" },
  { label: "The Forest Business School", url: "https://www.forestenterprise.org/" },
  { label: "NY Center for Agricultural Medicine and Health", url: "https://www.nycamh.org/" },
  { label: "511NY road conditions", url: "https://511ny.org/" }
];

/* Santoro's Logging — contact info only (no booth, no quote form).
   TODO: fill in phone and email; leave blank to hide them. */
const SANTOROS = {
  name: "Santoro's Logging",
  tagline: "Proud to support New York's forestry community",
  about: "Santoro's Logging is a New York logging company working alongside the foresters, landowners and mills that keep our forests healthy and productive. We're glad to bring this app to the 2027 NYSAF Annual Meeting.",
  phone: "",   // e.g. "(518) 555-0123"
  email: "",   // e.g. "info@santoroslogging.com"
  website: "https://santoroslogging.com",
  websiteLabel: "santoroslogging.com"
};

const SAFETY = {
  emergency: "911",
  hospital: { name: "Saratoga Hospital", address: "211 Church St, Saratoga Springs, NY 12866" }, // VERIFY
  frontDesk: "Hotel front desk: lower level, beside the Upper Lobby near the Broadway Entrance.",
  wifi: "TODO: meeting Wi-Fi network and password.",
  lostFound: "TODO: lost & found (likely the registration desk)."
};

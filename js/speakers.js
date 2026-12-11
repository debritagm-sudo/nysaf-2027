/* Speaker details, keyed by the name used in SESSIONS (data.js).
   Researched Dec 11, 2026; emails reviewed and approved individually from organization websites and public bios.
   Only professional, officially published contact info is included.
   Every speaker also gets an automatic "Find on LinkedIn" search button,
   so a wrong profile is never linked by mistake. */
const SPEAKERS_CHECKED = "Dec 11, 2026";

const SPEAKER_INFO = {
  "Steve Bick": {
    title: "Consulting Forester, Principal of Northeast Forests LLC; Director, The Forest Business School",
    bio: "Consulting forester with over 30 years in forestry and a Ph.D. in forest management and economics from Virginia Tech. He teaches business skills to forestry entrepreneurs, developed the PATH timber-harvest planning tool, and co-wrote UVM Extension's business-plan template for loggers.",
    email: "Steve@northeastforests.com",
    links: [
      { label: "UVM Extension: Forest Business", url: "https://www.uvm.edu/extension/forest-business" }
    ]
  },
  "Terry Baker": {
    title: "Chief Executive Officer, Society of American Foresters",
    bio: "SAF's CEO since 2018 and the first African American to lead the organization. He spent nearly 20 years with the U.S. Forest Service before joining SAF, and serves on the Sustainable Forestry Initiative board.",
    email: "terryb@safnet.org",
    links: [
      { label: "SAF profile", url: "https://eforester.org/Main/About/Terry_Baker.aspx" }
    ]
  },
  "Marianne Patinelli-Dubay": {
    title: "Environmental Philosophy Program Coordinator, SUNY ESF Newcomb Campus; NYSAF Chair",
    bio: "Writes and speaks widely on forest philosophy and old-growth forests, including a 2025 Northeastern Old Growth Conference talk and a keynote at the Foresters Forum in Idaho.",
    email: "mpatinelli@esf.edu",
    links: [
      { label: "ESF Northern Forest Institute profile", url: "https://www.esf.edu/nfi/people/patinelli-dubay.php" }
    ]
  },
  "Jill Rahn": {
    title: "SUNY ESF Heiberg Forest; NYSAF Chair-Elect",
    bio: "Forester at ESF's Heiberg research forest, where she handles forest management, timber marking and sales, outreach and the maple operation, and supports faculty research. Past chair of the Central New York SAF Chapter.",
    email: "jrahn@esf.edu",
    links: [
      { label: "ESF staff spotlight", url: "https://www.esf.edu/news/2022/staff-spotlight-jill-rahn.php" }
    ]
  },
  "Courtney Johnson-Woods": {
    title: "Executive Director, Empire State Forest Products Association (ESFPA)",
    bio: "Brings 30+ years of experience in the forest products industry to ESFPA, New York's trade association for forest landowners, loggers and wood products businesses.",
    email: "cwoods@esfpa.org",
    links: [
      { label: "ESFPA website", url: "https://www.esfpa.org" }
    ]
  },
  "Fiona Watt": {
    title: "Director, Division of Lands and Forests, NYS DEC; New York State Forester",
    bio: "Joined DEC in February 2023 after more than 25 years with the NYC Department of Parks & Recreation. As State Forester she leads DEC's management of state forest lands and forestry programs.",
    email: "fiona.watt@dec.ny.gov",
    links: [
      { label: "Profile (NY Urban Forestry Council)", url: "https://nysufc.org/meet-fiona-watt-nysdec-lands-forests-new-director-and-new-york-state-forester/2023/05/17/" },
      { label: "DEC Forests & Trees", url: "https://dec.ny.gov/nature/forests-trees" }
    ]
  },
  "David Newman": {
    title: "SUNY Distinguished Service Professor, SUNY ESF",
    bio: "Forest economist who taught at the University of Georgia for 19 years before ESF, chaired ESF's forestry department (2007–2018), and served as ESF's first Ombudsman. Ph.D. in natural resource economics from Duke.",
    email: "dnewman@esf.edu",
    links: [
      { label: "ESF faculty profile", url: "https://www.esf.edu/faculty/david-newman/" }
    ]
  },
  "Neil Gifford": {
    title: "Conservation Director, Albany Pine Bush Preserve Commission",
    bio: "Lead scientist for the Albany Pine Bush Preserve since 1997, overseeing management and research. Known for building the preserve's prescribed-fire program and for Karner blue butterfly recovery work.",
    email: "ngifford@albanypinebush.org",
    links: [
      { label: "Albany Pine Bush team", url: "https://albanypinebush.org/connect-our-team" },
      { label: "Fire Adapted Network article", url: "https://fireadaptednetwork.org/learning-burn-25-years-managing-albany-pine-bush/" }
    ]
  },
  "Erika Scott, PhD": {
    title: "Deputy Director, Northeast Center for Occupational Health and Safety (NYCAMH / Bassett Healthcare Network)",
    bio: "Researches injury surveillance and logging health and safety. With NYCAMH since 2009 and Deputy Director since 2016. Ph.D. in environmental and occupational health from the University at Albany.",
    email: "erika.scott@bassett.org",
    links: [
      { label: "Northeast Center team", url: "https://necenter.org/who-we-are/" },
      { label: "Bassett bio (PDF)", url: "https://www.bassett.org/sites/default/files/2020-05/Erika_Scott_PhD_Bio.pdf" }
    ]
  },
  "Suzanne Treyger": {
    title: "Senior Forest Program Manager, Audubon Connecticut & New York",
    bio: "Leads Audubon's forest bird conservation work in both states, including Bird-Friendly Maple and Woods, Wildlife & Warblers. M.S. in forest and natural resources management from SUNY ESF.",
    email: "suzanne.treyger@audubon.org",
    links: [
      { label: "Audubon staff page", url: "https://audubon.org/people/suzanne-treyger" }
    ]
  },
  "Claire Mann": {
    title: "Senior Associate, Forest Program, Audubon (New York)",
    bio: "Works with private landowners, foresters and conservation groups to improve forest bird habitat across New York. Leads Audubon's Bird-Friendly Maple Program and its Forester Training and Endorsement Program.",
    email: "claire.mann@audubon.org",
    links: [
      { label: "Audubon Q&A", url: "https://www.audubon.org/new-york/news/qa-claire-mann-new-audubon-forester" }
    ]
  },
  "Sean Alexander": {
    title: "Private Forest Stewardship Coordinator, NYS DEC",
    bio: "New York's coordinator for the federal Forest Stewardship Program, which helps private landowners get forest management plans and technical assistance.",
    email: "sean.alexander@dec.ny.gov",
    links: [
      { label: "USFS stewardship coordinators", url: "https://www.fs.usda.gov/about-agency/contact-us/forest-stewardship-state-coordinators" }
    ]
  },
  "Rosa Goldman": {
    title: "Senior Associate, Forest Program, Audubon (Connecticut & NY Hudson Valley)",
    bio: "Based in Connecticut, she works with private landowners and foresters on bird-friendly forest management across the state and into New York's Hudson Valley. Licensed forester in Connecticut with a master's from the Yale School of the Environment.",
    email: "rosa.goldman@audubon.org",
    links: [
      { label: "Audubon staff page", url: "https://audubon.org/people/rosa-goldman" }
    ]
  },
  "Chris Prentis": {
    title: "Consulting Forester, Owner of Lower Hudson Forestry Services (Nyack, NY)",
    bio: "Consulting forester serving private forest owners in the lower Hudson Valley. UMass Amherst forestry graduate, and the New York State Tree Farm Program's 2013 Inspector of the Year.",
    email: "chris@lowerhudsonforestry.com",
    links: [
      { label: "NY Tree Farm award", url: "https://treefarmsystem.org/chris-prentis---2013-new-york-state-tree-farm-inspector-of-the-year" }
    ]
  },
  "Rebecca McBride": {
    title: "Field Forester, Finch Forest Management; NY Women in Forestry",
    bio: "Field forester with Finch Forest Management since 2023. She plans, sets up and supervises timber harvests, maintains FSC and SFI certification on certified properties, and works with the recreational leasing program. B.S. in forest resource management from SUNY ESF; recently featured in Northern Logger magazine.",
    email: "becca0112@gmail.com",
    links: [
      { label: "Finch forestry staff", url: "https://www.finchpaper.com/professional-forestry-staff" }
    ]
  },
  "Jason Drobnack": {
    title: "Bureau Chief, Bureau of Forest Resource Management, NYS DEC",
    bio: "Previously DEC's Private Lands and Forest Utilization lead, and co-author of the U.S. Forest Service's 'New York Forests 2017' report.",
    email: "jason.drobnack@dec.ny.gov",
    links: [
      { label: "DEC Forest Products Utilization", url: "https://dec.ny.gov/nature/forests-trees/forest-products-utilization" }
    ]
  },
  "Ian Crisman": {
    title: "NYS DEC, Bureau of Forest Resource Management",
    bio: "Unit Management Plan coordinator and a contact for DEC's Strategic Plan for State Forest Management.",
    email: "ian.crisman@dec.ny.gov",
    links: [
      { label: "DEC State Forests", url: "https://dec.ny.gov/nature/forests-trees/state-forests" }
    ]
  },
  "Dr. Deborah Hilbert": {
    title: "Assistant Professor, Sustainable Resources Management, SUNY ESF",
    bio: "Runs ESF's Cities and Trees Lab (urban forestry and arboriculture) and has partnered with the City of Syracuse on tree plantings. Ph.D., University of Florida.",
    email: "drhilber@esf.edu",
    links: [
      { label: "ESF faculty profile", url: "https://www.esf.edu/faculty/hilbert/index.php" },
      { label: "Meet the faculty (ESF)", url: "https://www.esf.edu/news/2026/meet_the_faculty_deborah-hilbert.php" }
    ]
  },
  "Jeffrey Kehoe": {
    title: "Associate Environmental Analyst, NYS Agriculture & Markets; Wood Products Development Council",
    bio: "Agriculture & Markets staff contact for the state's Wood Products Development Council, which supports sustainable forestry and New York's wood products industry.",
    email: "Jeffrey.Kehoe@agriculture.ny.gov",
    links: [
      { label: "Wood Products Development Council", url: "https://woodproducts.ny.gov/about-wood-products-development-council-0" }
    ]
  },
  "Gabe DeBrita": {
    title: "Business Operations Forester, Santoro's Logging",
    links: [
      { label: "Santoro's Logging", url: "https://santoroslogging.com" }
    ],
    page: "#more/santoros"
  },
  // Emails below were supplied directly by Gabe (Dec 11, 2026).
  "Jennifer Selfridge": { email: "jennifer.selfridge@parks.ny.gov" },
  "Molly Hassett": { title: "NYS DEC", email: "Molly.Hassett@dec.ny.gov" },
  "Scott Moxham": { title: "NYS DEC", email: "scott.moxham@dec.ny.gov" },
  "Dr. Mariela Cavo": {
    title: "Assistant Professor, Sustainable Resources Management, SUNY ESF",
    bio: "Environmental economist studying New York's forest sector and the bioeconomy, including a forest sector economic contribution study funded by NYS Agriculture & Markets.",
    email: "mcavo@esf.edu",
    links: [
      { label: "ESF faculty profile", url: "https://www.esf.edu/faculty/cavo/index.php" }
    ]
  },
  "Eric LaClair": { title: "Baillie Lumber Co.", email: "ericlaclair@baillie.com" },
  "Pat Sadler": { title: "Forester, Woodwise Land Company (Scottsville, NY)", email: "woodwiseforester@gmail.com" },
  "Mark Mowrey": { title: "Retired Industrial/Procurement Forester", email: "mark.mowrey75@gmail.com" },
  "Kellen Murphy": { title: "Consulting Forester, Murphy Forest Management LLC", email: "murphyforestmanagement@gmail.com" },
  "Mark Keister": { title: "Consulting Forester, Keister Consulting Inc.", email: "markkeister4358@gmail.com" }
};

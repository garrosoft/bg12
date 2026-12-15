// =====================================================================
//  PLAYER PROFILE DATA — this is the only file you need to edit.
//
//  Tips:
//   - Keep the quotes "" around text and the commas at the end of lines.
//   - Leave a value as "" (empty) to hide it on the page.
//   - An empty list [] hides that whole section.
//   - After saving, refresh the page to see your changes.
// =====================================================================

window.PROFILE = {

  // Shown as "Updated ..." at the bottom of the page. Change it when you edit.
  updated: "December 2026",

  player: {
    firstName: "Brooklyn",
    lastName: "Garro",
    jersey: "12",
    gradYear: "2029",
    positionsShort: "WR / S",
    offense: "Wide Receiver",
    defense: "Safety",
    school: "Cedar Ridge High School",
    city: "Round Rock",
    state: "TX",
    club: "NS Elite Vipers",

    // Main action photo at the top. Use the photo optimizer (tools/photo-optimizer.html),
    // name the photo "hero", and put both files in the photos folder.
    heroPhoto: "photos/hero.webp",

    // Pink badges under the name. Put the strongest credential first.
    badges: [
      "All-Tournament Team · USA Football Stars and States 2026",
      "#1 in INTs · Bronze medal, Team Texas"
    ]
  },

  links: {
    email: "brooklyngarro2029@gmail.com",  // her dedicated recruiting email
    instagram: "brooklyngarro2029",  // just the handle, without the @
    fieldlevel: "",     // TBD. Paste the full link to her FieldLevel profile, e.g. "https://www.fieldlevel.com/app/profile/..."
    youtubeChannel: "", // full link to your YouTube channel or playlist (optional)
    hudl: ""            // full link to a Hudl profile (optional)
  },

  video: {
    // The ID is the part after "v=" in a YouTube link.
    // e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  "dQw4w9WgXcQ"
    youtubeId: "",
    title: "2026 Highlights",
    length: "",          // e.g. "3:12"
    poster: ""           // optional custom thumbnail, e.g. "photos/film-poster.webp"
  },

  // Major events, newest first. "featured: true" gives a card the pink outline.
  // stats: add only what you have. Empty values are hidden.
  // logo: a file in the logos folder (shown on a small white patch). Leave "" for none.
  bigStage: [
    {
      event: "USA Football Stars and States",
      year: "2026",
      team: "Team Texas · Girls 16U",
      location: "",
      result: "Bronze medal",
      honor: "All-Tournament Team",
      featured: true,
      logo: "",
      stats: [
        { label: "rec yds · 2nd overall", value: "229" },
        { label: "INTs · 1st overall", value: "3" },
        { label: "games", value: "5" }
      ]
    },
    {
      event: "Houston Texans Girls High School Flag Football",
      year: "2026",
      team: "Cedar Ridge Lady Raiders",
      location: "",
      result: "Playoffs, second round",
      honor: "",
      featured: false,
      logo: "logos/cedar-ridge.png",
      stats: []
    },
    {
      event: "NFL Flag Championships",
      year: "2026",
      team: "NS Elite Vipers · Girls 14U",
      location: "",
      result: "Second round",
      honor: "",
      featured: false,
      logo: "logos/ns-elite-vipers.png",
      stats: []
    },
    {
      event: "World Flag Championships",
      year: "2025",
      team: "NS Elite Vipers",
      location: "",
      result: "Semifinalist",
      honor: "",
      featured: false,
      logo: "logos/ns-elite-vipers.png",
      stats: []
    },
    {
      event: "AAU Junior Olympics",
      year: "2025",
      team: "NS Elite Vipers · Girls 15U / 14U",
      location: "",
      result: "Second round",
      honor: "",
      featured: false,
      logo: "logos/ns-elite-vipers.png",
      stats: []
    },
    {
      event: "NFL Flag Championships",
      year: "2025",
      team: "NS Elite Vipers · Girls 14U",
      location: "",
      result: "Second round",
      honor: "",
      featured: false,
      logo: "logos/ns-elite-vipers.png",
      stats: []
    }
  ],

  // Stopwatch and tape measure numbers. Blank ones are hidden.
  // "date" is when it was measured (coaches like to know).
  measurables: [
    { label: "Height", value: "", date: "" },
    { label: "40 yd", value: "", date: "" },
    { label: "Shuttle", value: "", date: "" },
    { label: "Vertical", value: "", date: "" }
  ],

  // Action photos. Use the photo optimizer, then list each file here.
  // The optimizer also makes a small "-thumb" version that the page loads automatically.
  gallery: [
    { src: "photos/action-6.webp", caption: "#12 · HighPoint Catch vs. Opponent · Tournament 2026" },
    { src: "photos/action-2.webp", caption: "USA Football Summer Series 2026" },
    { src: "photos/action-1.webp", caption: "All-Tournament Team, Stars and States" },
    { src: "photos/action-4.webp", caption: "" },
    { src: "photos/action-5.webp", caption: "" },
    { src: "photos/action-3.webp", caption: "" }
  ],

  teams: [
    { name: "Cedar Ridge Lady Raiders", detail: "High school · Coach Chris Capers", years: "1 season", logo: "logos/cedar-ridge.png" },
    { name: "NS Elite Vipers", detail: "Club · WR / S · Coach Zach Santiago", years: "2 seasons", logo: "logos/ns-elite-vipers.png" },
    { name: "Team Texas", detail: "Girls 16U · USA Football Stars and States", years: "2026", logo: "" }
  ],

  awards: [
    { name: "All-Tournament Team, USA Football Stars and States", year: "2026" },
    { name: "1st in interceptions (3), USA Football Stars and States", year: "2026" },
    { name: "2nd in receiving yards (229), USA Football Stars and States", year: "2026" },
    { name: "Bronze medal, Team Texas", year: "2026" },
    { name: "Semifinalist, World Flag Championships", year: "2025" }
  ],

  academics: {
    gpa: "4.0",
    gpaScale: "4.0",
    apHonors: "3",        // number of AP / honors classes
    intendedMajor: "",    // e.g. "Kinesiology"
    testScores: "",       // e.g. "PSAT 1200" (optional)
    honors: []            // e.g. ["Honor Roll 2025–26", "NHS"]
  },

  // Hidden until filled in. Add these once she registers.
  eligibility: {
    ncaaId: "",
    naiaId: ""
  },

  // Upcoming events. Format the date as YYYY-MM-DD.
  // Past events disappear from the page on their own.
  // e.g. { date: "2027-01-18", event: "Showcase name", location: "Dallas, TX" },
  schedule: [
  ],

  // People coaches can reach. Leave out phone numbers unless you want them public.
  contacts: [
    { role: "Player", name: "Brooklyn Garro", email: "brooklyngarro2029@gmail.com" },
    { role: "Parent", name: "Joe Garro", email: "jmgarro@gmail.com" },
    { role: "High school coach · Cedar Ridge", name: "Chris Capers", email: "" },
    { role: "Club coach · NS Elite Vipers", name: "Zach Santiago", email: "" }
  ]
};

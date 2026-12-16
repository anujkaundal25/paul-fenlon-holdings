export const biz = {
  name: "Paul Fenlon Holdings",
  url: "https://paulfenlonholdings.com",
  person: "Paige Bartholic",
  street: "3706 Bolfair Dr NW",
  city: "Atlanta, GA 30331, USA",
  email: "paige@paulfenlonholdings.com",
  phone: "+1 943-262-0254",
  tel: "+19432620254",
};

// Replace with the business's own profile URLs before launch.
export const social = [
  ["Instagram", "https://instagram.com"],
  ["Facebook", "https://facebook.com"],
  ["LinkedIn", "https://linkedin.com"],
];

export const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services#services"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

// All photography lives here, so any image can be swapped in one place.
// These are Unsplash stock photos: replace them with real event photos when you have them.
export const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  hero: "1510076857177-7470076d4098", // barn venue with chandelier
  ballroom: "1519167758481-83f550bb49b3",
  wedding: "1469371670807-013ccf25f16a", // rose-lined aisle
  couple: "1591604466107-ec97de577aff",
  rings: "1606800052052-a08af7148866",
  dress: "1519657337289-077653f724ed",
  gazebo: "1523438885200-e635ba2c371e",
  chairs: "1522673607200-164d1b6ce486",
  hands: "1465495976277-4387d4b0b4c6",
  florals: "1515934751635-c81c6bc9a2d8",
  corporate: "1587825140708-dfaf72ae4b04", // keynote stage
  conference: "1511578314322-379afb476865",
  networking: "1561489413-985b06da5bee",
  speaker: "1544531586-fde5298cdd40",
  private: "1527529482837-4698179dc6ce", // dinner toast
  cheers: "1519671482749-fd09be7ccebf",
  dinner: "1414235077428-338989a2e8c0",
  birthday: "1530103862676-de8c9debad1d",
  cake: "1464349095431-e9a21285b5f3",
  partyflat: "1478145787956-f6f12c59624d",
  special: "1511285560929-80b456fea0bc",
  coordination: "1519225421980-715cb0215aed", // styled reception tables
  tablescape: "1511795409834-ef04bbd61622",
  outdoor: "1530023367847-a683933f4172",
  catering: "1555244162-803834f70033",
  confetti: "1505236858219-8359eb29e329",
  planning: "1484480974693-6ca0a78fb36b",
  consult: "1522202176988-66273c2fd55f",
};

export const services = [
  {
    id: "corporate",
    name: "Corporate Events",
    title: "Corporate Event Planning",
    photo: "corporate",
    short: "Conferences, meetings, product launches and company celebrations, run with precision.",
    long: "We handle venue sourcing, vendor contracts, agendas and run-of-show, then stay on-site to keep everything on schedule, so your team can focus on guests, clients and the message.",
    includes: ["Venue sourcing and site visits", "Agenda and run-of-show", "Vendor and AV coordination", "Guest registration and flow", "On-site event management", "Post-event wrap-up"],
  },
  {
    id: "wedding",
    name: "Wedding Planning",
    title: "Wedding Planning",
    photo: "wedding",
    short: "A ceremony and reception that feel unmistakably like the two of you.",
    long: "From the first budget conversation to the last dance, we help you choose the venue, build the timeline, select vendors and direct the day, so every decision feels organized and unhurried.",
    includes: ["Budget and timeline planning", "Venue and vendor selection", "Design and décor direction", "Ceremony and reception flow", "Rehearsal coordination", "Day-of direction"],
  },
  {
    id: "private",
    name: "Private Celebrations",
    title: "Private Celebrations",
    photo: "private",
    short: "Dinners, reunions and gatherings, beautifully hosted.",
    long: "Whether it is an intimate dinner at home or a reunion for a hundred, we plan the menu, table styling and guest flow, so you can be a guest at your own party.",
    includes: ["Concept and theme", "Menu and catering", "Table styling and florals", "Guest flow and seating", "Entertainment", "Setup and breakdown"],
  },
  {
    id: "birthday",
    name: "Birthday Parties",
    title: "Birthday Parties",
    photo: "birthday",
    short: "Milestone birthdays marked with personality.",
    long: "Sweet sixteens, fortieths, surprise parties and everything in between. We match the theme, décor, catering and entertainment to the guest of honor.",
    includes: ["Custom themes", "Décor and balloons", "Cake and catering", "Entertainment booking", "Invitations and RSVPs", "Surprise coordination"],
  },
  {
    id: "special",
    name: "Special Occasions",
    title: "Special Occasions",
    photo: "special",
    short: "Engagements, anniversaries, showers and the moments that only happen once.",
    long: "We build a tailored concept around what you are celebrating, from proposal setups and engagement parties to showers, retirements and family gatherings.",
    includes: ["Proposal and engagement setups", "Anniversary celebrations", "Baby and bridal showers", "Graduation and retirement parties", "Family reunions", "Holiday gatherings"],
  },
  {
    id: "coordination",
    name: "Event Coordination",
    title: "Event Coordination",
    photo: "coordination",
    short: "Calm, capable management on the day.",
    long: "Already planned your event? We step in during the final weeks to confirm vendors, finalize the timeline and manage the day itself, solving problems quietly, whether or not we planned the event.",
    includes: ["Vendor confirmations", "Final timeline", "Rehearsal management", "Setup supervision", "Day-of point of contact", "Breakdown and wrap-up"],
  },
];

export const steps = [
  ["Discover", "We start with a conversation about your vision, guest list, budget and date."],
  ["Design", "We shape the concept: the look, the feel, the flow and the vendors to bring it to life."],
  ["Plan", "We manage bookings, timelines and details, and keep you updated at every step."],
  ["Celebrate", "On the day, we run the show. You enjoy the moment with your guests."],
];

export const faqs = [
  ["What types of events do you plan?", "Corporate events, weddings, private celebrations, birthday parties and special occasions such as engagements, showers and anniversaries. We also offer day-of event coordination for events you have planned yourself."],
  ["How far in advance should I reach out?", "As early as you can. Weddings and large corporate events are often planned six to twelve months ahead, while smaller parties can come together in a few weeks. Get in touch even if your date is close and we will tell you what is possible."],
  ["Can you work within my budget?", "Yes. We talk through your budget at the start and plan around it, recommending where to invest and where to save."],
  ["Can you help if I have already started planning?", "Absolutely. We can pick up where you are, or join only for the final weeks and the day itself through our event coordination service."],
  ["What happens after I send an inquiry?", `${biz.person} will get back to you to learn more about your event and arrange a consultation.`],
];

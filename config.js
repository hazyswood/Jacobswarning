// =====================================================================
//  JACOB’S WARNING: SITE SETTINGS
//  This is the ONLY file you need to edit.
//  Change the words between the "quote marks". Keep the quote marks,
//  commas and brackets. Leave a setting as "" to hide it.
//  To add another band member / shop item / gig, copy one whole
//  { ... }, line, paste it below, and change the words.
//  Photos go in the "images" folder. Use simple names, no spaces,
//  e.g.  "images/dave.jpg"
// =====================================================================
const SITE = {
  name: "Jacob’s Warning",
  tagline: "Live music. You’ve been warned.",
  adminLink: "",  // leave "" for automatic. Type "none" to hide the Admin link.
  email: "",   // booking email, e.g. "bookings@example.com"

  about: "Tell the Jacob’s Warning story here. Where the band formed, the sound you are known for, and what fans can expect from a live show.",

  social: {
    instagram: "https://www.instagram.com/jacobswarning/",
    spotify: "https://open.spotify.com/artist/5M1Y3QRQLcsOWhszLCT7T2",
    apple: "",
    youtube: "",
    other: ""
  },

  // Banner photo across the top of each page. 1920 x 1080 px JPG.
  banners: { about: "", shows: "", shop: "", contact: "" },

  // Instagram feed that updates by itself: paste the embed code or link
  // from a free SnapWidget (snapwidget.com) connected to @jacobswarning.
  instagramWidget: "",
  // OR use your own picture tiles (1080 x 1080 px JPG), each linking to a post:
  instagramTiles: [
    // { image: "images/ig1.jpg", link: "https://www.instagram.com/p/XXXX/" },
  ],

  // Google Calendar embed code (or just the https link inside it).
  // It updates by itself. Use a calendar that only holds gigs.
  calendarEmbed: "https://calendar.google.com/calendar/embed?src=53976e362f7b0e9137b11c6131f77dc45ba0cffdd709357d5bc4ece334931f49%40group.calendar.google.com&ctz=Australia%2FSydney",

  // Optional list of gigs for the home page "Next Shows". Date is YYYY-MM-DD.
  gigs: [
    // { date: "2026-12-31", time: "8:00 pm", title: "Venue, Town", note: "" },
  ],

  // Band members: photo 800 x 800 px square JPG. "name" is the title line.
  members: [
    { name: "Band Member Name", image: "", bio: "Short bio goes here." },
    { name: "Band Member Name", image: "", bio: "Short bio goes here." },
    { name: "Band Member Name", image: "", bio: "Short bio goes here." },
    { name: "Band Member Name", image: "", bio: "Short bio goes here." }
  ],

  // Shop: image 1000 x 1000 px. "link" is a Stripe Payment Link,
  // Shopify buy link or PayPal link for that item.
  shop: [
    // { title: "Band T-Shirt", price: 35, image: "images/shirt.jpg", description: "Black, sizes S to XL.", link: "https://buy.stripe.com/XXXX" },
  ],

  // Newsletter: create the sign-up form in Mailchimp, MailerLite or Brevo
  // (turn on double opt-in) and paste its sign-up page link here.
  newsletter: { link: "", embed: "", sender: "Jacob’s Warning", contact: "" },

  // Optional: your own privacy text. Leave "" to use the standard text.
  privacy: ""
};

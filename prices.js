// Load after app.js and bot.js.

// HOT ADVERTS: add one block for each paying business, between [ and ].
// {
//   name: "Business name",
//   offer: "Short offer",
//   image: "advert1.jpg",          // picture in the same folder
//   video: "advert1.mp4",          // short video (optional)
//   link: "https://wa.me/234XXXXXXXXXX",
//   ends: "2027-01-31",            // last day shown: year-month-day
// },
const HOT_ADS = [
];

// Star ratings removed
addRatingWidget = () => {};
renderFeatured();

const hot = document.createElement("section");
hot.className = "section wrap";
hot.id = "hot";
hot.innerHTML = '<span class="eyebrow">PAID PROMOTION</span><div class="section-title"><h2>🔥 Hot adverts</h2></div><div class="cards"></div>';
// An advert stays until the end of its "ends" day, Nigeria time
const live = HOT_ADS.filter(ad => !ad.ends || Date.now() <= Date.parse(ad.ends + "T23:59:59+01:00"));
const spots = live.length ? live : [{
  name: "Your business here",
  offer: "Be the first business people see.",
  link: "https://wa.me/2348136150914?text=" + encodeURIComponent("Hello, I want a hot advert"),
}];
spots.forEach(ad => {
  const card = document.createElement("article");
  card.className = "business-card featured-card";
  if (ad.video) {
    const video = document.createElement("video");
    video.src = ad.video;
    video.controls = video.muted = video.loop = video.autoplay = video.playsInline = true;
    video.preload = "metadata";
    if (ad.image) video.poster = ad.image; // shown before the video loads
    video.style.cssText = "width:100%;max-height:320px;background:#000;border-radius:8px";
    card.append(video);
  } else if (ad.image) {
    const img = document.createElement("img");
    img.src = ad.image;
    img.alt = ad.name;
    img.style.cssText = "width:100%;height:160px;object-fit:cover;border-radius:8px";
    card.append(img);
  }
  const title = document.createElement("h3");
  title.textContent = ad.name;
  const text = document.createElement("p");
  text.textContent = ad.offer;
  const link = document.createElement("a");
  link.className = "visit-link";
  link.href = ad.link;
  link.target = "_blank";
  link.rel = "sponsored noopener";
  link.textContent = live.length ? "See offer ↗" : "Advertise here ↗";
  card.append(title, text, link);
  hot.querySelector(".cards").append(card);
});
document.getElementById("categories").before(hot);

// Change your prices here.
const PLANS = [
  { naira: "₦5,000", usd: "$4" },    // Standard listing
  { naira: "₦15,000", usd: "$11" },  // Featured placement
  { naira: "₦30,000", usd: "$21", from: true }, // Custom promotion
];
const label = p => (p.from ? "From " : "") + p.naira + " (about " + p.usd + ") per month";

document.querySelectorAll("#packages .package").forEach((card, i) => {
  const plan = PLANS[i];
  if (!plan) return;
  const price = document.createElement("h3");
  price.textContent = label(plan);
  card.querySelector("p").before(price);
  const name = card.querySelector("h3").textContent;
  card.querySelector("a").href = "https://wa.me/2348136150914?text=" +
    encodeURIComponent("Hello, I want the " + name + ": " + label(plan));
});
document.querySelector("#packages .section-title p").textContent =
  "Prices are for one month. Contact us before you pay.";

assistant.price = "Standard listing: " + label(PLANS[0]) + ". Featured placement: " +
  label(PLANS[1]) + ". Custom promotion: " + label(PLANS[2]) + ".";
assistant.duration = "Each package runs for one month.";

// "Is Temu real?" answers for listed sites
const baseReply = getReply;
getReply = question => {
  const q = question.toLowerCase();
  const site = websites.find(w => w.name.length > 1 && q.includes(w.name.toLowerCase()));
  if (site && /\b(real|legit|scam|safe|fake|trust)/.test(q))
    return "Yes, " + site.name + " is a real company. Use only its official site or app, check reviews before you pay, and never share your PIN or OTP.";
  return baseReply(question);
};

// Showmax closed on 30 April 2026
const gone = websites.findIndex(w => w.name === "Showmax");
if (gone > -1) websites.splice(gone, 1);
document.getElementById("siteTotal").textContent = websites.length;
renderDirectory();
renderRecent();
document.querySelector("#latest .section-title p").textContent = "The newest entries in our directory.";

// APP VIDEOS: not paid adverts. Each plays the latest uploads from a YouTube channel.
// channel = a YouTube channel ID (starts with UC). Leave "" to show a link only.
const APP_VIDEOS = [
  { name: "ChatGPT", channel: "UCXZCJLdBC09xxGZ6gcdrc6A" },
  { name: "Gemini", channel: "UCFOnrKSLve7JFW_Y61t6aPw" },
  { name: "Claude", channel: "UCrDwWp7EBBv4NwvScIpBDOA" },
  { name: "Netflix", channel: "UCWOA1ZGywLbqmigxE4Qlvuw" },
];

const appSection = document.createElement("section");
appSection.className = "section wrap";
appSection.innerHTML = '<div class="section-title"><h2>App videos</h2><p>Videos from YouTube. These are not paid adverts.</p></div><div class="cards"></div>';
APP_VIDEOS.forEach(app => {
  const card = document.createElement("article");
  card.className = "business-card";
  if (app.channel) {
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube.com/embed/videoseries?list=UU" + app.channel.slice(2) + "&autoplay=1&mute=1&playsinline=1";
    frame.title = app.name + " videos";
    frame.loading = "lazy";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.style.cssText = "width:100%;aspect-ratio:16/9;border:0;border-radius:8px";
    card.append(frame);
  }
  const title = document.createElement("h3");
  title.textContent = app.name;
  const link = document.createElement("a");
  link.className = "visit-link";
  link.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(app.name + " official");
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Find on YouTube ↗";
  card.append(title, link);
  appSection.querySelector(".cards").append(card);
});
hot.before(appSection); // videos first, then Hot adverts

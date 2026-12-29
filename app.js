// TobilobaTech Advert Center - frontend directory demo.
// Replace or add directory entries inside this array.
const websites = [
  {name:"Jumia",category:"Shopping",description:"Shop electronics, fashion and everyday products.",url:"https://www.jumia.com.ng"},
  {name:"Konga",category:"Shopping",description:"Explore electronics, appliances and more.",url:"https://www.konga.com"},
  {name:"Amazon",category:"Shopping",description:"Shop products from around the world.",url:"https://www.amazon.com"},
  {name:"AliExpress",category:"Shopping",description:"Discover products from international sellers.",url:"https://www.aliexpress.com"},
  {name:"Temu",category:"Shopping",description:"Explore a wide range of products.",url:"https://www.temu.com"},
  {name:"eBay",category:"Shopping",description:"Browse new and pre-owned products.",url:"https://www.ebay.com"},
  {name:"Etsy",category:"Shopping",description:"Find handmade and creative products.",url:"https://www.etsy.com"},
  {name:"Samsung",category:"Technology",description:"Explore devices and technology.",url:"https://www.samsung.com"},
  {name:"Apple",category:"Technology",description:"Explore Apple products and services.",url:"https://www.apple.com"},
  {name:"HP",category:"Technology",description:"Computers, printers and accessories.",url:"https://www.hp.com"},
  {name:"Lenovo",category:"Technology",description:"Laptops and computing products.",url:"https://www.lenovo.com"},
  {name:"Dell",category:"Technology",description:"Computers and business technology.",url:"https://www.dell.com"},
  {name:"Slot",category:"Technology",description:"Phones, computers and accessories.",url:"https://slot.ng"},
  {name:"SHEIN",category:"Fashion",description:"Discover fashion and accessories.",url:"https://www.shein.com"},
  {name:"Nike",category:"Fashion",description:"Sportswear, shoes and accessories.",url:"https://www.nike.com"},
  {name:"Adidas",category:"Fashion",description:"Sports fashion and footwear.",url:"https://www.adidas.com"},
  {name:"Zara",category:"Fashion",description:"Modern fashion and clothing.",url:"https://www.zara.com"},
  {name:"ASOS",category:"Fashion",description:"Fashion and lifestyle collections.",url:"https://www.asos.com"},
  {name:"Netflix",category:"Entertainment",description:"Movies, documentaries and TV series.",url:"https://www.netflix.com"},
  {name:"Prime Video",category:"Entertainment",description:"Discover movies and television shows.",url:"https://www.primevideo.com"},
  {name:"YouTube",category:"Entertainment",description:"Videos, music and entertainment.",url:"https://www.youtube.com"},
  {name:"Showmax",category:"Entertainment",description:"Movies, series and entertainment.",url:"https://www.showmax.com"},
  {name:"Disney+",category:"Entertainment",description:"Discover movies and original shows.",url:"https://www.disneyplus.com"},
  {name:"Crunchyroll",category:"Entertainment",description:"Anime series and films.",url:"https://www.crunchyroll.com"},
  {name:"Spotify",category:"Music",description:"Music, podcasts and playlists.",url:"https://www.spotify.com"},
  {name:"Audiomack",category:"Music",description:"Discover African and international music.",url:"https://audiomack.com"},
  {name:"Boomplay",category:"Music",description:"Music streaming and playlists.",url:"https://www.boomplay.com"},
  {name:"Apple Music",category:"Music",description:"Discover music and artists.",url:"https://music.apple.com"},
  {name:"Chowdeck",category:"Food",description:"Explore food delivery services.",url:"https://chowdeck.com"},
  {name:"Glovo",category:"Food",description:"Food and delivery services.",url:"https://glovoapp.com"},
  {name:"Uber Eats",category:"Food",description:"Discover restaurants and food delivery.",url:"https://www.ubereats.com"},
  {name:"Bolt",category:"Transport",description:"Explore ride and transport services.",url:"https://bolt.eu"},
  {name:"inDrive",category:"Transport",description:"Discover transportation services.",url:"https://indrive.com"},
  {name:"Uber",category:"Transport",description:"Explore ride services.",url:"https://www.uber.com"},
  {name:"Wakanow",category:"Travel",description:"Discover flights and travel services.",url:"https://www.wakanow.com"},
  {name:"Booking.com",category:"Travel",description:"Explore hotels and accommodation.",url:"https://www.booking.com"},
  {name:"Airbnb",category:"Travel",description:"Discover accommodation around the world.",url:"https://www.airbnb.com"},
  {name:"Expedia",category:"Travel",description:"Explore travel and holiday services.",url:"https://www.expedia.com"},
  {name:"Coursera",category:"Education",description:"Online courses and learning.",url:"https://www.coursera.org"},
  {name:"Udemy",category:"Education",description:"Learn new skills online.",url:"https://www.udemy.com"},
  {name:"Khan Academy",category:"Education",description:"Free educational resources.",url:"https://www.khanacademy.org"},
  {name:"edX",category:"Education",description:"Online learning and courses.",url:"https://www.edx.org"},
  {name:"W3Schools",category:"Education",description:"Learn web development and programming.",url:"https://www.w3schools.com"},
  {name:"Jobberman",category:"Jobs",description:"Explore employment opportunities.",url:"https://www.jobberman.com"},
  {name:"LinkedIn",category:"Jobs",description:"Professional networking and careers.",url:"https://www.linkedin.com"},
  {name:"Fiverr",category:"Jobs",description:"Discover freelance services.",url:"https://www.fiverr.com"},
  {name:"Upwork",category:"Jobs",description:"Freelance work and professional services.",url:"https://www.upwork.com"},
  {name:"Steam",category:"Gaming",description:"Discover PC games.",url:"https://store.steampowered.com"},
  {name:"PlayStation",category:"Gaming",description:"Explore PlayStation games and services.",url:"https://www.playstation.com"},
  {name:"Xbox",category:"Gaming",description:"Discover Xbox gaming.",url:"https://www.xbox.com"},
  {name:"Epic Games",category:"Gaming",description:"Discover games and game development.",url:"https://store.epicgames.com"},
  {name:"Facebook",category:"Social Media",description:"Connect with people and communities.",url:"https://www.facebook.com"},
  {name:"Instagram",category:"Social Media",description:"Photos, videos and social discovery.",url:"https://www.instagram.com"},
  {name:"TikTok",category:"Social Media",description:"Short videos and entertainment.",url:"https://www.tiktok.com"},
  {name:"X",category:"Social Media",description:"News, conversations and updates.",url:"https://x.com"},
  {name:"Snapchat",category:"Social Media",description:"Connect through photos and videos.",url:"https://www.snapchat.com"},
  {name:"Namecheap",category:"Web Services",description:"Domains and web services.",url:"https://www.namecheap.com"},
  {name:"Hostinger",category:"Web Services",description:"Website hosting and domains.",url:"https://www.hostinger.com"},
  {name:"GoDaddy",category:"Web Services",description:"Domains and website services.",url:"https://www.godaddy.com"},
  {name:"Cloudflare",category:"Web Services",description:"Internet infrastructure and security.",url:"https://www.cloudflare.com"},
  {name:"Canva",category:"Design",description:"Create graphics and designs.",url:"https://www.canva.com"},
  {name:"Figma",category:"Design",description:"Design websites and interfaces.",url:"https://www.figma.com"},
  {name:"Adobe",category:"Design",description:"Creative software and tools.",url:"https://www.adobe.com"},
  {name:"ChatGPT",category:"AI & Productivity",description:"AI assistant for learning and productivity.",url:"https://chatgpt.com"},
  {name:"Gemini",category:"AI & Productivity",description:"Google AI assistant.",url:"https://gemini.google.com"},
  {name:"Claude",category:"AI & Productivity",description:"AI assistant and productivity tools.",url:"https://claude.ai"},
  {name:"Perplexity",category:"AI & Productivity",description:"AI-powered information discovery.",url:"https://www.perplexity.ai"}
];

const featured = [
  {name:"AgroFarmz",category:"Agriculture",description:"Explore AgroFarmz online.",url:"https://agrofarmz.netlify.app",featured:true}
];

const $ = id => document.getElementById(id);
let activeCategory = "All";
let searchTerm = "";

function safeHost(url) {
  try { return new URL(url).hostname.replace(/^www\./,""); }
  catch { return ""; }
}

// Local demo rating storage. These ratings stay in this browser only.
const RATINGS_STORAGE_KEY = "tobilobatech_advert_center_ratings_v1";

function readRatings() {
  try {
    const saved = JSON.parse(localStorage.getItem(RATINGS_STORAGE_KEY) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    console.warn("Could not read saved ratings:", error);
    return {};
  }
}

function writeRatings(data) {
  try {
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save ratings:", error);
    return false;
  }
}

function starText(value) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  return "★".repeat(filled) + "☆".repeat(5 - filled);
}

function addRatingWidget(card, item) {
  const widget = document.createElement("div");
  widget.className = "rating-widget";

  function paint() {
    widget.replaceChildren();
    const allRatings = readRatings();
    const reviews = Array.isArray(allRatings[item.url]) ? allRatings[item.url] : [];
    const count = reviews.length;
    const average = count
      ? reviews.reduce((total, review) => total + Number(review.rating || 0), 0) / count
      : 0;

    const summary = document.createElement("div");
    summary.className = "rating-summary";

    const stars = document.createElement("span");
    stars.className = "rating-stars";
    stars.textContent = count ? starText(average) : "☆☆☆☆☆";
    stars.setAttribute("aria-label", count ? `${average.toFixed(1)} out of 5 stars` : "No ratings yet");

    const score = document.createElement("span");
    score.className = "rating-score";
    score.textContent = count ? `${average.toFixed(1)} (${count} ${count === 1 ? "rating" : "ratings"})` : "No ratings yet";

    summary.append(stars, score);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "rating-toggle";
    toggle.textContent = "Rate & review";
    toggle.setAttribute("aria-expanded", "false");

    const panel = document.createElement("div");
    panel.className = "rating-panel";
    panel.hidden = true;

    const prompt = document.createElement("p");
    prompt.className = "rating-prompt";
    prompt.textContent = "How would you rate this website?";

    const starPicker = document.createElement("div");
    starPicker.className = "star-picker";
    starPicker.setAttribute("role", "group");
    starPicker.setAttribute("aria-label", "Choose a rating from one to five stars");

    let selectedRating = 0;
    const starButtons = [];
    for (let value = 1; value <= 5; value++) {
      const starButton = document.createElement("button");
      starButton.type = "button";
      starButton.className = "star-choice";
      starButton.textContent = "★";
      starButton.setAttribute("aria-label", `${value} ${value === 1 ? "star" : "stars"}`);
      starButton.setAttribute("aria-pressed", "false");
      starButton.addEventListener("click", () => {
        selectedRating = value;
        starButtons.forEach((button, index) => {
          button.classList.toggle("selected", index < value);
          button.setAttribute("aria-pressed", String(index < value));
        });
      });
      starButtons.push(starButton);
      starPicker.append(starButton);
    }

    const reviewLabel = document.createElement("label");
    reviewLabel.className = "review-label";
    reviewLabel.textContent = "Your review (optional)";

    const reviewInput = document.createElement("textarea");
    reviewInput.rows = 3;
    reviewInput.maxLength = 300;
    reviewInput.placeholder = "Share a helpful comment (up to 300 characters)...";
    reviewInput.setAttribute("aria-label", "Your review");
    reviewLabel.append(reviewInput);

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "rating-submit";
    saveButton.textContent = "Submit rating";
    saveButton.addEventListener("click", () => {
      if (!selectedRating) {
        status.textContent = "Please choose a star rating first.";
        return;
      }

      const current = readRatings();
      const list = Array.isArray(current[item.url]) ? current[item.url] : [];
      list.push({
        rating: selectedRating,
        comment: reviewInput.value.trim(),
        date: new Date().toISOString()
      });
      current[item.url] = list.slice(-100);

      if (!writeRatings(current)) {
        status.textContent = "Your browser could not save this rating. Check its storage settings.";
        return;
      }

      paint();
    });

    const status = document.createElement("p");
    status.className = "rating-status";
    status.setAttribute("role", "status");

    const note = document.createElement("small");
    note.className = "rating-note";
    note.textContent = "Demo: ratings are saved only in this browser, not shared with other visitors.";

    panel.append(prompt, starPicker, reviewLabel, saveButton, status, note);

    toggle.addEventListener("click", () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
      toggle.textContent = opening ? "Close review" : "Rate & review";
    });

    widget.append(summary, toggle, panel);

    if (count) {
      const recent = document.createElement("div");
      recent.className = "recent-reviews";
      const heading = document.createElement("b");
      heading.textContent = "Recent reviews";
      recent.append(heading);

      reviews.slice(-2).reverse().forEach(review => {
        const entry = document.createElement("div");
        entry.className = "review-entry";
        const reviewStars = document.createElement("span");
        reviewStars.className = "review-entry-stars";
        reviewStars.textContent = starText(Number(review.rating));
        const reviewText = document.createElement("p");
        reviewText.textContent = review.comment || "Rating submitted without a written comment.";
        entry.append(reviewStars, reviewText);
        recent.append(entry);
      });

      widget.append(recent);
    }
  }

  paint();
  card.append(widget);
}

function makeCard(item, isFeatured=false) {
  const card = document.createElement("article");
  card.className = "business-card" + (isFeatured ? " featured-card" : "");
  const top = document.createElement("div");
  top.className = "card-top";
  const img = document.createElement("img");
  img.className = "site-icon";
  img.alt = "";
  img.loading = "lazy";
  img.src = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(safeHost(item.url)) + "&sz=128";
  img.onerror = () => { img.hidden = true; };
  const label = document.createElement("span");
  label.className = isFeatured ? "paid-badge" : "category-label";
  label.textContent = isFeatured ? "FEATURED" : item.category;
  top.append(img,label);

  const title = document.createElement("h3");
  title.textContent = item.name;
  const desc = document.createElement("p");
  desc.textContent = item.description;
  const link = document.createElement("a");
  link.className = "visit-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Visit website ↗";
  card.append(top,title,desc);
  addRatingWidget(card, item);
  card.append(link);
  return card;
}

function renderFeatured() {
  const grid = $("featuredGrid");
  grid.replaceChildren();
  featured.forEach(item => grid.append(makeCard(item,true)));
}

function renderDirectory() {
  const grid = $("directoryGrid");
  grid.replaceChildren();
  const results = websites.filter(item => {
    const categoryOK = activeCategory === "All" || item.category === activeCategory;
    const haystack = `${item.name} ${item.category} ${item.description}`.toLowerCase();
    return categoryOK && haystack.includes(searchTerm);
  });
  $("resultCount").textContent = `${results.length} results`;
  $("emptyState").hidden = results.length !== 0;
  results.forEach(item => grid.append(makeCard(item)));
}

function renderRecent() {
  const grid = $("recentGrid");
  grid.replaceChildren();
  websites.slice(-4).reverse().forEach(item => grid.append(makeCard(item)));
}

function renderFilters() {
  const container = $("categoryFilters");
  const categories = ["All",...new Set(websites.map(item => item.category))];
  container.replaceChildren();
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.classList.toggle("active",category === activeCategory);
    button.setAttribute("aria-pressed",String(category === activeCategory));
    button.addEventListener("click",() => {
      activeCategory = category;
      renderFilters();
      renderDirectory();
      $("directory").scrollIntoView({behavior:"smooth",block:"start"});
    });
    container.append(button);
  });
}

$("searchForm").addEventListener("submit",event => {
  event.preventDefault();
  searchTerm = $("searchInput").value.trim().toLowerCase();
  activeCategory = "All";
  renderFilters();
  renderDirectory();
  $("directory").scrollIntoView({behavior:"smooth"});
});
$("searchInput").addEventListener("input",() => {
  searchTerm = $("searchInput").value.trim().toLowerCase();
  activeCategory = "All";
  renderFilters();
  renderDirectory();
});
$("siteTotal").textContent = websites.length + "+";
$("year").textContent = new Date().getFullYear();

// Business submissions are prepared in WhatsApp for the site owner.
// The visitor reviews the pre-filled message and taps Send in WhatsApp.
const businessForm = $("businessForm");
const whatsappNumber = "2348136150914";

if (businessForm) {
  const submitButton = businessForm.querySelector('button[type="submit"]');
  const formNote = businessForm.querySelector(".form-note");

  if (submitButton) submitButton.textContent = "Continue to WhatsApp";
  if (formNote) {
    formNote.textContent = "WhatsApp will open with your details filled in. Review the message and tap Send. Every business submission is reviewed; advertising and featured placements are paid services.";
  }

  businessForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!businessForm.reportValidity()) return;

    const data = Object.fromEntries(new FormData(businessForm).entries());
    const message = [
      "Hello TobilobaTech Advert Center, I want to submit my business for review.",
      "",
      `Business name: ${data.businessName}`,
      `Category: ${data.category}`,
      `Website / social link: ${data.link || "Not provided"}`,
      `Description: ${data.description}`,
      `Contact email: ${data.email}`,
      "",
      "Please send me the available advertising packages and next steps. I understand that featured placements and advertising are paid services, and submission does not guarantee publication."
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    const whatsappTab = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // If the browser blocks a new tab, open WhatsApp in the current tab instead.
    if (!whatsappTab) window.location.href = whatsappUrl;

    $("formMessage").textContent = "Your submission is ready in WhatsApp. Review the details and tap Send to deliver it.";
  });
}

$("menuToggle").addEventListener("click",() => $("mainNav").classList.toggle("open"));
$("mainNav").querySelectorAll("a").forEach(link => link.addEventListener("click",() => $("mainNav").classList.remove("open")));

renderFeatured();
renderFilters();
renderDirectory();
renderRecent();

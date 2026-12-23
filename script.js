const SUPABASE_URL = "https://kqgutunbpebijdsszigv.supabase.co";
const SUPABASE_KEY = "sb_publishable_M_NfxLr2T1N-qaPmVgf0XQ_pVSHY7MY";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
const places = [
  {
    id: 1,
    name:"Pyramid Valley International ",
    area:"Kebbedoddi Village, Harohalli, Ramanagara, Karnataka 562112",
    category:"Nature and Adventure",
    description:"Discover a peaceful meditation centre featuring a magnificent pyramid, green surroundings, gardens, and quiet spaces for relaxation.",
    image:"images/Pyramid2.jpg",
    images: [
  "images/Pyramid1.jpg",
  "images/Pyramid.jpg",
  "images/Pyramid3.jpg",
  "images/Pyramid4.jpg",
  "images/Pyramid5.jpg",
  "images/Pyramid6.jpg",
  "images/Pyramid7.jpg",
  "images/Pyramid8.jpg",
    ],
    cost:"Free of cost.No entry fee.",
    Timings:"10:00 AM to 5:00 PM",
    Location:"Pyramid Valley International, Kebbedoddi Village, Harohalli, Karnataka 562112",
    Map:"https://www.google.com/maps/search/?api=1&query=Pyramid+Valley+International%2C+Kebbedoddi+Village%2C+Harohalli%2C+Karnataka+562112",
  },
  {
    id: 2,
    name: "Buddha Wall Sculpture",
    area: "15, 6th Cross Road, Gandhi Nagar, Bengaluru, Karnataka 560009",
    category: "Meditation and Spirituality",
    description: "Discover the beautiful Buddha wall sculpture in Gandhinagar, Bengaluru. This roadside artwork offers a peaceful stop for visitors interested in Buddha art and local attractions.",
    image: "images/Buddha.jpg",
    images:[
      "images/Buddha5.jpg",
      "images/Buddha1.jpg",
      "images/Buddha2.jpg",
      "images/Buddha3.jpg",
      "images/Buddha4.jpg",
    ],
    cost: "Entry is free",
    bestTime: "Any time of the day",
    duration: "1–2 hours",
    location: "Buddha Wall Sculpture, 15 6th Cross Road, Gandhi Nagar, Bengaluru, Karnataka 560009",
    Map:"https://www.google.com/maps/search/?api=1&query=Buddha+Wall+Sculpture%2C+15+6th+Cross+Road%2C+Gandhi+Nagar%2C+Bengaluru+560009",
  },
  {
    id: 3,
    name: "Gallery G",
    area: "Maini Sadan, 38, Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001",
    category: "Art and Culture",
    description: "Explore Gallery G, an art gallery in Bengaluru featuring curated exhibitions of traditional and contemporary Indian art. Discover paintings and artistic works in a dedicated gallery space.",
    image: "images/Art.jpg",
    images:[
      "images/Art1.jpg",
      "images/Art2.jpg",
      "images/Art3.jpg",
      "images/Art4.jpg",
      "images/Art5.jpg",
    ],
    cost: "Free of cost to visit",
    bestTime: "Morning or late afternoon",
    duration: "1 hour",
    location: "Gallery G, Maini Sadan, 38 Lavelle Road, Bengaluru 560001",
    Map: "https://www.google.com/maps/search/?api=1&query=Gallery+G%2C+Maini+Sadan%2C+38+Lavelle+Road%2C+Bengaluru+560001"
  },
  {
  id: 4,
  name: "Bannerghatta Hills",
  area: "Bannerughatta, Bannerghatta Road, Bengaluru, Karnataka 560083",
  category: "Nature & Hills",
  description: "Explore the natural beauty of Bannerghatta Hills, a peaceful hill area offering scenic surroundings and a refreshing outdoor experience.",
  image: "images/Bannerghatta.jpg",
  images: [
    "images/Bannerghatta 1.jpg",
    "images/Bannerghatta 2.jpg",
    "images/Bannerghatta 3.jpg",
    "images/Bannerghatta 4.jpg",
    "images/Bannerghatta 5.jpg"
  ],
  cost: "Check local access conditions",
  bestTime: "Early morning",
  duration: "1–2 hours",
  location: "Bannerghatta Hills, Bannerughatta, Bengaluru, Karnataka 560083",
  Map: "https://www.google.com/maps/search/?api=1&query=12.81419%2C77.57571"
},
{
  id: 5,
  name: "White Hills",
  area: "Bettahalsoor, North Bengaluru, Karnataka 562157",
  category: "Nature and Landscape",
  description: "White Hills, also known locally as Mini Ladakh, is a rocky landscape near Bettahalsoor featuring distinctive white rock formations.",
  image: "images/White Hills.jpg",
  images: [
    "images/White Hills1.jpg",
    "images/White Hills2.jpg",
    "images/White Hills3.jpg",
    "images/White Hills4.jpg",
  ],
  cost: "Check local access conditions",
  bestTime: "Daylight hours, subject to permitted access",
  duration: "Check locally",
  location: "Bettahalsoor, Karnataka 562157",
  Map: "https://www.google.com/maps/search/?api=1&query=5J7F%2B98G+Bettahalsoor+Karnataka"
},
];

const placesGrid = document.getElementById("placesGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryList = document.getElementById("categoryList");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const placeDialog = document.getElementById("placeDialog");
const dialogContent = document.getElementById("dialogContent");
const closeDialog = document.getElementById("closeDialog");
const loginOverlay = document.getElementById("loginOverlay");
const loginForm = document.getElementById("loginForm");
const welcomeUser = document.getElementById("welcomeUser");
const logoutButton = document.getElementById("logoutButton");

let selectedCategory = "All";

function getSavedFavorites() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("smartExplorerFavorites") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let favorites = getSavedFavorites();

function saveFavorites() {
  try {
    localStorage.setItem(
      "smartExplorerFavorites",
      JSON.stringify(favorites)
    );
  } catch {
    alert("Your browser could not save favourites.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("nammaTrialsUser") || "null");
  } catch {
    return null;
  }
}

function updateLoginState() {
  const user = getCurrentUser();
  const loggedIn = Boolean(user && user.name && user.email);
  loginOverlay.hidden = loggedIn;
  document.body.classList.toggle("login-active", !loggedIn);
  welcomeUser.textContent = loggedIn ? `Hi, ${user.name}` : "";
  logoutButton.hidden = !loggedIn;
}

async function getReviews(placeId) {
  const { data, error } = await supabaseClient
    .from("reviews")
    .select("*")
    .eq("place_id", Number(placeId))
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data || [];
}
async function loadPlaceReviews(placeId) {
  const reviewsList = document.getElementById("reviewsList");

  if (!reviewsList) return;

  reviewsList.innerHTML = "Loading reviews...";

  const reviews = await getReviews(placeId);

  if (reviews.length === 0) {
    reviewsList.innerHTML = "<p>No reviews yet. Be the first to review!</p>";
    return;
  }

  reviewsList.innerHTML = reviews.map(review => `
    <div class="review-item">
      <strong>${escapeHTML(review.name)}</strong>
      <p>${"★".repeat(Number(review.rating))}</p>
      <p>${escapeHTML(review.comment)}</p>
    </div>
  `).join("");
}
function renderReviews(reviews) {
  if (!reviews.length) {
    return '<p class="no-reviews">No reviews yet. Be the first to share your experience.</p>';
  }

  return reviews.map(review => `
    <article class="review-item">
      <div class="review-heading">
        <strong>${escapeHTML(review.name)}</strong>
        <span>${"★".repeat(review.rating)}${"☆".repeat(5-review.rating)}</span>
      </div>
      <p>${escapeHTML(review.comment)}</p>
      <small>${escapeHTML(new Date(review.created_at).toLocaleDateString())}</small>
    </article>
  `).join("");
}
function renderPlaces() {
  const query = searchInput.value.trim().toLowerCase();

  const filteredPlaces = places.filter(place => {
    const matchesCategory =
      selectedCategory === "All" ||
      place.category === selectedCategory;

    const searchableText = [
      place.name,
      place.area,
      place.category,
      place.description
    ].join(" ").toLowerCase();

    return matchesCategory && searchableText.includes(query);
  });

  resultsCount.textContent =
    `${filteredPlaces.length} place${filteredPlaces.length === 1 ? "" : "s"}`;

  emptyState.hidden = filteredPlaces.length !== 0;

  placesGrid.innerHTML = filteredPlaces.map(place => {
    const isFavorite = favorites.includes(place.id);

    return `
      <article class="place-card">
        <div class="place-image-wrap">
          <img
            class="place-image"
            src="${escapeHTML(place.image)}"
            alt="${escapeHTML(place.name)}"
            loading="lazy"
          >

          <span class="place-category">
            ${escapeHTML(place.category)}
          </span>

          <button
            class="favorite-button ${isFavorite ? "saved" : ""}"
            data-favorite="${place.id}"
            aria-label="${isFavorite ? "Remove from" : "Add to"} favourites"
            aria-pressed="${isFavorite}"
            title="Save favourite"
          >${isFavorite ? "♥" : "♡"}</button>
        </div>

        <div class="place-info">
          <p class="place-location">
            📍 ${escapeHTML(place.area)}
          </p>

          <h3>${escapeHTML(place.name)}</h3>

          <p class="place-description">
            ${escapeHTML(place.description)}
          </p>

          <div class="card-bottom">
            <span>🕒 ${escapeHTML(place.duration)}</span>
            <button class="details-button" data-details="${place.id}">
              View details →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

// Show a message if an image cannot load.
placesGrid.querySelectorAll(".place-image").forEach(image => {
    image.addEventListener("error", () => {
      image.alt = "Image unavailable. Destination: " +
        image.closest(".place-card").querySelector("h3").textContent;
      image.style.visibility = "hidden";
    }, { once: true });
});
}
function showPlaceDetails(id){
  const place = places.find(item => item.id === Number(id));

  if (!place) return;

  // Get all photos for the selected place
  const allImages = place.images || [place.image];

  // Create the photo gallery
  const photoGallery = allImages.map(img => `
    <img
      class="gallery-photo"
      src="${escapeHTML(img)}"
      alt="${escapeHTML(place.name)}"
      onerror="this.style.display='none'"
    >
  `).join("");

  // Get the correct Google Maps link
  const mapsURL = place.Map ||
    ("https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(place.location || place.name));

  // Display all details and photos
  dialogContent.innerHTML = `
    <div class="photo-gallery">
      ${photoGallery}
    </div>

    <div class="dialog-body">
      <p class="place-location">
        📍 ${escapeHTML(place.area || "")}
      </p>

      <h2>${escapeHTML(place.name)}</h2>

      <p>${escapeHTML(place.description || "")}</p>

      <p>
        <strong>Category:</strong>
        ${escapeHTML(place.category || "Not specified")}
      </p>

      <p>
        <strong>Best time:</strong>
        ${escapeHTML(place.bestTime || place.Timings || "Not specified")}
      </p>

      <p>
        <strong>Suggested duration:</strong>
        ${escapeHTML(place.duration || "Not specified")}
      </p>

      <p>
        <strong>Cost / entry:</strong>
        ${escapeHTML(place.cost || "Not specified")}
      </p>

      <p>
        Check current opening hours, public access,
        entry fees and local restrictions before travelling.
      </p>

      <a
        class="dialog-map"
        href="${escapeHTML(mapsURL)}"
        target="_blank"
        rel="noopener noreferrer"
      >Open in Google Maps ↗</a>

     <section class="reviews-section">
  <h3>Visitor reviews</h3>

  <div id="reviewsList">
    Loading reviews...
  </div>

  <form
    id="reviewForm"
    class="review-form"
    data-place-id="${place.id}"
  >
    <label for="reviewRating">Your rating</label>

    <select id="reviewRating" name="rating" required>
      <option value="">Choose a rating</option>
      <option value="5">★★★★★ - Excellent</option>
      <option value="4">★★★★ - Very good</option>
      <option value="3">★★★ - Good</option>
      <option value="2">★★ - Fair</option>
      <option value="1">★ - Needs improvement</option>
    </select>

    <label for="reviewComment">Your review</label>

    <textarea
      id="reviewComment"
      name="comment"
      rows="3"
      maxlength="500"
      placeholder="Share your experience..."
      required
    ></textarea>

    <button class="review-submit" type="submit">
      Submit review
    </button>
  </form>
</section>
  `;

  placeDialog.showModal();

loadPlaceReviews(place.id);
}

searchInput.addEventListener("input", renderPlaces);

searchButton.addEventListener("click", renderPlaces);

categoryList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  categoryList.querySelectorAll(".category").forEach(category => {
    category.classList.toggle("active", category === button);
  });

  renderPlaces();
});

placesGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);

    if (favorites.includes(id)) {
      favorites = favorites.filter(savedId => savedId !== id);
    } else {
      favorites.push(id);
    }

    saveFavorites();
    renderPlaces();
    return;
  }

  if (detailsButton) {
    showPlaceDetails(detailsButton.dataset.details);
  }
});

closeDialog.addEventListener("click", () => {
  placeDialog.close();
});

placeDialog.addEventListener("click", event => {
  if (event.target === placeDialog) {
    placeDialog.close();
  }
});


loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("loginName").value.trim();
    const email = document.getElementById("loginEmail").value.trim();
    if (!name || !email) return;
    localStorage.setItem(
        "nammaTrialsUser",
        JSON.stringify({ name, email })
    );

    updateLoginState();
});


logoutButton.addEventListener("click", () => {
  localStorage.removeItem("nammaTrialsUser");
  updateLoginState();
});

// Save a review separately for the selected place on this browser.

dialogContent.addEventListener("submit", async event => {

  if (event.target.id !== "reviewForm") return;

  event.preventDefault();

  const user = getCurrentUser();

  if (!user) {
    alert("Please sign in before submitting a review.");
    return;
  }

  const form = event.target;

  const placeId = Number(form.dataset.placeId);
  const rating = Number(form.elements.rating.value);
  const comment = form.elements.comment.value.trim();

  if (
    !Number.isInteger(placeId) ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    !comment ||
    comment.length > 500
  ) {
    alert("Please enter a valid rating and review.");
    return;
  }

  const submitButton = form.querySelector(".review-submit");

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {

    // Save review to Supabase
    const { error } = await supabaseClient
      .from("reviews")
      .insert([
        {
          place_id: placeId,
          name: user.name,
          rating: rating,
          comment: comment
        }
      ]);

    if (error) {
      throw error;
    }

    // Clear the form
    form.reset();

    // Reload public reviews
    await loadPlaceReviews(placeId);

    alert("Your review has been submitted successfully!");

  } catch (error) {

    console.error("Review submission error:", error);

    alert("Unable to submit your review. Please try again.");

  } finally {

    submitButton.disabled = false;
    submitButton.textContent = "Submit review";

  }

});

updateLoginState();
renderPlaces();

updateLoginState();
renderPlaces();

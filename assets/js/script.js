function toggleMenu() {
  var mobileMenu = document.querySelector('.mobile-menu');
  mobileMenu.classList.toggle('open');
  
}
document.querySelectorAll('li.dropdown > a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        // Remove class from all mega-dropdowns
        document.querySelectorAll('.mega-dropdown').forEach(menu => {
            menu.classList.remove('active-dropdown');
        });

        // Add to the clicked one
        const mega = this.parentElement.querySelector('.mega-dropdown');
        if (mega) {
            mega.classList.add('active-dropdown');
        }
    });
});

function closeMenu() {
  // Close the mobile menu
  document.querySelector('.mobile-menu').classList.remove('open');

  // Remove all active dropdowns
  document.querySelectorAll('.mega-dropdown.active-dropdown').forEach(menu => {
    menu.classList.remove('active-dropdown');
  });
}



// Carousel 
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const prevButton = document.querySelector('.carousel-btn.prev');
const nextButton = document.querySelector('.carousel-btn.next');
const nav = document.querySelector('.carousel-nav');

let slidesToShow = window.innerWidth <= 768 ? 1 : 3;
let currentIndex = 0;

// ✅ Function to update slidesToShow based on screen width
function updateSlidesToShow() {
  slidesToShow = window.innerWidth <= 768 ? 1 : 3;
  buildIndicators();
  goToSlide(currentIndex);
}

// ✅ Build indicators dynamically based on max possible positions
function buildIndicators() {
  nav.innerHTML = ''; // clear old
  const totalPositions = slides.length - slidesToShow + 1; // no empty space
  for (let i = 0; i < totalPositions; i++) {
    const indicator = document.createElement('span');
    indicator.classList.add('carousel-indicator');
    if (i === currentIndex) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(i));
    nav.appendChild(indicator);
  }
}

// ✅ Move to specific slide
function goToSlide(index) {
  const maxIndex = slides.length - slidesToShow; // prevent empty space
  currentIndex = Math.max(0, Math.min(index, maxIndex));
  const amountToMove = slides[0].getBoundingClientRect().width * currentIndex;
  track.style.transform = `translateX(-${amountToMove}px)`;
  updateIndicators();
}

// ✅ Update indicator active state
function updateIndicators() {
  const dots = document.querySelectorAll('.carousel-indicator');
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[currentIndex]) dots[currentIndex].classList.add('active');
}

// ✅ Navigation buttons
nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));

// ✅ Handle resize
window.addEventListener('resize', updateSlidesToShow);

// Init
updateSlidesToShow();


// ------------
const instaTrack = document.querySelector('.insta-carousel-track');
const instaSlides = Array.from(instaTrack.children);
const instaPrev = document.querySelector('.insta-prev');
const instaNext = document.querySelector('.insta-next');
const instaNav = document.querySelector('.insta-nav');

let instaSlidesToShow = getInstaSlidesToShow();
let instaIndex = 0;

function getInstaSlidesToShow() {
  if (window.innerWidth <= 400) return 1;
  if (window.innerWidth <= 600) return 2;
  if (window.innerWidth <= 992) return 3;
  return 5;
}

function buildInstaDots() {
  instaNav.innerHTML = '';
  const totalPages = instaSlides.length - instaSlidesToShow + 1;
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('span');
    dot.classList.add('insta-dot');
    if (i === instaIndex) dot.classList.add('active');
    dot.addEventListener('click', () => instaGoTo(i));
    instaNav.appendChild(dot);
  }
}

function instaGoTo(index) {
  const maxIndex = instaSlides.length - instaSlidesToShow;
  instaIndex = Math.max(0, Math.min(index, maxIndex));
  const slideWidth = instaSlides[0].getBoundingClientRect().width;
  instaTrack.style.transform = `translateX(-${slideWidth * instaIndex}px)`;
  document.querySelectorAll('.insta-dot').forEach((d, i) => {
    d.classList.toggle('active', i === instaIndex);
  });
}

instaNext.addEventListener('click', () => instaGoTo(instaIndex + 1));
instaPrev.addEventListener('click', () => instaGoTo(instaIndex - 1));
window.addEventListener('resize', () => {
  instaSlidesToShow = getInstaSlidesToShow();
  buildInstaDots();
  instaGoTo(instaIndex);
});

buildInstaDots();

// ------------



// ! Reviews

const revTrack = document.querySelector('.reviews-track');
const revSlides = Array.from(revTrack.children);
const revPrev = document.querySelector('.reviews-prev');
const revNext = document.querySelector('.reviews-next');
const revNav = document.querySelector('.reviews-nav');

let revSlidesToShow = getRevSlidesToShow();
let revIndex = 0;

function getRevSlidesToShow() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 992) return 2;
  return 3;
}

function buildRevDots() {
  revNav.innerHTML = '';
  const totalPages = revSlides.length - revSlidesToShow + 1;
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('span');
    dot.classList.add('review-dot');
    if (i === revIndex) dot.classList.add('active');
    dot.addEventListener('click', () => revGoTo(i));
    revNav.appendChild(dot);
  }
}

function revGoTo(index) {
  const maxIndex = revSlides.length - revSlidesToShow;
  revIndex = Math.max(0, Math.min(index, maxIndex));
  const slideWidth = revSlides[0].getBoundingClientRect().width;
  revTrack.style.transform = `translateX(-${slideWidth * revIndex}px)`;
  document.querySelectorAll('.review-dot').forEach((d, i) => {
    d.classList.toggle('active', i === revIndex);
  });
}

revNext.addEventListener('click', () => revGoTo(revIndex + 1));
revPrev.addEventListener('click', () => revGoTo(revIndex - 1));
window.addEventListener('resize', () => {
  revSlidesToShow = getRevSlidesToShow();
  buildRevDots();
  revGoTo(revIndex);
});

buildRevDots();



// data rating
document.querySelectorAll('.stars').forEach(starContainer => {
  const rating = parseFloat(starContainer.dataset.rating) || 0;
  const percentage = Math.min(rating / 5 * 100, 100);

  const filled = document.createElement('div');
  filled.classList.add('stars-filled');
  filled.style.width = `${percentage}%`;
  filled.textContent = '★★★★★';

  const outline = document.createElement('div');
  outline.classList.add('stars-outline');
  outline.textContent = '★★★★★';

  starContainer.appendChild(outline);
  starContainer.appendChild(filled);
});



// 
document.querySelectorAll(".fav-card").forEach(card => {
    const buyBtn = card.querySelector(".buy-btn");

    buyBtn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation(); // stop from triggering document click
        card.classList.add("show-buy");
    });

    document.addEventListener("click", e => {
        // Close only if click outside this card
        if (!card.contains(e.target)) {
            card.classList.remove("show-buy");
        }
    });
});




//
// Unique selectors for THIS carousel
const slidesCapsule = document.querySelectorAll('.capsule-carousel .carousel-slide');
const dotsCapsule = document.querySelectorAll('.capsule-carousel .dot');
const trackCapsule = document.querySelector('.capsule-carousel .carousel-track');
let currentIndexCapsule = 0;

console.log("Slides found:", slidesCapsule.length);
console.log("Dots found:", dotsCapsule.length);

function showCapsuleSlide(index) {
  if (!slidesCapsule.length) return;

  slidesCapsule.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  dotsCapsule.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  const slideHeight = slidesCapsule[0].offsetHeight;
  trackCapsule.style.transform = `translateY(-${index * slideHeight}px)`;
}

dotsCapsule.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentIndexCapsule = index;
    showCapsuleSlide(currentIndexCapsule);
  });
});

// trackCapsule.addEventListener('wheel', e => {
//   if (e.deltaY > 0) {
//     currentIndexCapsule = (currentIndexCapsule + 1) % slidesCapsule.length;
//   } else {
//     currentIndexCapsule = (currentIndexCapsule - 1 + slidesCapsule.length) % slidesCapsule.length;
//   }
//   showCapsuleSlide(currentIndexCapsule);
// });

showCapsuleSlide(currentIndexCapsule);


// 
const tabs = document.querySelectorAll('.custom-product-tabs .tab-btn');
const productCards = document.querySelectorAll('.custom-product-content .product-card');
const collage = document.querySelector('.image-collage');
const singleImage = document.querySelector('.single-image');
const collageItems = document.querySelectorAll('.image-collage .collage-item');

const productCarouselTrack = document.querySelector('.product-carousel .carousel-track');
const productCarouselPrev = document.querySelector('.product-carousel .prev');
const productCarouselNext = document.querySelector('.product-carousel .next');

let productCarouselIndex = 0;
let itemsPerView = getItemsPerView();
let productCarouselCardWidth = getCardWidth();

// --- Helpers ---
function getItemsPerView() {
  return window.innerWidth >= 992 ? 2 : 1;
}

function getCardWidth() {
  const visibleCards = getVisibleCards();
  return visibleCards.length > 0
    ? visibleCards[0].getBoundingClientRect().width + 20
    : 0;
}

function getVisibleCards() {
  return Array.from(productCards).filter(
    card => card.style.display !== 'none'
  );
}

function updateProductCarousel() {
  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(0, visibleCards.length - itemsPerView);
  if (productCarouselIndex > maxIndex) productCarouselIndex = maxIndex;

  if (visibleCards.length > 0) {
    productCarouselCardWidth = getCardWidth();
    productCarouselTrack.style.transform = `translateX(-${productCarouselIndex * productCarouselCardWidth}px)`;
  }
}

// --- Tabs click ---
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-filter');

    // Filter product cards
    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }

      // Show single image only if filter is "capsule"
      if (filter === 'capsule') {
        singleImage.style.display = 'block';
      } else {
        singleImage.style.display = 'none';
      }
    });

    // Collage visibility
    if (filter === 'coffee' || filter === 'all') {
      collage.style.display = 'grid';
    } else {
      collage.style.display = 'none';
    }

    // Filter collage items
    collageItems.forEach(item => {
      const category = item.getAttribute('data-category');
      item.style.display = (filter === 'all' || category === filter) ? '' : 'none';
    });

    // Reset carousel
    productCarouselIndex = 0;
    itemsPerView = getItemsPerView();
    productCarouselCardWidth = getCardWidth();
    updateProductCarousel();
  });
});

// --- Carousel controls ---
productCarouselNext.addEventListener('click', () => {
  const visibleCards = getVisibleCards();
  if (productCarouselIndex < visibleCards.length - itemsPerView) {
    productCarouselIndex++;
    updateProductCarousel();
  }
});

productCarouselPrev.addEventListener('click', () => {
  if (productCarouselIndex > 0) {
    productCarouselIndex--;
    updateProductCarousel();
  }
});

// --- On resize ---
window.addEventListener('resize', () => {
  itemsPerView = getItemsPerView();
  productCarouselCardWidth = getCardWidth();
  updateProductCarousel();
});

// Initial setup
updateProductCarousel();


// 

const prodSliderTrack = document.querySelector(".slider-track");
const prodSliderPrevBtn = document.querySelector(".slider-btn.prev");
const prodSliderNextBtn = document.querySelector(".slider-btn.next");
const prodSliderDotsContainer = document.querySelector(".slider-dots");
const prodSliderCards = document.querySelectorAll(".product-card");

let prodSliderIndex = 0;
let prodSliderItemsPerView = getProdSliderItemsPerView();
let prodSliderTotalSlides = Math.ceil(prodSliderCards.length / prodSliderItemsPerView);

function getProdSliderItemsPerView() {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 992) return 2;
  return 4;
}

function updateProdSlider() {
  prodSliderItemsPerView = getProdSliderItemsPerView();
  prodSliderTotalSlides = Math.ceil(prodSliderCards.length / prodSliderItemsPerView);

  // Clamp to valid range
  if (prodSliderIndex >= prodSliderTotalSlides) {
    prodSliderIndex = prodSliderTotalSlides - 1;
  }
  if (prodSliderIndex < 0) prodSliderIndex = 0;

  const movePercent = (100 / prodSliderItemsPerView) * prodSliderIndex;
  prodSliderTrack.style.transform = `translateX(-${movePercent}%)`;

  updateProdSliderDots();
}

function createProdSliderDots() {
  prodSliderDotsContainer.innerHTML = "";
  for (let i = 0; i < prodSliderTotalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === prodSliderIndex) dot.classList.add("active");
    dot.addEventListener("click", () => {
      prodSliderIndex = i;
      updateProdSlider();
    });
    prodSliderDotsContainer.appendChild(dot);
  }
}

function updateProdSliderDots() {
  document.querySelectorAll(".slider-dots .dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === prodSliderIndex);
  });
}

// Always show both arrows, but prevent overscroll
prodSliderNextBtn.addEventListener("click", () => {
  if (prodSliderIndex < prodSliderTotalSlides - 1) {
    prodSliderIndex++;
    updateProdSlider();
  }
});

prodSliderPrevBtn.addEventListener("click", () => {
  if (prodSliderIndex > 0) {
    prodSliderIndex--;
    updateProdSlider();
  }
});

window.addEventListener("resize", () => {
  prodSliderIndex = 0;
  createProdSliderDots();
  updateProdSlider();
});

createProdSliderDots();
updateProdSlider();

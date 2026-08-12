/* ==========================================================================
   WANDERLOG - TRAVEL DIARY JAVASCRIPT
   Beginner-friendly scripts for interactivity, mobile menu, modals & forms.
   ========================================================================== */

// Execute script only after HTML DOM structure is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. NAVBAR SCROLL EFFECT
     Adds a glassmorphic blurred background to the navbar when scrolling down.
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    // If scrolled down more than 50px from top, add .scrolled class
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  /* --------------------------------------------------------------------------
     2. MOBILE NAVIGATION HAMBURGER MENU TOGGLE
     Opens and closes the mobile side-drawer menu.
     -------------------------------------------------------------------------- */
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navLinks = document.getElementById('nav-links');
  const navLinkItems = document.querySelectorAll('.nav-link');

  if (hamburgerMenu && navLinks) {
    hamburgerMenu.addEventListener('click', () => {
      // Toggle 'active' class on menu and hamburger button
      navLinks.classList.toggle('active');
      hamburgerMenu.classList.toggle('active');
    });

    // Close mobile menu when user clicks any navigation link
    navLinkItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburgerMenu.classList.remove('active');
      });
    });
  }


  /* --------------------------------------------------------------------------
     3. DESTINATION CARD CATEGORY FILTERING
     Filters destination cards by region (Europe, Asia, Tropical).
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destinationCards = document.querySelectorAll('.destination-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove 'active' class from all filter buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      
      // Add 'active' class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      destinationCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });


  /* --------------------------------------------------------------------------
     4. CONTACT FORM SUBMISSION & VALIDATION
     Handles form submission asynchronously with user feedback alerts.
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevents page reload on form submit

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (name === '' || email === '' || message === '') {
        showFormStatus('Please fill in all required fields.', 'error');
        return;
      }

      // Simulate successful form submission
      showFormStatus('✨ Thank you! Your message has been sent successfully. I will get back to you soon!', 'success');
      contactForm.reset(); // Clear input fields

      // Auto-hide status message after 5 seconds
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    });
  }

  function showFormStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';
  }


  /* --------------------------------------------------------------------------
     5. NEWSLETTER FORM SUBMISSION
     -------------------------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('🎉 Welcome to the Wanderlog Travel Digest! Check your inbox soon for fresh guides.');
      newsletterForm.reset();
    });
  }

});


/* --------------------------------------------------------------------------
   6. PHOTO GALLERY LIGHTBOX MODAL FUNCTIONS
   Global scope functions called via onclick attributes in HTML.
   -------------------------------------------------------------------------- */
function openLightbox(imgSrc, title, description) {
  const lightbox = document.getElementById('modal-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');

  lightboxImg.src = imgSrc;
  lightboxTitle.textContent = title;
  lightboxDesc.textContent = description;

  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scrolling
}

function closeLightbox() {
  const lightbox = document.getElementById('modal-lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto'; // Restore background scrolling
}

// Lightbox close button listener
const lightboxCloseBtn = document.getElementById('lightbox-close');
const lightboxModal = document.getElementById('modal-lightbox');

if (lightboxCloseBtn) {
  lightboxCloseBtn.addEventListener('click', closeLightbox);
}

if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });
}


/* --------------------------------------------------------------------------
   7. TRAVEL DIARY DETAIL MODAL DATA & FUNCTIONS
   Stores full travel story content and handles detail popup modal.
   -------------------------------------------------------------------------- */
const diaryDatabase = {
  'santorini': {
    title: 'Golden Sunsets & Whitewashed Wonders in Santorini',
    tag: 'Europe Expedition',
    date: '📅 June 15, 2024',
    location: '📍 Santorini, Greece',
    img: 'images/santorini.jpg',
    text: `
      <p>Santorini has long been on my dream travel wishlist. Walking through the narrow cobblestone alleyways of Oia, with bright pink bougainvillea draping over sun-drenched whitewashed walls, felt like walking inside a postcard.</p>
      <p><strong>Highlight of the trip:</strong> Renting an ATV to explore the red volcanic beaches of Akrotiri, followed by an evening sunset dinner overlooking the vast Aegean Sea caldera.</p>
      <p><em>Traveler Tip:</em> Visit Oia early around 7:30 AM to capture photos before the cruise ship crowds arrive!</p>
    `
  },
  'kyoto': {
    title: 'Spring Cherry Blossoms & Zen Temples in Historic Kyoto',
    tag: 'Asia Culture',
    date: '📅 April 04, 2024',
    location: '📍 Kyoto, Japan',
    img: 'images/kyoto.jpg',
    text: `
      <p>Springtime in Kyoto is pure magic. As cherry blossom petals gently drift through the air in Gion, you feel an overwhelming sense of peace and history.</p>
      <p><strong>Highlight of the trip:</strong> The early morning walk through the thousands of vermilion torii gates at Fushimi Inari Taisha, ending with a traditional matcha tea ceremony in a serene zen garden.</p>
      <p><em>Traveler Tip:</em> Rent an IC transit card for effortless travel on buses and trains across Kyoto and Osaka.</p>
    `
  },
  'swiss-alps': {
    title: 'Trekking Through Emerald Meadows in the Swiss Alps',
    tag: 'Mountain Trek',
    date: '📅 August 20, 2023',
    location: '📍 Lauterbrunnen, Switzerland',
    img: 'images/swiss-alps.jpg',
    text: `
      <p>Surrounded by 72 roaring waterfalls and towering snow-capped alpine peaks, Lauterbrunnen valley is nature at its most majestic.</p>
      <p><strong>Highlight of the trip:</strong> Taking the open-air cable car up to Mürren village and hiking through alpine flower fields with panoramic views of the Eiger and Jungfrau peaks.</p>
      <p><em>Traveler Tip:</em> Buy a Swiss Travel Pass if you plan to ride scenic mountain trains and cable cars frequently.</p>
    `
  },
  'bali': {
    title: 'Chasing Waterfalls & Tropical Sunrises in Bali',
    tag: 'Tropical Escape',
    date: '📅 November 12, 2023',
    location: '📍 Bali, Indonesia',
    img: 'images/bali.jpg',
    text: `
      <p>Bali is a feast for all five senses. From the smell of incense floating through traditional temples to the lush green terraced rice fields of Ubud.</p>
      <p><strong>Highlight of the trip:</strong> Waking up at 2:00 AM for the 2-hour trekking ascent up Mount Batur to watch the golden sunrise above the clouds.</p>
      <p><em>Traveler Tip:</em> Hire a local driver for full-day island tours — it is affordable, convenient, and supports local guides!</p>
    `
  }
};

function openDiaryModal(destinationKey) {
  const data = diaryDatabase[destinationKey];
  if (!data) return;

  document.getElementById('diary-modal-img').src = data.img;
  document.getElementById('diary-modal-tag').textContent = data.tag;
  document.getElementById('diary-modal-date').textContent = data.date;
  document.getElementById('diary-modal-location').textContent = data.location;
  document.getElementById('diary-modal-title').textContent = data.title;
  document.getElementById('diary-modal-text').innerHTML = data.text;

  const diaryModal = document.getElementById('modal-diary');
  diaryModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDiaryModal() {
  const diaryModal = document.getElementById('modal-diary');
  diaryModal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

const diaryCloseBtn = document.getElementById('diary-close');
const diaryModal = document.getElementById('modal-diary');

if (diaryCloseBtn) {
  diaryCloseBtn.addEventListener('click', closeDiaryModal);
}

if (diaryModal) {
  diaryModal.addEventListener('click', (e) => {
    if (e.target === diaryModal) {
      closeDiaryModal();
    }
  });
}

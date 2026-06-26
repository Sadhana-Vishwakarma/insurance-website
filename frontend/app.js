/* ==========================================================================
   SURETRUST INSURANCE - SIMPLIFIED JAVASCRIPT
   ========================================================================== */

// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', function() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
function toggleMobileMenu() {
  const mobileNav = document.getElementById('mobile-nav');
  const menuIcon = document.getElementById('menu-icon');
  
  if (mobileNav) {
    mobileNav.classList.toggle('active');
    
    if (mobileNav.classList.contains('active')) {
      menuIcon.setAttribute('data-lucide', 'x');
    } else {
      menuIcon.setAttribute('data-lucide', 'menu');
    }
    
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
}

/* ==========================================================================
   SCROLL TO CONTACT SECTION
   ========================================================================== */
function scrollToContact() {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   PRODUCT MODAL
   ========================================================================== */
const productDetails = {
  health: {
    title: 'Health Insurance',
    icon: 'heart-pulse',
    color: 'color-health',
    description: 'Comprehensive health coverage with cashless treatment across 10,000+ network hospitals. Protects your family savings with extensive medical coverage.',
    features: ['10,000+ Cashless Hospitals', 'Pre & Post Hospitalization Cover', 'No Room Rent Capping', 'Free Annual Health Checkups', 'AYUSH Treatments Included'],
    premium: 'Starting from ₹450/month'
  },
  term: {
    title: 'Term Life Insurance',
    icon: 'users',
    color: 'color-life',
    description: 'High cover payouts at lowest premiums. Absolute security for your dependents with flexible policy terms.',
    features: ['High Cover at Low Premium', 'Flexible Policy Terms', 'Critical Illness Rider', 'Accidental Death Benefit', 'Tax Benefits under 80C'],
    premium: 'Starting from ₹250/month'
  },
  life: {
    title: 'Life Insurance',
    icon: 'shield',
    color: 'color-life',
    description: 'Wealth building combined with life cover security. Guaranteed maturity benefits for your financial goals.',
    features: ['Guaranteed Maturity Benefits', 'Wealth Creation Options', 'Loan Facility Available', 'Tax-Free Maturity', 'Flexible Premium Payment'],
    premium: 'Starting from ₹500/month'
  },
  car: {
    title: 'Car Insurance',
    icon: 'car',
    color: 'color-car',
    description: 'Zero-depreciation motor coverage. Fast claims settlement within 24 hours for complete peace of mind.',
    features: ['Zero Depreciation Cover', '24-Hour Claims Settlement', 'Roadside Assistance', 'Engine Protection', 'No Claim Bonus'],
    premium: 'Starting from ₹300/month'
  },
  bike: {
    title: 'Bike Insurance',
    icon: 'bike',
    color: 'color-car',
    description: 'Budget-friendly comprehensive coverage against damage & theft. Protect your two-wheeler with affordable premiums.',
    features: ['Own Damage Cover', 'Third Party Liability', 'Theft Protection', 'Personal Accident Cover', 'No Claim Bonus'],
    premium: 'Starting from ₹150/month'
  },
  travel: {
    title: 'Travel Insurance',
    icon: 'plane',
    color: 'color-travel',
    description: 'Worldwide medical cover, trip cancellations, and lost baggage claims. Travel worry-free with comprehensive protection.',
    features: ['Worldwide Medical Cover', 'Trip Cancellation Protection', 'Lost Baggage Claims', 'Emergency Medical Evacuation', '24/7 Travel Assistance'],
    premium: 'Starting from ₹100/trip'
  },
  home: {
    title: 'Home Insurance',
    icon: 'home',
    color: 'color-home',
    description: 'Protects structural damage, electrical items, and household goods. Complete home protection against unforeseen events.',
    features: ['Structural Damage Cover', 'Electrical Items Protection', 'Household Goods Coverage', 'Fire & Theft Protection', 'Burglary Cover'],
    premium: 'Starting from ₹200/month'
  },
  investment: {
    title: 'Investment Plans',
    icon: 'trending-up',
    color: 'color-investment',
    description: 'Market-linked ULIPs or safe endowment guarantees. High growth potential with tax benefits under Section 80C.',
    features: ['Market-Linked Returns', 'Safe Endowment Options', 'Tax Benefits under 80C', 'High Growth Potential', 'Flexible Investment Tenure'],
    premium: 'Starting from ₹1,000/month'
  }
};

function openProductModal(productType) {
  const modal = document.getElementById('product-modal');
  const modalBody = document.getElementById('modal-body');
  const product = productDetails[productType];
  
  if (!product) return;
  
  modalBody.innerHTML = `
    <div class="product-modal-header">
      <div class="product-modal-icon ${product.color}">
        <i data-lucide="${product.icon}"></i>
      </div>
      <h2>${product.title}</h2>
      <p class="product-modal-desc">${product.description}</p>
    </div>
    
    <div class="product-modal-features">
      <h3>Key Features:</h3>
      <ul>
        ${product.features.map(feature => `<li><i data-lucide="check" class="feature-check"></i> ${feature}</li>`).join('')}
      </ul>
    </div>
    
    <div class="product-modal-premium">
      <div class="premium-tag">${product.premium}</div>
    </div>
    
    <div class="product-modal-actions">
      <button class="btn btn-primary-gradient w-100" onclick="closeProductModal(); scrollToContact();">
        <i data-lucide="phone"></i> Get Free Advice
      </button>
    </div>
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

/* ==========================================================================
   GALLERY FILTER
   ========================================================================== */
function filterGallery(category, buttonElement) {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const tabs = document.querySelectorAll('.gallery-tab');
  
  // Update active tab
  tabs.forEach(tab => tab.classList.remove('active'));
  if (buttonElement) {
    buttonElement.classList.add('active');
  }
  
  // Filter items with animation
  galleryItems.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'block';
      item.style.animation = 'fadeIn 0.5s ease';
    } else {
      item.style.display = 'none';
    }
  });
}

/* ==========================================================================
   QUICK QUOTE FORM HANDLER
   ========================================================================== */
function handleQuickQuote(event) {
  event.preventDefault();
  
  const type = document.getElementById('quick-quote-type').value;
  const name = document.getElementById('quick-quote-name').value;
  const phone = document.getElementById('quick-quote-phone').value;
  
  // Validate phone number
  if (phone.length !== 10) {
    alert('Please enter a valid 10-digit mobile number.');
    return;
  }
  
  // Show success message
  alert(`Thank you, ${name}! We have calculated quotes for your selected ${type.toUpperCase()} policy. Our agent will call you on ${phone} within 30 minutes.`);
  
  // Reset form
  document.getElementById('hero-quick-quote-form').reset();
  
  // Scroll to contact section for callback
  scrollToContact();
}

/* ==========================================================================
   CALLBACK FORM HANDLER
   ========================================================================== */
const API_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000"
    : "https://insurance-website-4z4d.onrender.com";


async function handleCallbackSubmit(event) {
  event.preventDefault();

  const fullName = document.getElementById("callback-name").value;
  const mobileNumber = document.getElementById("callback-phone").value;
  const insuranceType = document.getElementById("callback-type").value;
  const preferredTime = document.getElementById("callback-time").value;
  const message = document.getElementById("callback-message").value;

  try {
    const response = await fetch(`${API_URL}/api/enquiry`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fullName,
        mobileNumber,
        insuranceType,
        preferredTime,
        message
      })
    });

    const result = await response.json();

    if (result.success) {
      alert("Enquiry submitted successfully!");
      document.getElementById("callback-form").reset();
    } else {
      alert(result.message);
    }

  } catch (error) {
    console.error(error);
    alert("Failed to submit enquiry");
  }
}

/* ==========================================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav && mobileNav.classList.contains('active')) {
          toggleMobileMenu();
        }
      }
    }
  });
});

/* ==========================================================================
   HEADER SCROLL EFFECT
   ========================================================================== */
window.addEventListener('scroll', function() {
  const header = document.querySelector('.main-header');
  const floatingButtons = document.querySelector('.floating-buttons');
  
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
  }
  
  // Show/hide floating buttons based on scroll
  if (window.scrollY > 300) {
    floatingButtons.style.opacity = '1';
    floatingButtons.style.pointerEvents = 'auto';
  } else {
    floatingButtons.style.opacity = '0';
    floatingButtons.style.pointerEvents = 'none';
  }
});

/* ==========================================================================
   CLOSE MODAL ON OUTSIDE CLICK
   ========================================================================== */
window.addEventListener('click', function(event) {
  const modal = document.getElementById('product-modal');
  if (event.target === modal) {
    closeProductModal();
  }
});

/* ==========================================================================
   CLOSE MODAL ON ESCAPE KEY
   ========================================================================== */
window.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeProductModal();
  }
});

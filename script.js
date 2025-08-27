document.addEventListener("DOMContentLoaded", () => {
  // Image hover effect
  const boxes = document.querySelectorAll(".image-box");

  boxes.forEach(box => {
    const img = box.querySelector("img");
    const originalSrc = img.getAttribute("src");
    const hoverSrc = box.getAttribute("data-hover");

    box.addEventListener("mouseenter", () => {
      if (hoverSrc) {
        img.src = hoverSrc; // change image
      }
      box.classList.add("hovered"); // change box color
    });

    box.addEventListener("mouseleave", () => {
      img.src = originalSrc; // restore original image
      box.classList.remove("hovered"); // restore color
    });
  });

  // Hamburger Menu Functionality
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const registerBtn = document.querySelector('.register-btn');
  const navLinkItems = document.querySelectorAll('.nav-links a');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      // Toggle hamburger animation
      hamburger.classList.toggle('active');
      
      // Toggle navigation menu
      navLinks.classList.toggle('active');
      
      // Toggle register button visibility in mobile
      if (registerBtn) {
        registerBtn.classList.toggle('active');
      }
      
      // Prevent body scroll when menu is open
      document.body.classList.toggle('menu-open');
    });

    // Close menu when clicking on nav links
    navLinkItems.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        if (registerBtn) {
          registerBtn.classList.remove('active');
        }
        document.body.classList.remove('menu-open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        if (registerBtn) {
          registerBtn.classList.remove('active');
        }
        document.body.classList.remove('menu-open');
      }
    });
  }
});

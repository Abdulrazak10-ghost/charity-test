   
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileNavbar = document.getElementById('mobileNavbar');

// Open menu
menuToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  mobileNavbar.classList.add('active');
});

// Close menu
menuClose.addEventListener('click', (e) => {
  e.stopPropagation();
  mobileNavbar.classList.remove('active');
});

// Close when clicking outside
document.addEventListener('click', (e) => {
  if (!mobileNavbar.contains(e.target) && !menuToggle.contains(e.target) && !menuClose.contains(e.target)) {
    mobileNavbar.classList.remove('active');
  }
});


// Count up animation for counters


  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const increment = target / 50; // Fast count
      const speed = 120; // Milliseconds per step

      const updateCount = () => {
        if (count < target) {
          count = Math.ceil(count + increment);
          counter.innerText = formatCount(count);
          setTimeout(updateCount, speed);
        } else {
          counter.innerText = formatCount(target);
        }
      };

      const formatCount = (num) => {
        return Math.floor(num / 1000) + 'K+';
      };

      updateCount();
    });
  });



  

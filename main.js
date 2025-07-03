window.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS animation
  if (window.AOS) {
    AOS.init({
      duration: 1000,
      once: true
    });
  } else {
    console.warn('AOS library not loaded.');
  }

  // Update last modified date in footer
  const updated = new Date(document.lastModified);
  const lastUpdatedEl = document.getElementById("lastUpdated");
  if (lastUpdatedEl) {
    lastUpdatedEl.textContent = updated.toLocaleDateString("en-US", {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  // Scroll indicator dots logic
const dots = document.querySelectorAll('.dot');
const sections = Array.from(dots)
  .map(dot => {
    const href = dot.getAttribute('href');
    if (!href || !href.startsWith('#')) return null;
    return document.querySelector(href);
  })
  .filter(section => section !== null);


  function updateActiveDot() {
    const scrollY = window.scrollY;
    let activeIndex = 0;

    sections.forEach((section, i) => {
      if (section.offsetTop <= scrollY + window.innerHeight / 2) {
        activeIndex = i;
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIndex);
    });
  }

  window.addEventListener('scroll', updateActiveDot);
  updateActiveDot();

  // Wave pattern background animation on scroll
  const patternDiv = document.querySelector('.wave-animation');
  window.addEventListener('scroll', () => {
    if (!patternDiv) return;
    const scrollY = window.scrollY;
    const moveX = (scrollY * 0.1) % 100;
    patternDiv.style.backgroundPosition = `${moveX}% 30%`;
  });

  // Typing animation for code block from GitHub raw content
  const container = document.getElementById('code-typing');
  if (!container) return;

  container.style.overflowY = 'auto';
  container.style.maxHeight = '500px'; // Adjust as needed

  const typingSpeed = 30;
  const deletingSpeed = 15;
  const pauseAfterTyping = 1500;
  const pauseAfterDeleting = 700;

  fetch('https://raw.githubusercontent.com/ebzgr/RePaD/main/examples/bus%20engine%20replacement%20example.py')
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.text();
    })
    .then(text => {
      let charIndex = 0;
      let typing = true;
      let displayText = '';

      function type() {
        if (typing) {
          if (charIndex < text.length) {
            displayText += text[charIndex];
            charIndex++;
            container.textContent = displayText;

            // Scroll down as typing progresses
            container.scrollTop = container.scrollHeight;

            setTimeout(type, typingSpeed);
          } else {
            typing = false;
            setTimeout(type, pauseAfterTyping);
          }
        } else {
          if (charIndex > 0) {
            displayText = displayText.slice(0, -1);
            charIndex--;
            container.textContent = displayText;

            // Scroll while deleting
            container.scrollTop = container.scrollHeight;

            setTimeout(type, deletingSpeed);
          } else {
            typing = true;
            setTimeout(type, pauseAfterDeleting);
          }
        }
      }

      type();
    })
    .catch(err => {
      container.textContent = 'Failed to load code.';
      console.error('Fetch error:', err);
    });
});

document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const parentAccordion = header.closest('[id$="-accordion"]'); // Finds the parent container
    const targetId = header.getAttribute('data-target');
    const targetPanel = document.getElementById(targetId);
    const icon = header.querySelector('svg, i'); // svg for topics, i for projects

    // Close all other panels in the same accordion group
    parentAccordion.querySelectorAll('.accordion-panel, .accordion-content').forEach(panel => {
      if (panel !== targetPanel) {
        panel.style.maxHeight = '0';
        panel.classList.add('hidden');
      }
    });

    // Reset icons
    parentAccordion.querySelectorAll('svg, i').forEach(iconEl => {
      if (iconEl !== icon) {
        iconEl.classList.remove('rotate-180');
      }
    });

    const isOpen = targetPanel.style.maxHeight && targetPanel.style.maxHeight !== '0px';

    if (!isOpen) {
      targetPanel.classList.remove('hidden');
      targetPanel.style.maxHeight = targetPanel.scrollHeight + 'px';
      icon?.classList.add('rotate-180');
    } else {
      targetPanel.style.maxHeight = '0';
      icon?.classList.remove('rotate-180');
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = {
    researchers: document.getElementById('panel-researchers'),
    institutes: document.getElementById('panel-institutes'),
    students: document.getElementById('panel-students')
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-tab');

      // Toggle active tab
      tabButtons.forEach(b => b.classList.remove('border-violet-600', 'text-violet-600'));
      btn.classList.add('border-violet-600', 'text-violet-600');

      // Show correct panel
      Object.entries(tabPanels).forEach(([key, panel]) => {
        panel.classList.toggle('hidden', key !== selected);
      });
    });
  });
});



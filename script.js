// Icons
lucide.createIcons();

// Timeline click activation
const timelineItems = document.querySelectorAll('.timeline-item');

timelineItems.forEach(item => {
  item.addEventListener('click', () => {
    timelineItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});


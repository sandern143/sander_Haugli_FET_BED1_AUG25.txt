function toggleAccessibility() {
  const accessToggle = document.getElementById('accessToggle');
  const allParagraphs = document.querySelectorAll('p');

  allParagraphs.forEach(function (p) {
    if (accessToggle.checked) {
      // Toggle is ON - increase font size by 20%
      const currentSize = window.getComputedStyle(p).fontSize;
      const currentSizeNum = parseFloat(currentSize);
      const newSize = currentSizeNum * 1.2;
      p.style.fontSize = newSize + 'px';
    } else {
      // toggle is off and it goes back to normlal size
      p.style.fontSize = '';
    }
  });
}


$(document).ready(function () {
  $('#accessToggle').on('change', toggleAccessibility);
});

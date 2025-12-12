function updateAboutMe() {
  
  const nameSpan = document.querySelector('.aboutme');
  if (nameSpan) {
    nameSpan.textContent = 'Sander Haugli, the code master';
  }

  
  const aboutSection = document.querySelector('#about');
  if (aboutSection) {
    const paragraphs = aboutSection.querySelectorAll('p');
    const newTexts = [
      'I enjoy workoing out and coding.',
      'I like hanging out with friends and building web apps, i dont like when my dog is angry, my dogs name is tinka, its a staffy',
    ];
    paragraphs.forEach(function (p, idx) {
      if (p.textContent.trim().toLowerCase().includes('something about me')) {
        p.textContent = newTexts[idx] || newTexts[0];
      }
    });

    
    aboutSection.addEventListener('click', function (e) {
      const target = e.target;
      
      if (target.tagName === 'P' || target.classList.contains('aboutme')) {
        target.style.backgroundColor = 'powderblue';
        target.style.color = 'white';
      }
    });
  }
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateAboutMe);
} else {
  updateAboutMe();
}

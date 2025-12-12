function updateContactInfo() {
  let email;
  let telephone_number;
  let address;


  while (true) {
    email = prompt('Enter your email address:');
    if (email === null) return; // User cancelled
    if (email.includes('@') && email.includes('.')) {
      break;
    } else {
      alert('Invalid email. Please include both @ and . in your email address.');
    }
  }

  
  while (true) {
    telephone_number = prompt('Enter your telephone number:');
    if (telephone_number === null) return; // User cancelled
    if (telephone_number.trim().length > 0) {
      break;
    } else {
      alert('Telephone number cannot be empty.');
    }
  }

  
  while (true) {
    address = prompt('Enter your address:');
    if (address === null) return; 
    if (address.trim().length > 0) {
      break;
    } else {
      alert('Address cannot be empty.');
    }
  }

  // Update contact info in HTML using jQuery selectors (no new IDs)
  // Target: #contact section, first col-md-4 has telephone, second has email, third has address
  const contactCols = $('#contact #contactDetails .col-md-4');
  
  // Update telephone (first col-md-4)
  $(contactCols[0]).find('.text-muted').text(telephone_number);
  
  // Update email (second col-md-4)
  $(contactCols[1]).find('.text-muted').text(email);
  
  // Update address (third col-md-4)
  $(contactCols[2]).find('.text-muted').text(address);

  // Log to console in specified format
  console.log('From: ' + email);
  console.log('Contact: ' + telephone_number);
  console.log('Address: ' + address);
}

// Initialize click handler when DOM is ready
$(document).ready(function () {
  $('#updateContactBtn').on('click', updateContactInfo);
});

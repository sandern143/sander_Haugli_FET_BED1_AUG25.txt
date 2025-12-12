$(document).ready(function () {
  // Show the Bootstrap toast when the Like button is clicked
  $(document).on('click', '#liveToastBtn', function (e) {
    e.preventDefault();
    const toastEl = document.getElementById('liveToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  });

  // When I'm Bored button is clicked, call the Bored API and log response
  $(document).on('click', '#boredBtn', function (e) {
    e.preventDefault();
    const url = 'http://boredapi.restapi.co.za/';
    $.get(url)
      .done(function (data) {
        console.log('Bored API response:', data);
      })
      .fail(function (err) {
        console.error('Bored API error:', err);
      });
  });
});

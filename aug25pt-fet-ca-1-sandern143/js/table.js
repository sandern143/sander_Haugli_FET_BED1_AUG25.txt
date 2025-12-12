document.addEventListener('DOMContentLoaded', function () {
  // Populate table using vanilla JavaScript
  const rows = [
    { id: 1, icon: 'bi bi-laptop', desc: 'Frontend Dev', info: 'JavaScript, HTML, CSS', img: './img/avatar1.png' },
    { id: 2, icon: 'bi bi-code-slash', desc: 'Backend Dev', info: 'Node.js & APIs', img: './img/avatar2.png' },
    { id: 3, icon: 'bi bi-gear', desc: 'DevOps', info: 'CI/CD & Docker', img: './img/avatar3.png' },
    { id: 4, icon: 'bi bi-brush', desc: 'UI Designer', info: 'Design systems & UX', img: './img/coding.png' },
    { id: 5, icon: 'bi bi-chat-dots', desc: 'Mentor', info: 'Code reviews & teaching', img: './img/main.jpg' }
  ];

  const tbody = document.querySelector('#personalTable tbody');
  if (!tbody) return;

  rows.forEach(function (r) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <th scope="row">${r.id}</th>
      <td><i class="${r.icon}" aria-hidden="true"></i></td>
      <td>${r.desc}</td>
      <td>${r.info}</td>
      <td><img src="${r.img}" alt="${r.desc}" class="table-img" style="width:64px;cursor:pointer;border-radius:6px"></td>
    `;
    tbody.appendChild(tr);
  });

  // This one will open image in new tab when clicked
  $(document).on('click', '#personalTable img.table-img', function () {
    const src = $(this).attr('src');
    if (src) {
      window.open(src, '_blank');
    }
  });

  // change font color on hover for odd-numbered rows (1,3,5)
  // resets to black when leaving
  $('#personalTable tbody').on('mouseenter', 'tr:nth-child(odd)', function () {
    $(this).css('color', '#1e88e5');
  });
  $('#personalTable tbody').on('mouseleave', 'tr:nth-child(odd)', function () {
    $(this).css('color', 'black');
  });
});

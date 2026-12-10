/* Phone-only layout fixes (Dec 10, 2026). Own file, so it is easy to remove.
   Copies each table's column header text into data-label on the cells below it,
   and marks the table with .phone-cards. The phone CSS (phone-fixes.css) then
   shows each row as a stacked card on screens 700px wide or less.
   Only the Helpful Links page and the Materials I Cut page are changed.
   No words or links are changed. */
(function () {
  var path = location.pathname.replace(/index\.html$/, '');
  var isHelpful = /\/resources\/HELPFUL_LINKS(\.html)?$/.test(path);
  var isMaterials = /\/materials\/$/.test(path);
  if (!isHelpful && !isMaterials) return;

  document.querySelectorAll('.markdown-body table').forEach(function (table) {
    var heads = table.querySelectorAll('thead th');
    if (!heads.length) return;
    var labels = Array.prototype.map.call(heads, function (th) {
      return th.textContent.replace(/\s+/g, ' ').trim();
    });
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) {
        if (labels[i]) td.setAttribute('data-label', labels[i]);
      });
    });
    table.classList.add('phone-cards');
  });
})();

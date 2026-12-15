// Header date: when the site was last published. GitHub Pages stamps every
// page with its publish time; the date written in the HTML is the fallback.
(function () {
  var published = new Date(document.lastModified);
  if (isNaN(published) || Date.now() - published < 5000) return; // no stamp sent
  var el = document.getElementById("published");
  el.textContent = published.toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "America/New_York"
  });
  el.dateTime = published.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
})();

const id = new URLSearchParams(window.location.search).get('city');

const nameEl = document.getElementById('city-name');
const introEl = document.getElementById('city-intro');
const sitesEl = document.getElementById('sites');

fetch('data/cities.json')
    .then(function (res) { return res.json(); })
    .then(function (data) {
        // unknown or missing city
        if (!id || !Object.hasOwn(data, id)) {
            nameEl.textContent = 'City not found';
            return;
        }

        const city = data[id];
        document.title = city.name + ' | Atharuna';
        nameEl.textContent = city.name;
        introEl.textContent = city.intro;

        city.sites.forEach(function (site) {
    // a clickable link if the site has a wiki page, a plain card otherwise
    const card = document.createElement(site.wiki ? 'a' : 'article');
    card.className = 'site-card';
    if (site.wiki) {
        card.href = site.wiki;
        card.target = '_blank';
        card.rel = 'noopener';
    }

    const img = document.createElement('img');
    img.src = site.image;
    img.alt = site.imageAlt;
    img.loading = 'lazy';

    const title = document.createElement('h3');
    title.textContent = site.name;

    const text = document.createElement('p');
    text.textContent = site.description;

    card.append(img, title, text);

    if (site.wiki) {
        const more = document.createElement('span');
        more.className = 'read-more';
        more.textContent = 'Read more on Wikipedia →';
        card.appendChild(more);
    }

    sitesEl.appendChild(card);
});
    })
    .catch(function () {
        nameEl.textContent = 'Could not load the data';
    });
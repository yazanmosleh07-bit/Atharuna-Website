const id = new URLSearchParams(window.location.search).get('city');

const nameEl = document.getElementById('city-name');
const introEl = document.getElementById('city-intro');
const sitesEl = document.getElementById('sites');

function makeLink(text, href) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
}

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
            const card = document.createElement('article');
            card.className = 'site-card';

            const img = document.createElement('img');
            img.src = site.image;
            img.alt = site.imageAlt;
            img.loading = 'lazy';

            const title = document.createElement('h3');
            title.textContent = site.name;

            const text = document.createElement('p');
            text.textContent = site.description;

            card.append(img, title, text);

            // practical info: only shown when the data has it
            const details = document.createElement('ul');
            details.className = 'details';
            [['Opening hours', site.hours], ['Tickets', site.tickets]].forEach(function (pair) {
                if (!pair[1]) return;
                const li = document.createElement('li');
                const label = document.createElement('strong');
                label.textContent = pair[0] + ': ';
                li.append(label, pair[1]);
                details.appendChild(li);
            });
            if (details.children.length > 0) card.appendChild(details);

            // links: the map link needs no extra data
            const links = document.createElement('div');
            links.className = 'links';
            const query = site.mapQuery || (site.name + ' ' + city.name + ' Jordan');
            links.appendChild(makeLink(
                'Open in Google Maps',
                'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)
            ));
            if (site.wiki) {
                links.appendChild(makeLink('Read more on Wikipedia', site.wiki));
            }
            card.appendChild(links);

            sitesEl.appendChild(card);
        });
    })
    .catch(function () {
        nameEl.textContent = 'Could not load the data';
    });
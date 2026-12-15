const cities = document.querySelectorAll('.city');
const label = document.getElementById('city-label');
const isTouch = window.matchMedia('(hover: none)').matches;
const defaultText = isTouch ? 'Tap a city' : 'Hover over a city';
label.textContent = defaultText;
const names = {};

// load the display names from the same JSON the city page uses
fetch('data/cities.json')
    .then(function (res) { return res.json(); })
    .then(function (data) {
        for (const id in data) {
            names[id] = data[id].name;
        }
    });

cities.forEach(function (city) {
    city.addEventListener('mouseenter', function () {
        label.textContent = names[city.id] || city.id;
    });

    city.addEventListener('mouseleave', function () {
        label.textContent = defaultText;
    });

    city.addEventListener('click', function () {
        window.location.href = 'city.html?city=' + city.id;
    });
});

// the dead sea hover
const sea = document.querySelector('.water');

sea.addEventListener('mouseenter', function () {
    label.textContent = 'Dead Sea';
});

sea.addEventListener('mouseleave', function () {
    label.textContent = defaultText;
});
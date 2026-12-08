const cities = document.querySelectorAll('.city');

cities.forEach(function (city) {
    city.addEventListener('click', function () {
        // 1. clear the old selection
        cities.forEach(function (c) {
            c.classList.remove('selected');
        });

        // 2. mark the clicked one
        city.classList.add('selected');

        // 3. show its name under the map
        document.getElementById('info').textContent = city.id;
    });
});
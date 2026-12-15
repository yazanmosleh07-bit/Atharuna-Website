# Atharuna (أثرنا)

Atharuna means "our antiquities". It's a small website for finding historical places in Jordan. You pick a governorate on a map, and it opens a page with that area's main sites, a photo of each, and a link to read more on Wikipedia.

I built it as a university project. It started as a requirements analysis (who would use a site like this, and what do they actually need to do?), and then I designed and coded it myself, with Claude (an AI assistant) helping along the way. The site is in English for now, since that's what most tourists will read.

You can use the Website from [Here](https://yazanmosleh07-bit.github.io/Atharuna-Website/)

## How it's put together

It's plain HTML, CSS and JavaScript, with no frameworks.

```
index.html      the map page
city.html       one template page that shows any governorate
about.html      about the project and photo credits
css/style.css   all the styling
js/main.js      map hover and click
js/city.js      builds a city page from the URL
js/about.js     builds the photo credits list
data/           cities.json, the info for every governorate
images/         the SVG map and the site photos
```

The map is an inline SVG where each governorate is its own shape. Clicking one goes to `city.html?city=amman`, and `city.js` reads the name from the address, finds that city in `data/cities.json`, and fills the page in. So there's only one city page to maintain, not twelve.

## Photos and credits

The photos come from Wikimedia Commons and are used under free licenses (CC BY, CC BY-SA, or public domain). The author and license for each one are listed on the About page. The map is also from Wikimedia Commons.

## What's missing

Some governorates only have two or three sites so far, and the descriptions are short on purpose. If I have time, I'd like to add search and more places per city.

import type { GiphyRandomResponse } from "./giphy.response";

const API_KEY = 'wUlWiQLLrkoJIh8kakLgnywwAsexNZlI';

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src =  url;

    document.body.append(imgElement);
};

myRequest
.then((response) => response.json())
.then(({ data } : GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    if (imageUrl) {
        createImageInsideDOM(imageUrl);
    }
})
.catch((err) => {
    console.error(err);
})
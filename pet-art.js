/* Individually illustrated companion portraits. Local assets, loaded only for displayed pets. */
function petArt(i){if(!i||!i.image)return '';return `<img class="pet-art pet-portrait" src="${i.image}" alt="" draggable="false" decoding="async">`;}

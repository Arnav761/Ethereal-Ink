
document.addEventListener("DOMContentLoaded", () => {
    const storedTiles = JSON.parse(localStorage.getItem("tiles")) || [];
    const tilesContainer = document.getElementById('tilesContainer');

    tilesContainer.innerHTML = ''; 

    storedTiles.forEach(tile => {
        createTile(tile.content, tile.likes);
    });
});

document.getElementById('addButton').addEventListener('click', function() {
    const inputField = document.getElementById('userInput');
    const inputValue = inputField.value;

    if (inputValue.trim()) {
        const storedTiles = JSON.parse(localStorage.getItem("tiles")) || [];
        const newTile = { content: inputValue, likes: 0 };
        storedTiles.push(newTile);
        localStorage.setItem("tiles", JSON.stringify(storedTiles));

        createTile(newTile.content, newTile.likes);
        inputField.value = ''; 
    }
});



function createTile(content, likes) {
    const tilesContainer = document.getElementById('tilesContainer');
    const tile = document.createElement('div');
    tile.className = 'tile';

    tile.innerHTML = `
        <div>${content.replace(/[\n\r]/g, '<br>')}</div>
        <button class="likeButton">Like</button>
        <span class="likeCount">${likes} Likes</span>
    `;

    const likeButton = tile.querySelector('.likeButton');
    const likeCount = tile.querySelector('.likeCount');

    likeButton.addEventListener('click', function() {
        likes++;
        likeCount.textContent = `${likes} Likes`;
        
        updateLikesInStorage(content, likes);
    });

    tilesContainer.appendChild(tile);
}

function updateLikesInStorage(content, newLikes) {
    const storedTiles = JSON.parse(localStorage.getItem("tiles")) || [];
    const updatedTiles = storedTiles.map(tile => {
        if (tile.content === content) {
            return { content: tile.content, likes: newLikes };
        }
        return tile;
    });
    localStorage.setItem("tiles", JSON.stringify(updatedTiles));
}
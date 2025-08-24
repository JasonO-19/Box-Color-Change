const button = document.getElementById('change-color');
const colorBox = document.getElementById('box');
const displayColor = document.getElementById('display-color');
const hexCharacters = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

function getRandomHexCharacter(){
    const randomIndex = Math.floor(Math.random() * hexCharacters.length);
    return hexCharacters[randomIndex];
}

function getRandomColor(){
    let color = "#";
    for (let i = 0; i < 6; i++){
        color += getRandomHexCharacter();
    }
    displayColor.innerText = color;
    return color;
}
button.addEventListener("click", () => {
    colorBox.style.backgroundColor = getRandomColor();
})
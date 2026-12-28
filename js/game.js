let canvas;
let world;
let keyboard = new KeyBoard();

function init() {

    canvas = document.getElementById('canvas');
    world = new World(canvas);

    console.log("My Character is", world);

}

window.addEventListener("keypress", (e) => {
    console.log(e);   
});
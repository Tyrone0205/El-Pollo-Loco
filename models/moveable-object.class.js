class MoveableObject {
    x = 120;
    y = 280;
    img;
    height = 150;
    width = 100;
    imageCache = {};

    loadImage(path) {
        this.img = new Image(); //this.image = document.getElementById('image'); <img id="image" statt es im html anzulegen haben wir es mit new Image mithilfe von js gemacht>
        this.img.src = path;
    }

    loadImages(arr) {
        arr.array.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = path;
        });
    }

    moveRight() {
        console.log("Moving right!");
    }

    moveLeft() {

    }
}
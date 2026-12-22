class MoveableObject {
    x = 120;
    y = 280;
    img;
    height = 150;
    width = 100;

    loadImage(path) {
        this.img = new Image(); //this.image = document.getElementById('image'); <img id="image" statt es im html anzulegen haben wir es mit new Image mithilfe von js gemacht>
        this.img.src = path;
    }

    moveRight() {
        console.log("Moving right!");
    }

    moveLeft() {

    }
}
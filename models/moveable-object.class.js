class MoveableObject {
    x;
    y;
    img;

    loadImage(path) {
        this.image = new Image(); //this.image = document.getElementById('image'); <img id="image" statt es im html anzulegen haben wir es mit new Image mithilfe von js gemacht>
        this.image.src = path;
    }

    moveRight() {
        console.log("Moving right!");
    }

    moveLeft() {

    }
}
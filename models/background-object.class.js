class BackgroundObject extends MoveableObject {
    constructor(imagePath, x, y) {
        super().loadImage(imagePath);
        this.x = x;
        this.y = y;
        this.width = 720;
        this.height = 400;
    }
}
class Cloud extends MoveableObject {

    constructor() {
        super().loadImage("img/5_background/layers/4_clouds/1.png")
        this.x = 0 + (Math.random() * 400);
        this.y = 50;
        this.width = 500;
        this.height = 250;
    }

}
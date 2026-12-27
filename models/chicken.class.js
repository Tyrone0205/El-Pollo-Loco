class Chicken extends MoveableObject {

    height = 60;
    width = 80;
    y = 390;

    constructor() {
        super().loadImage("img/3_enemies_chicken/chicken_normal/1_walk/1_w.png")
        this.x = 200 + (Math.random() * 400);
    }

}
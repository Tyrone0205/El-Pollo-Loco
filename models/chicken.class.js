class Chicken extends MoveableObject {

    height = 60;
    width = 80;
    y = 385;
    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    constructor() {
        super().loadImage("img/3_enemies_chicken/chicken_normal/1_walk/1_w.png")
        this.loadImages(this.IMAGES_WALKING);

        this.x = 200 + (Math.random() * 400);
        this.speed = 0.15 + Math.random() * 0.25;

        this.animate();
    }

    animate() {
        startGameInterval(() => {
            this.moveLeft();
        }, 1000 / 60);
        
        startGameInterval(() => {
            // Walking-Animation
            this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }

}
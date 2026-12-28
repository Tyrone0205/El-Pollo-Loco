class World {

    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ];
    clouds = [
        new Cloud(),
    ]
    backgroundObjects = [
        new BackgroundObject("img/5_background/layers/air.png", -720),
        new BackgroundObject("img/5_background/layers/3_third_layer/2.png", -720),
        new BackgroundObject("img/5_background/layers/2_second_layer/2.png", -720),
        new BackgroundObject("img/5_background/layers/1_first_layer/2.png", -720),        

        new BackgroundObject("img/5_background/layers/air.png", 0),
        new BackgroundObject("img/5_background/layers/3_third_layer/1.png", 0),
        new BackgroundObject("img/5_background/layers/2_second_layer/1.png", 0),
        new BackgroundObject("img/5_background/layers/1_first_layer/1.png", 0),
        new BackgroundObject("img/5_background/layers/air.png", 720),
        new BackgroundObject("img/5_background/layers/3_third_layer/2.png", 720),
        new BackgroundObject("img/5_background/layers/2_second_layer/2.png", 720),
        new BackgroundObject("img/5_background/layers/1_first_layer/2.png", 720),

        new BackgroundObject("img/5_background/layers/air.png", 720 * 2),
        new BackgroundObject("img/5_background/layers/3_third_layer/1.png", 720 * 2),
        new BackgroundObject("img/5_background/layers/2_second_layer/1.png", 720 * 2),
        new BackgroundObject("img/5_background/layers/1_first_layer/1.png", 720 * 2),
        new BackgroundObject("img/5_background/layers/air.png", 720 * 3),
        new BackgroundObject("img/5_background/layers/3_third_layer/2.png", 720 * 3),
        new BackgroundObject("img/5_background/layers/2_second_layer/2.png", 720 * 3),
        new BackgroundObject("img/5_background/layers/1_first_layer/2.png", 720 * 3),
        
    ];
    canvas;
    ctx;
    keyboard;
    camera_x = 0;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
    }

    setWorld() {
        this.character.world = this;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

        this.ctx.translate(this.camera_x, 0); /* Der Context verschiebt sich hierdurch nach links */

        this.addObjectsToMap(this.backgroundObjects);

        this.addToMap(this.character);

        this.addObjectsToMap(this.enemies);

        this.addObjectsToMap(this.clouds);

        this.ctx.translate(-this.camera_x, 0); /* Das ding wird ja 50 - 60 mal die sekunde aufgerufen, deshalb den context wieder am ende zurücksetzen */

        // Draw() wird immer wieder aufgerufen
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        })
    }

    addObjectsToMap(objects) {
        objects.forEach(obj => {
            this.addToMap(obj);
        })
    }
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }

        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height)
        if (mo.otherDirection) {
            this.flipImageBack(mo); /* Wir wollen ja die nächsten Bilder, wieder wie vorher eingesetzt werden, deshalb wird hier der context zurückgesetzt */
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0); /*Wir fangen nun auch rechts an zu zeichnen*/
        this.ctx.scale(-1, 1);
        mo.x = mo.x * - 1; /* X-Koordinate fängt nun von rechts an */
    }

    flipImageBack(mo) {
        mo.x = mo.x * - 1; /* X-Koordinate fängt nun von rechts an */
        this.ctx.restore();
    }
}
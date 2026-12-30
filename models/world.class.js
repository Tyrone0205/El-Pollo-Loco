class World {

    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    statusBar = new StatusBar();
    throwableObject = [
        new ThrowableObject()
    ];

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.checkCollisions();
    }

    setWorld() {
        this.character.world = this;
    }

    checkCollisions() {
        setInterval(() => {
            this.level.enemies.forEach((enemy) => {
                if(this.character.isColliding(enemy)) {
                    console.log('Collision with Character, Enery =', this.character.energy);
                    this.character.hit();
                    this.statusBar.setPercentage(this.character.energy);
                }
            });
        }, 200); 
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

        this.ctx.translate(this.camera_x, 0); /* Der Context verschiebt sich hierdurch nach links */

        this.addObjectsToMap(this.level.backgroundObjects);


        this.ctx.translate(-this.camera_x, 0); // Back
        // Space for fixed Objects
        this.addToMap(this.statusBar);
        this.ctx.translate(this.camera_x, 0); // Forwards
        
        this.addToMap(this.character);

        this.addObjectsToMap(this.level.enemies);

        this.addObjectsToMap(this.throwableObject);

        this.addObjectsToMap(this.level.clouds);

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

        mo.drawImg(this.ctx);

        mo.drawFrame(this.ctx);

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
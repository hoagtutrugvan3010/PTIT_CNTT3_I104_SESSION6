interface ChangeSpeed {
  speedUp(value: number): void;
  slowDown(value: number): void;
  stop(): void;
}

class Vehicle implements ChangeSpeed {
  private speed: number = 0;

  speedUp(value: number): void {
    this.speed += value;
    console.log(`Tốc độ hiện tại: ${this.speed}`);
  }

  slowDown(value: number): void {
    this.speed -= value;
    if (this.speed < 0) this.speed = 0;
    console.log(`Tốc độ hiện tại: ${this.speed}`);
  }

  stop(): void {
    this.speed = 0;
    console.log(`Phương tiện đã dừng. Tốc độ hiện tại: ${this.speed}`);
  }
}

const car = new Vehicle();
car.speedUp(50);
car.slowDown(20);
car.stop();
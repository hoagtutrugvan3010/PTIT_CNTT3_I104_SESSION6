interface Geometry {
  calculateArea(): number;
  calculatePerimeter(): number;
}

class Circle implements Geometry {
  constructor(private radius: number) {}

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }

  calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle implements Geometry {
  constructor(private width: number, private height: number) {}

  calculateArea(): number {
    return this.width * this.height;
  }

  calculatePerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

const circle = new Circle(5);
console.log(`Hình tròn - Diện tích: ${circle.calculateArea()}, Chu vi: ${circle.calculatePerimeter()}`);

const rectangle = new Rectangle(4, 6);
console.log(`Hình chữ nhật - Diện tích: ${rectangle.calculateArea()}, Chu vi: ${rectangle.calculatePerimeter()}`);
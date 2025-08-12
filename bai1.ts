
abstract class Shape {
    constructor(public name: string) {}

    getName(): string {
        return this.name;
    }

    abstract getSize(): string; 
}
class Rectangle extends Shape {
    constructor(name: string, public width: number, public height: number) {
        super(name);
    }

    getSize(): string {
        return `Chiều rộng: ${this.width}, Chiều cao: ${this.height}`;
    }
}
const rect = new Rectangle("Hình chữ nhật", 10, 5);
console.log(rect.getName()); 
console.log(rect.getSize()); 
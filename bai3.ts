abstract class Animal {
  constructor(public name: string) {}

  abstract makeSound(): void;

  sleep(): void {
    console.log(`${this.name} đang ngủ...`);
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log(`${this.name} sủa: Gâu gâu!`);
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log(`${this.name} kêu: Meo meo!`);
  }
}

const dog = new Dog("Chó Husky");
dog.makeSound();
dog.sleep();

const cat = new Cat("Mèo Anh");
cat.makeSound();
cat.sleep();
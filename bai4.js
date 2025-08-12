var Circle = /** @class */ (function () {
    function Circle(radius) {
        this.radius = radius;
    }
    Circle.prototype.calculateArea = function () {
        return Math.PI * this.radius * this.radius;
    };
    Circle.prototype.calculatePerimeter = function () {
        return 2 * Math.PI * this.radius;
    };
    return Circle;
}());
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.calculateArea = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.calculatePerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var circle = new Circle(5);
console.log("H\u00ECnh tr\u00F2n - Di\u1EC7n t\u00EDch: ".concat(circle.calculateArea(), ", Chu vi: ").concat(circle.calculatePerimeter()));
var rectangle = new Rectangle(4, 6);
console.log("H\u00ECnh ch\u1EEF nh\u1EADt - Di\u1EC7n t\u00EDch: ".concat(rectangle.calculateArea(), ", Chu vi: ").concat(rectangle.calculatePerimeter()));

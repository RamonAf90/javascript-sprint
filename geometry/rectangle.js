
class Rectangle {
  constructor(width, height) {
    this.width = Number(width);
    this.height = Number(height);
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

const rectangle = new Rectangle(5, 3);

module.exports = { Rectangle, rectangle };


class Triangle {
  constructor(sideA, sideB, sideC) {
    this.sideA = Number(sideA);
    this.sideB = Number(sideB);
    this.sideC = Number(sideC);
  }

  perimeter() {
    return this.sideA + this.sideB + this.sideC;
  }

  area() {
    
    const s = this.perimeter() / 2;
    const a = this.sideA, b = this.sideB, c = this.sideC;
    const inside = s * (s - a) * (s - b) * (s - c);
    return Math.sqrt(inside);
  }
}

const triangle = new Triangle(3, 4, 5);

module.exports = { Triangle, triangle };

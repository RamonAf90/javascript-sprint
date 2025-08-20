
const { Rectangle } = require('./rectangle');

class Square extends Rectangle {
  constructor(side) {

    super(side, side);
    this.side = Number(side);
  }
}

const rectangle = new Rectangle(5, 3);

const square = new Square(4);

module.exports = { Square, square, rectangle };

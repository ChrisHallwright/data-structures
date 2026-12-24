export class KnightMoves {
  constructor() {
    this.vertices = [];
    Array.from({ length: 8 }, (_, i) => i).forEach(y => {
      Array.from({ length: 8 }, (_, i) => i).forEach(x => {
        this.vertices.push([x, y]);
      });
    });

    this.edges = [];
    for (let i = 0; i < 64; i++) {
      let moves = [];
      [vx, vy] = this.vertices[i];
      [[1, 2], [2, 1], [2, -1], [1, -2], [-2, -1]
        , [-1, -2], [-2, 1], [-1, 2]].forEach(move => {
          let newX = vx + move[0], newY = vy + move[1];
          if (0 <= newX && newX <= 7 && 0 <= newY && newY <= 7) {
            moves.push([newX, newY]);
          }
      });
      this.edges.push(moves);
    }
  }
}
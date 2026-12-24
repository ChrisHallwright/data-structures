import { KnightMoves } from './knightmoves.js';

describe('Establish Vertices and Edges', () => {

  test('Vertices established', () => {
    const vertices = new KnightMoves().vertices;
    expect(vertices.length).toBe(64);
    expect(vertices[62]).toEqual([6, 7]);
  });

  test('Edges established', () => {
    const board = new KnightMoves();
    expect(board.vertices[0]).toEqual([0, 0]);
    expect(board.edges[0].sort()).toEqual([[1, 2], [2, 1]]);
    expect(board.vertices[27]).toEqual([3, 3]);
    expect(board.edges[27].sort()).toEqual([[1, 2], [1, 4], [2, 1], [2, 5], 
      [4, 1], [4, 5], [5, 2], [5, 4]]);
    expect(board.vertices[58]).toEqual([2, 7]);
    expect(board.edges[58].sort()).toEqual([[0, 6], [1, 5], [3, 5], [4, 6]]);
  });

})
import { test, expect, describe } from "@jest/globals";
import { getMoves, knightMoves } from "./knightLogic.js";

describe("getMoves", () => {
  test("from [0,0] only returns valid moves within the board", () => {
    const moves = getMoves([0, 0]);

    expect(moves).toEqual(
      expect.arrayContaining([
        [2, 1],
        [1, 2],
      ]),
    );

    // It must have exactly 2 valid moves
    expect(moves.length).toBe(2);
  });

  test("It does not return positions off the board", () => {
    const moves = getMoves([0, 0]);

    moves.forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(8);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(8);
    });
  });

  test("from the center [3,3] returns 8 possible moves", () => {
    const moves = getMoves([3, 3]);

    expect(moves.length).toBe(8);
  });

  test("does not return duplicate positions", () => {
    const moves = getMoves([3, 3]);

    const uniqueMoves = new Set(moves.map((move) => move.toString()));

    expect(uniqueMoves.size).toBe(moves.length);
  });

  test("correct moves from [1,1]", () => {
    const moves = getMoves([1, 1]);

    expect(moves).toEqual(
      expect.arrayContaining([
        [3, 2],
        [2, 3],
        [0, 3],
        [3, 0],
      ]),
    );
  });
});

describe("knightMoves", () => {
  test("returns direct move when destination is one knight move away", () => {
    const path = knightMoves([0, 0], [1, 2]);

    expect(path).toEqual([
      [0, 0],
      [1, 2],
    ]);
  });

  test("returns a valid shortest path from [0,0] to [3,3]", () => {
    const path = knightMoves([0, 0], [3, 3]);

    // It must start and end correctly.
    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([3, 3]);

    // The minimum length is 3 nodes (2 moves)
    expect(path.length).toBe(3);
  });

  test("returns a valid shortest path from [3,3] to [0,0]", () => {
    const path = knightMoves([3, 3], [0, 0]);

    expect(path[0]).toEqual([3, 3]);
    expect(path[path.length - 1]).toEqual([0, 0]);

    expect(path.length).toBe(3);
  });

  test("returns a path from [0,0] to [7,7] with correct length", () => {
    const path = knightMoves([0, 0], [7, 7]);

    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([7, 7]);

    // Known minimum length for this case
    expect(path.length).toBe(7);
  });

  test("each step in the path is a valid knight move", () => {
    const path = knightMoves([0, 0], [7, 7]);

    for (let i = 0; i < path.length - 1; i++) {
      const [x1, y1] = path[i];
      const [x2, y2] = path[i + 1];

      const dx = Math.abs(x1 - x2);
      const dy = Math.abs(y1 - y2);

      const isValidMove = (dx === 2 && dy === 1) || (dx === 1 && dy === 2);

      expect(isValidMove).toBe(true);
    }
  });

  test("returns same position if start and end are equal", () => {
    const path = knightMoves([4, 4], [4, 4]);

    expect(path).toEqual([[4, 4]]);
  });
});

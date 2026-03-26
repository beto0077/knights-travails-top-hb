const possibleMovements = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

export function getMoves(position) {
  let moves = [];
  for (let index = 0; index < possibleMovements.length; index++) {
    const positionX = position[0] + possibleMovements[index][0];
    const positionY = position[1] + possibleMovements[index][1];
    const conditionX = 0 <= positionX && positionX < 8;
    const conditionY = 0 <= positionY && positionY < 8;
    if (conditionX && conditionY) {
      moves.push([positionX, positionY]);
    }
  }
  return moves;
}

export function knightMoves(start, end) {
  let queue = [
    {
      position: start,
      path: [start],
    },
  ];

  let visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const current = queue.shift();
    const { position, path } = current;

    const isDestinationReached =
      position[0] === end[0] && position[1] === end[1];

    if (isDestinationReached) {
      return path;
    }

    const moves = getMoves(position);

    for (let i = 0; i < moves.length; i++) {
      const next = moves[i];
      const key = next.toString();

      if (!visited.has(key)) {
        visited.add(key);

        queue.push({
          position: next,
          path: [...path, next],
        });
      }
    }
  }
}

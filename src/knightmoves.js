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
      let [vx, vy] = this.vertices[i];
      [[1, 2], [2, 1], [2, -1], [1, -2], [-2, -1]
        , [-1, -2], [-2, 1], [-1, 2]].forEach(move => {
          let newX = vx + move[0], newY = vy + move[1];
          if (0 <= newX && newX <= 7 && 0 <= newY && newY <= 7) {
            moves.push(8 * newY + newX);
          }
        });
      this.edges.push(moves);
    }
  }

  edgesFor(vertex) {
    [x, y] = vertex;
    return this.edges[8 * y + x];
  }

  knightMoves(fromVertex, toVertex) {
    const [fromX, fromY] = fromVertex;
    const fromNdx = 8 * fromY + fromX;
    const [toX, toY] = toVertex;
    const toNdx = 8 * toY + toX;

    const path = this.#findShortestPath(fromNdx, toNdx);

    return path.map(ndx => this.vertices[ndx]);
  }
  // Function to find shortest path sequence between start and end node using BFS
  #findShortestPath(fromNdx, toNdx) {
    // Initialize two queues, one for current layer and other for next layer
    let currentLayer = [];
    let nextLayer = [];

    // Initialize a dictionary to store parent node for each node
    const parentDict = {};

    // Add the start node to the current layer queue and mark it as visited
    currentLayer.push(fromNdx);
    parentDict[fromNdx] = null;

    // Traverse the graph using BFS
    while (currentLayer.length > 0) {
      // Get the current node from the current layer queue
      const currentNode = currentLayer.shift();

      // If the current node is the end node, return the path
      if (currentNode === toNdx) {
        return this.#reconstructPath(parentDict, fromNdx, toNdx);
      }

      // Add all the neighbors of the current node to the next layer queue
      for (const neighbor of this.edges[currentNode]) {
        if (!(neighbor in parentDict)) {
          nextLayer.push(neighbor);
          parentDict[neighbor] = currentNode;
        }
      }

      // If the current layer queue is empty, swap the current and next layer queues
      if (currentLayer.length === 0) {
        [currentLayer, nextLayer] = [nextLayer, currentLayer];
      }
    }

    // If the end node is not found, return null
    return null;
  }

  // Function to reconstruct the shortest path from the parent dictionary
  #reconstructPath(parentDict, startNode, endNode) {
    // Initialize the path list
    const path = [];

    // Start from the end node and follow the parent pointers to the start node
    let currentNode = endNode;
    while (currentNode !== null) {
      path.unshift(currentNode);
      currentNode = parentDict[currentNode];
    }

    return path;
  }

}
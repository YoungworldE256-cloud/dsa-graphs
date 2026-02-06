class Node {
  constructor(value, adjacent = new Set()) {
    this.value = value;
    this.adjacent = adjacent;
  }
}

class Graph {
  constructor() {
    this.nodes = new Set();
  }

  // this function accepts a Node instance and adds it to the nodes property on the graph
  addVertex(vertex) {
    this.nodes.add(vertex);
  }

  // this function accepts an array of Node instances and adds them to the nodes property on the graph
  addVertices(vertexArray) {
     for (let v of vertexArray) {
      this.addVertex(v);
    }
  }

  // this function accepts two vertices and updates their adjacent values to include the other vertex
  addEdge(v1, v2) {
    // optional safety: only add edges for vertices that are in the graph
    if (!this.nodes.has(v1) || !this.nodes.has(v2)) return;

    v1.adjacent.add(v2);
    v2.adjacent.add(v1);
  }

  // this function accepts two vertices and updates their adjacent values to remove the other vertex
  removeEdge(v1, v2) {
    v1.adjacent.delete(v2);
    v2.adjacent.delete(v1);

  }

  // this function accepts a vertex and removes it from the nodes property, it also updates any adjacency lists that include that vertex
  removeVertex(vertex) {
     if (!this.nodes.has(vertex)) return;

    // remove this vertex from all neighbors’ adjacency sets
    for (let neighbor of vertex.adjacent) {
      neighbor.adjacent.delete(vertex);
    }

    // finally remove vertex from the graph
    vertex.adjacent.clear(); // optional cleanup
    this.nodes.delete(vertex);
  }

  // this function returns an array of Node values using DFS
  depthFirstSearch(start) {
    const result = [];
    const stack = [start];
    const seen = new Set([start]);

    while (stack.length) {
      const curr = stack.pop();
      result.push(curr.value);

      for (let neighbor of curr.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          stack.push(neighbor);
        }
      }
    }

    return result;
  }

  // this function returns an array of Node values using BFS
  breadthFirstSearch(start) {
     const result = [];
    const queue = [start];
    const seen = new Set([start]);

    while (queue.length) {
      const curr = queue.shift();
      result.push(curr.value);

      for (let neighbor of curr.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }
}

module.exports = {Graph, Node}
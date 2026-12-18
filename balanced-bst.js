import { HashSet } from './hashset.js';

export class Node {
  constructor(data) {
    this.left = null;
    this.data = data;
    this.right = null;
  }

  setLeft(left) {
    this.left = left;
  }

  setRight(right) {
    this.right = right;
  }
}
export class Tree {

  constructor(array) {
    // Remove duplicates using hash set
    let hs = new HashSet();
    array.forEach(element => hs.add(element));
    array = hs.entries();

    // Sort
    array.sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
      } else {
        return String(b) > String(a) ? -1 : 1;
      }
    });
    this.root = this.#buildTree(array, 0, array.length - 1);
  }

  #buildTree(array, start, end) {
    if (start > end) {
      return null;
    }
    const mid = Math.floor((start + end) / 2);
    let node = new Node(array[mid]);
    node.setLeft(this.#buildTree(array, start, mid - 1));
    node.setRight(this.#buildTree(array, mid + 1, end));

    return node;
  }

  logTree() {
    prettyPrint(this.root);
  }

  includes(value) {
    let node = this.root;
    while (node !== null) {
      if (value === node.data) return true;
      node = value < node.data ? node.left : node.right;
    }
    return false;
  }

  inorder(node = this.root, result = []) {
    if (!node) return result;
    this.inorder(node.left, result);
    result.push(node.data);
    this.inorder(node.right, result);
    return result;
  }

  size() {
    return this.inorder().length;
  }
}

function prettyPrint(node, prefix = '', isLeft = true) {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

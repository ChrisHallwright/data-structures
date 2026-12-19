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

  #isNumeric = false;

  constructor(array) {
    // Remove duplicates using hash set
    let hs = new HashSet();
    array.forEach(element => hs.add(element));
    array = hs.entries();

    this.#isNumeric = array.every((element) => typeof element === 'number');

    // Sort
    array.sort((a, b) => {
      if (this.#isNumeric) {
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

  includes(value) {
    let node = this.root;
    while (node !== null) {
      if (value === node.data) return true;
      node = value < node.data ? node.left : node.right;
    }
    return false;
  }

  inOrder(node = this.root, result = []) {
    if (!node) return result;
    this.inOrder(node.left, result);
    result.push(node.data);
    this.inOrder(node.right, result);
    return result;
  }

  size() {
    return this.inOrder().length;
  }

  insert(value) {
    if (this.#isNumeric && typeof value !== 'number') {
      throw TypeError(`This is a numeric data set; you inserted '${value}'`);
    }
    const newNode = new Node(value);
    if (!this.root) {
      this.root = newNode;
    } else {
      this.#insertNode(this.root, newNode)
    }
  }

  #insertNode(node, newNode) {
    if (newNode.data < node.data) {
      node.left ? this.#insertNode(node.left, newNode) : node.left = newNode;
    } else if (newNode.data > node.data) {
      node.right ? this.#insertNode(node.right, newNode) : node.right = newNode;
    }
  }

  deleteItem(node = this.root, value) {
    if (node === null) {
      return;
    }
    if (node.data > value) {
      node.left = deleteItem(node.left, value)
    } else if (node.data < value) {
      node.right = deleteItem(node.right, value)
    } else {
      if (node.left === null) {
        return node.right;
      } else if (node.right === null) {
        return node.left;
      } else {
        const successorValue = this.#getSucc(node.right);
        node.data = successorValue;
        this.deleteItem(node.right, successorValue);
      }
    }
    return node;
  }

  #getSucc(currNode) {
    while (currNode.left !== null) {
      currNode = currNode.left;
    }
    return currNode.data;
  }
}

export function prettyPrint(node, prefix = '', isLeft = true) {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

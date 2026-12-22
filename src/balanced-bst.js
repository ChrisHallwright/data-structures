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

  deleteItem(value) {
    this.root = this.#deleteNode(this.root, value);
  }

  #deleteNode(node, value) {
    if (node === null) {
      return;
    }
    if (node.data > value) {
      node.left = this.#deleteNode(node.left, value)
    } else if (node.data < value) {
      node.right = this.#deleteNode(node.right, value)
    } else {
      if (node.left === null) {
        return node.right;
      } else if (node.right === null) {
        return node.left;
      } else {
        const succNode = this.successor(node.right);
        node.data = succNode.data;
        node.right = this.#deleteNode(node.right, succNode.data);
      }
    }
    return node;
  }

  successor(currNode) {
    while (currNode.left !== null) {
      currNode = currNode.left;
    }
    return currNode;
  }

  levelOrderTraverseIterative(nodeArr) {
    let travOrderData = []
    if (nodeArr.length === 0) { return travOrderData }
    while (nodeArr.some(el => !!el)) {
      let nextLevelNodeArr = [];
      nodeArr.forEach(naEl => {
        travOrderData.push(naEl.data);
        nextLevelNodeArr.push(naEl.left);
        nextLevelNodeArr.push(naEl.right);
      })
      nodeArr = nextLevelNodeArr.filter(el => !!el);
    }
    return travOrderData;
  }

  // Recursive version
  levelOrderTraverse(nodeArr, travOrderData = []) {
    if (nodeArr.length === 0 || nodeArr.every(el => !el)) {
      return travOrderData;
    }
    let nextLevelNodeArr = [];
    nodeArr.forEach(naEl => {
      if (naEl) {
        travOrderData.push(naEl.data);
        nextLevelNodeArr.push(naEl.left);
        nextLevelNodeArr.push(naEl.right);
      }
    })
    this.levelOrderTraverse(nextLevelNodeArr.filter(el => !!el), travOrderData);
  }

  levelOrderForEach(callback) {
    let array = this.levelOrderTraverse([this.root]);
    return array.map(callback);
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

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

  preOrder(node = this.root, result = []) {
    if (!node) return result;
    result.push(node.data);
    this.preOrder(node.left, result);
    this.preOrder(node.right, result);
    return result;
  }

  postOrder(node = this.root, result = []) {
    if (!node) return result;
    this.postOrder(node.left, result);
    this.postOrder(node.right, result);
    result.push(node.data);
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

  #levelOrderTraverseIterative(nodeArr, travOrderData) {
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
  }

  // Recursive version of level order traversal
  #levelOrderTraverse(nodeArr, travOrderData) {
    if (nodeArr.length === 0 || nodeArr.every(el => !el)) {
      return;
    }
    let nextLevelNodeArr = [];
    nodeArr.forEach(naEl => {
      if (naEl) {
        travOrderData.push(naEl.data);
        nextLevelNodeArr.push(naEl.left);
        nextLevelNodeArr.push(naEl.right);
      }
    })
    this.#levelOrderTraverse(nextLevelNodeArr.filter(el => !!el), travOrderData);
  }

  levelOrderForEach(callback) {
    let travOrderData = []
    this.#levelOrderTraverse([this.root], travOrderData);
    return travOrderData.map(callback);
  }

  inOrderForEach(callback) {
    return this.inOrder().map(callback);
  }

  preOrderForEach(callback) {
    return this.preOrder().map(callback);
  }

  postOrderForEach(callback) {
    return this.postOrder().map(callback);
  }

  #nodeFor(value) {
    let node = this.root;
    while (node !== null) {
      if (value === node.data) return node;
      node = value < node.data ? node.left : node.right;
    }
    return undefined;
  }

  height(value) {
    const node = this.#nodeFor(value);
    if (!node) {
      return undefined;
    }
    return this.#heightCount(node);
  }

  #heightCount(node) {
    if (node === null) { return -1 }
    return 1 + Math.max(
      this.#heightCount(node.left),
      this.#heightCount(node.right)
    );
  }

  depth(value, node = this.root, result = 0) {
    if (node == null) return undefined;           // not found
    if (node.data == value) return result;
    const left = this.depth(value, node.left, result + 1);
    if (left !== undefined) return left;
    return this.depth(value, node.right, result + 1);
  }

  isBalanced() {
    return (this.#checkBalance(this.root) !== -1);
  }

  #checkBalance(node) {
    if (node === null) return 0;
    const leftHeight = this.#checkBalance(node.left);
    if (leftHeight === -1) return -1;
    rightHeight = this.#checkBalance(node.right);
    if (rightHeight === -1) return -1;
    if (Math.abs(leftHeight - rightHeight) > 1) return -1;
    return Math.max(leftHeight, rightHeight) + 1;
  }

  rebalance() {
    const array = this.inOrder();
    this.root = this.#buildTree(array, 0, array.length - 1);    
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

export class LinkedList {

  #headNode;
  #tailNode;

  constructor(name) {
    this.name = name;
    this.#headNode = undefined;
    // Added tailNode to save O(n) complexity on append and tail functions
    this.#tailNode = undefined;
  }

  tail() {
    return this.#tailNode;
  }

  head() {
    return this.#headNode;
  }

  append(value) {
    const node = new Node(value);
    const tailNode = this.tail();
    tailNode ? tailNode.nextNode = node : this.#headNode = node;
    this.#tailNode = node;
    return node;
  }

  prepend(value) {
    const node = new Node(value);
    if (this.#headNode) {
      node.nextNode = this.#headNode;
    } else {
      this.#tailNode = node;
    }
    this.#headNode = node;
    return node;
  }

  size() {
    let count = 0;
    if (this.#headNode) {
      let node = this.#headNode;
      count++;
      while (node.nextNode != null) {
        node = node.nextNode;
        count++;
      }
    }
    return count;
  }

  at(index) {
    if (!this.#headNode) {
      return undefined;
    } else {
      let count = 0;
      let node = this.#headNode;
      while (count != index && node.nextNode != null) {
        node = node.nextNode;
        count++;
      }
      if (count === index) {
        return node;
      } else {
        return undefined;
      }
    }
  }

  pop() {
    const node = this.#headNode;
    if (!node) {
      return undefined;
    }
    this.#headNode = node.nextNode;
    if (!this.#headNode) {
      this.#headNode = undefined;
      this.#tailNode = undefined;
    }
    return node;
  }

  contains(value) {
    if (!this.#headNode) {
      return false;
    } else {
      let node = this.#headNode;
      while (String(node.value) !== String(value) && node.nextNode != null) {
        node = node.nextNode;
      }
      if (String(node.value) === String(value)) {
        return true;
      } else {
        return false;
      }
    }
  }

  findIndex(value) {
    if (!this.#headNode) {
      return -1;
    } else {
      let node = this.#headNode;
      let index = 0;
      while (String(node.value) !== String(value) && node.nextNode != null) {
        node = node.nextNode;
        index++;
      }
      if (String(node.value) === String(value)) {
        return index;
      } else {
        return -1;
      }
    }
  }


  toString() {
    if (!this.#headNode) {
      return '';
    } else {
      let node = this.#headNode;
      let rslt = `( ${node.value} )`;
      while (node.nextNode != null) {
        node = node.nextNode;
        rslt += ` -> ( ${node.value} )`;
      }
      rslt += ' -> null';
      return rslt;
    }
  }

  insertAt(index, ...values) {
    const listSize = this.size();
    if (index > listSize || index < 0) {
      throw RangeError(`Unable to insert into list '${this.name}' at index ${index}.`);
    }
    let newNodes = [];
    for (let i = 0; i < values.length; i++) {
      newNodes.push(new Node(values[i]));
    }
    // Link new nodes to each other before linking them into the list
    for (let i = 0; i < values.length - 1; i++) {
      newNodes[i].nextNode = newNodes[i + 1];
    }
    // If not appending at the end of the list, link the last new node to the one after the insert point
    if (index < listSize) {
      newNodes[values.length - 1].nextNode = this.at(index);
    } else { // Set new tail
      this.#tailNode = newNodes[values.length - 1];
    }
    //Finally link into the start of the new nodes
    if (index === 0) {
      this.#headNode = newNodes[0];
    } else {
      this.at(index - 1).nextNode = newNodes[0];
    }
  }

  removeAt(index) {
    const listSize = this.size();
    if (index >= listSize || index < 0) {
      throw RangeError(`List '${this.name}' does not have an index of ${index}.`);
    }
    if (index === 0) {
      if (listSize === 1) {
        this.#headNode = undefined;
      } else {
        this.#headNode = this.at(1);
      }
    } else {
      const priorNode = this.at(index - 1);
      if (index === listSize - 1) {
        priorNode.nextNode = null;
        this.#tailNode = priorNode;
      } else {
        priorNode.nextNode = this.at(index + 1);
      }
    }
  }
}

class Node {
  constructor(value = null) {
    this.value = value;
    this.nextNode = null;
  }
}
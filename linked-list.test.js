import { LinkedList } from './linked-list.js';

describe.skip('Linked list setup', () => {

  test('Named list is valid', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.name).toBe('exercises');
  });

  test('Unnamed list is invalid', () => {
    const linkedList = new LinkedList();
    expect(linkedList.name).toBe(undefined);
  });

  test('New list has undefined-pointing head node', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.headNode).toBe(undefined);
  });

});

describe.skip('Simple methods', () => {

  test('Appending a first node changes the head node to point to it', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    expect(linkedList.headNode.value).toBe('first');
  });

  test('Appending a second node changes the first node to point to it', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    linkedList.append('second');
    expect(linkedList.headNode.nextNode.value).toBe('second');
  });

  test('Prepending to an empty list gives a node with null nextNode', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.prepend('pos 1');
    expect(linkedList.headNode.nextNode).toBe(null);
  });

  test('Prepending to a non-empty list gives a node with nextNode of the prior first node', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    linkedList.prepend('pos 1');
    expect(linkedList.headNode.nextNode.value).toBe('first');
  });

  test('Size of an empty list is 0', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.size()).toBe(0);
  });

  test('Size after a prepend then an append is 2 and items are in the right place', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.prepend('first');
    linkedList.append('second');
    expect(linkedList.size()).toBe(2);
    expect(linkedList.headNode.value).toBe('first');
  });

  test('head function is the same as head node property', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.head()).toBe(undefined);
    linkedList.prepend('old first');
    linkedList.prepend('new first');
    expect(linkedList.size()).toBe(2);
    expect(linkedList.head()).toBe(linkedList.headNode);
  });

  test('Pop returns the first value or undefined if empty', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    linkedList.append('second');
    expect(linkedList.pop().value).toBe('first');
    expect(linkedList.pop().value).toBe('second');
    expect(linkedList.pop()).toBe(undefined);
  });

  test('Pop when only one value returns empty list with correct pointers', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    linkedList.pop();
    expect(linkedList.headNode).toBe(undefined);
    expect(linkedList.tailNode).toBe(undefined);
  });

});

describe.skip('Finding the node at an index or with a value', () => {

  test('Finds the node at index 0 if present', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    expect(linkedList.at(0).value).toBe('first');
  });

  test('Returns undefined if the index is not found', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    expect(linkedList.at(1)).toBe(undefined);
    linkedList.append('second');
    expect(linkedList.at(2)).toBe(undefined);
  });

  test('Returns undefined if the list is empty', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.at(0)).toBe(undefined);
  });

  test('Contains returns true when present, false when not including empty lists', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.contains('first')).toBe(false);
    linkedList.append('first');
    expect(linkedList.contains('first')).toBe(true);
    expect(linkedList.contains('second')).toBe(false);
    linkedList.append('second');
    expect(linkedList.contains('second')).toBe(true);
  });

  test('Find index returns the correct value when present, -1 when not including empty lists', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.findIndex('first')).toBe(-1);
    linkedList.append('first');
    expect(linkedList.findIndex('first')).toBe(0);
    expect(linkedList.findIndex('second')).toBe(-1);
    linkedList.append('second');
    expect(linkedList.findIndex('second')).toBe(1);
  });

});

describe.skip('Output representation of the list', () => {

  test('String representation of empty list is empty string', () => {
    const linkedList = new LinkedList('exercises');
    expect(linkedList.toString()).toBe('');
  });

  test('String representation of single item list shows item pointing to null', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    expect(linkedList.toString()).toBe('( first ) -> null');
  });

  test('String representation of multi-item list shows all items with last pointing to null', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append('first');
    expect(linkedList.toString()).toBe('( first ) -> null');
    linkedList.append('second');
    expect(linkedList.toString()).toBe('( first ) -> ( second ) -> null');
  });

  test('Exercise test', () => {
    const list = new LinkedList();
    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    expect(list.toString()).toBe('( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null');
  });

});

describe.skip('Extra credit tests - insert at, and remove at', () => {

  test('insertAt(0, values) for an empty list appends the nodes', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 2 ) -> null');
  });

  test('insertAt where index is the list size appends the nodes', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2);
    linkedList.insertAt(2, 3, 4);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> null');
  });

  test('insertAt throws a RangeError if index is beyond list size ', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2);
    expect(() => {
      linkedList.insertAt(3, 3, 4)
    }).toThrow(RangeError);
  });

  test('insertAt where index is 0 for an existing list inserts the nodes at the start', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 3, 4);
    linkedList.insertAt(0, 1, 2);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> null');
  });

  test('insertAt where index is mid-list inserts the nodes correctly', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2, 3);
    linkedList.insertAt(1, 10, 11);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null');
  });

  test('removeAt where index is out of bounds', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2, 3);
    expect(() => {
      linkedList.removeAt(3)
    }).toThrow(RangeError);
  });

  test('removeAt where list has one element', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append(1);
    linkedList.removeAt(0);
    expect(linkedList.headNode).toBe(undefined);
  });

  test('removeAt last index', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2, 3);
    linkedList.removeAt(2);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 2 ) -> null');
  });

  test('removeAt midpoint', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.insertAt(0, 1, 2, 3);
    linkedList.removeAt(1);
    expect(linkedList.toString()).toBe('( 1 ) -> ( 3 ) -> null');
  });

});

describe.skip('Adding arrays as linked list nodes', () => {

  test('An array can be appended', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append([0, 1, 1, 2, 3, 5]);
    expect(linkedList.toString()).toBe('( 0,1,1,2,3,5 ) -> null');
  });

  test('An array can be retrieved and its elements extracted', () => {
    const linkedList = new LinkedList('exercises');
    linkedList.append([0, 1, 1, 2, 3, 5]);
    expect(linkedList.at(0).value[3]).toBe(2);
  });

});
import { Tree } from './balanced-bst.js';

describe.skip('Balanced BST initialisation', () => {

  test('Single element input returns a data-only tree root', () => {
    const tree = new Tree([42]);
    expect(tree.root).toEqual({ 'left': null, 'data': 42, 'right': null });
  });

  test('Empty input returns a null root', () => {
    const tree = new Tree([]);
    expect(tree.root).toBe(null);
  });

  test('3-element numeric array without duplicates returns central element as root node with correct left and right', () => {
    const tree = new Tree([42, 3, 198]);
    expect(tree.root.data).toBe(42);
    expect(tree.root.left.data).toBe(3);
    expect(tree.root.right.data).toBe(198);
  });

  test('3-element string array without duplicates returns central element as root node with correct left and right', () => {
    const tree = new Tree(['42', '3', '198']);
    expect(tree.root.data).toBe('3');
    expect(tree.root.left.data).toBe('198');
    expect(tree.root.right.data).toBe('42');
  });

  test('2-element numeric array without duplicates returns central element as root node with correct left and right', () => {
    const tree = new Tree([42, 3]);
    expect(tree.root.data).toBe(3);
    expect(tree.root.left).toBe(null);
    expect(tree.root.right.data).toBe(42);
  });

  test('4-element numeric array with duplicates returns central element as root node with correct left and right', () => {
    const tree = new Tree([42, 3, 198, 3]);
    expect(tree.root.data).toBe(42);
    expect(tree.root.left.data).toBe(3);
    expect(tree.root.right.data).toBe(198);
  });

  test('Multi-element numeric array with duplicates returns correct inclusions and size', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    expect(tree.includes(67)).toBe(true);
    expect(tree.includes(267)).toBe(false);
    expect(tree.size()).toBe(11);
  });

});

describe.skip('BST modification', () => {

  test('Insert element in tree if not yet present - empty starting tree case', () => {
    const tree = new Tree([]);
    tree.insert(37);
    expect(tree.root.data).toBe(37);
    expect(tree.root.left).toBe(null);
    expect(tree.root.right).toBe(null);
  });

  test('Insert into populated tree can be located', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.insert(323);
    expect(tree.includes(323)).toBe(true);
    expect(tree.size()).toBe(12);
  });

  test('Insert existing element into populated tree does nothing', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.insert(23);
    expect(tree.size()).toBe(11);
  });

  test('Insert string into populated numeric tree throws error', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    expect(() => {
      tree.insert('twenty')
    }).toThrow(TypeError);
  });

  test('Deleting existing leaf element from populated tree removes it ok', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.deleteItem(23);
    expect(tree.size()).toBe(10);
  });

  test('Deleting existing element with one child removes it ok', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.deleteItem(1);
    expect(tree.size()).toBe(10);
  });

  test('Deleting existing element with left and right children removes it ok', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.deleteItem(67);
    expect(tree.size()).toBe(10);
  });

  test('Deleting root node with left and right children removes it ok', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    tree.deleteItem(8);
    expect(tree.size()).toBe(10);
  });

  test('Deleting simple case of one child', () => {
    const tree = new Tree([5, 7]);
    tree.deleteItem(5);
    expect(tree.size()).toBe(1);
  });

});

describe.skip('BST Level Order traversal', () => {

  test('Level order traversal for three levels returns items in the right order', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 4, 3, 7]);
    expect(tree.levelOrderForEach(el => el * 2)).toEqual([4 * 2, 1 * 2, 8 * 2, 3 * 2, 7 * 2, 23 * 2]);
  });

  test('Level order traversal for one level returns single data element', () => {
    const tree = new Tree([3]);
    expect(tree.levelOrderForEach(el => el * 2)).toEqual([6]);
  });

  test('Level order traversal for empty tree returns an empty array', () => {
    const tree = new Tree([]);
    expect(tree.levelOrderForEach(el => el * 2)).toEqual([]);
  });

  test('Level order traversal without a callback argument throws an error', () => {
    const tree = new Tree([5, 8, 1, 13]);
    expect(() => {
      tree.levelOrderForEach()
    }).toThrow(TypeError);
  });

});

describe.skip('BST In Order traversal', () => {

  test('In order traversal for three levels returns items in the right order', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 4, 3, 7]);
    expect(tree.inOrderForEach(el => el * 2)).toEqual([1 * 2, 3 * 2, 4 * 2, 7 * 2, 8 * 2, 23 * 2]);
  });

  test('In order traversal for one level returns single data element', () => {
    const tree = new Tree([3]);
    expect(tree.inOrderForEach(el => el * 2)).toEqual([6]);
  });

  test('In order traversal for empty tree returns an empty array', () => {
    const tree = new Tree([]);
    expect(tree.inOrderForEach(el => el * 2)).toEqual([]);
  });

  test('In order traversal without a callback argument throws an error', () => {
    const tree = new Tree([5, 8, 1, 13, 9, 11, 1, 1]);
    expect(() => {
      tree.inOrderForEach()
    }).toThrow(TypeError);
  });

});

describe.skip('BST Pre Order traversal', () => {

  test('Pre order traversal for three levels returns items in the right order', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 4, 3, 7]);
    expect(tree.preOrderForEach(el => el * 2)).toEqual([4 * 2, 1 * 2, 3 * 2, 8 * 2, 7 * 2, 23 * 2]);
  });

  test('Pre order traversal for one level returns single data element', () => {
    const tree = new Tree([3]);
    expect(tree.preOrderForEach(el => el * 2)).toEqual([6]);
  });

  test('Pre order traversal for empty tree returns an empty array', () => {
    const tree = new Tree([]);
    expect(tree.preOrderForEach(el => el * 2)).toEqual([]);
  });

  test('Pre order traversal without a callback argument throws an error', () => {
    const tree = new Tree([5, 8, 1, 13, 9, 11, 1, 1]);
    expect(() => {
      tree.preOrderForEach()
    }).toThrow(TypeError);
  });

});

describe.skip('BST Post Order traversal', () => {

  test('Post order traversal for three levels returns items in the right order', () => {
    const tree = new Tree([5, 8, 1, 13, 9, 11, 1, 1]);
    expect(tree.postOrderForEach(el => el * 2)).toEqual([5 * 2, 1 * 2, 9 * 2, 13 * 2, 11 * 2, 8 * 2]);
  });

  test('Post order traversal for one level returns single data element', () => {
    const tree = new Tree([3]);
    expect(tree.postOrderForEach(el => el * 2)).toEqual([6]);
  });

  test('Post order traversal for empty tree returns an empty array', () => {
    const tree = new Tree([]);
    expect(tree.postOrderForEach(el => el * 2)).toEqual([]);
  });

  test('Pre order traversal without a callback argument throws an error', () => {
    const tree = new Tree([5, 8, 1, 13, 9, 11, 1, 1]);
    expect(() => {
      tree.postOrderForEach()
    }).toThrow(TypeError);
  });

});

describe.skip('BST height and depth', () => {

  test('Height of root of 5-level tree is 4', () => {
    const tree = new Tree([34, 51, 44, 61, 9, 3, 10, 26, 60, 19, 16, 71, 80, 57, 10, 91, 17, 18, 3, 71, 100, 18, 73]);
    expect(tree.height(tree.root.data)).toBe(4);
  });

  test('Height of root of 1-level tree is 0', () => {
    const tree = new Tree([8]);
    expect(tree.height(8)).toBe(0);
  });

  test('Height of tree for missing value is undefined', () => {
    const tree = new Tree([8]);
    expect(tree.height(1)).toBe(undefined);
  });

  test('Height of intermediate node is correct', () => {
    const tree = new Tree([20, 60, 71, 95, 21, 6, 39, 16, 34, 98, 98, 71, 22, 63, 38, 55, 71, 42, 83, 75, 29, 20, 36, 83, 82, 1, 100, 37, 31, 25, 39, 69]);
    expect(tree.height(25)).toBe(1);
    expect(tree.height(31)).toBe(2);
    expect(tree.height(100)).toBe(0);  // leaf
  });

  test('Depth of element of 5-level tree is correct', () => {
    const tree = new Tree([34, 51, 44, 61, 9, 3, 10, 26, 60, 19, 16, 71, 80, 57, 10, 91, 17, 18, 3, 71, 100, 18, 73]);
    expect(tree.depth(26)).toBe(3);
  });

  test('Depth of root of 1-level tree is 0', () => {
    const tree = new Tree([8]);
    expect(tree.depth(8)).toBe(0);
  });

  test('Depth of tree for missing value is undefined', () => {
    const tree = new Tree([8]);
    expect(tree.depth(1)).toBe(undefined);
  });

  test('Depth of intermediate node is correct', () => {
    const tree = new Tree([20, 60, 71, 95, 21, 6, 39, 16, 34, 98, 98, 71, 22, 63, 38, 55, 71, 42, 83, 75, 29, 20, 36, 83, 82, 1, 100, 37, 31, 25, 39, 69]);
    expect(tree.depth(25)).toBe(3);
    expect(tree.depth(31)).toBe(2);
    expect(tree.depth(100)).toBe(4);
  });

});

describe.skip('Balancing for binary search tree', () => {

  test('Empty tree is considered balanced', () => {
    const tree = new Tree([]);
    expect(tree.isBalanced()).toBe(true);
  });

  test('1-level tree is balanced', () => {
    const tree = new Tree([8]);
    expect(tree.isBalanced()).toBe(true);
  });

  test('2-level tree is balanced', () => {
    const tree = new Tree([22, 8]);
    expect(tree.isBalanced()).toBe(true);
  });

  test('Newly created tree is balanced', () => {
    const tree = new Tree([20, 60, 71, 95, 21, 6, 39, 16, 34, 98, 98, 71, 22, 63, 38, 55, 71, 42, 83, 75, 29, 20, 36, 83, 82, 1, 100, 37, 31, 25, 39, 69]);
    expect(tree.isBalanced()).toBe(true);
  });

  test('Tree following multiple large inserts is unbalanced', () => {
    const tree = new Tree([22, 63, 38, 55, 25, 39, 69]);
    expect(tree.isBalanced()).toBe(true);
    tree.insert(111);
    tree.insert(222);
    tree.insert(333);
    expect(tree.isBalanced()).toBe(false);
  });

  test('Rebalancing an unbalanced tree works ok', () => {
    const tree = new Tree([22, 63, 38, 55, 25, 39, 69]);
    tree.insert(111);
    tree.insert(222);
    tree.insert(333);
    expect(tree.isBalanced()).toBe(false);
    tree.rebalance();
    expect(tree.isBalanced()).toBe(true);
  });

});

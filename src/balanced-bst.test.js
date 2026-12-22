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

describe('BST traversal', () => {

  test('Level order traversal for three levels returns items in the right order', () => {
    const tree = new Tree([1, 7, 4, 23, 8, 4, 3, 7]);
      expect(tree.levelOrderForEach(el => el * 2)).toEqual([4 * 2, 1 * 2, 8 * 2, 3 * 2, 7 * 2, 23 * 2]);
  });

  test.only('Level order traversal for one level returns single data element', () => {
    const tree = new Tree([3]);
      expect(tree.levelOrderForEach(el => el * 2)).toEqual([6]);
  });

  test('Level order traversal for empty tree returns an empty array', () => {
    const tree = new Tree([]);
      expect(tree.levelOrderForEach(el => el * 2)).toEqual([]);
  });
  
});
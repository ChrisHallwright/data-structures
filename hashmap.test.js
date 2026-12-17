import { HashMap } from './hashmap.js';
import { LinkedList } from './linked-list.js';

describe.skip('Hashmap initialisation and hashing', () => {
  test('New hashmap created with capacity and load factor', () => {
    const hashMapTest = new HashMap();
    expect(hashMapTest.capacity).toBe(16);
    expect(hashMapTest.loadFactor).toBe(0.75);
  });

  test('New hashmap has 16 empty list buckets', () => {
    const hashMapTest = new HashMap();
    const buckets = hashMapTest.buckets;
    expect(buckets.length).toBe(16);
    for (let i = 0; i < 16; i++) {
      expect(buckets[i]).toEqual(new LinkedList(i));
    }
  });

});

describe.skip('Basic hashmap entry functions', () => {
  test('Setting then getting a valid entry finds it', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.get('apple')).toBe('red');
  });

  test('Getting an invalid entry returns undefined', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.get('pear')).toBe(undefined);
  });

  test('Has returns true for a valid entry', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.has('apple')).toBe(true);
  });

  test('Has returns false for an invalid entry', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.has('pear')).toBe(false);
  });

  test('Remove returns true for a valid entry and sets it to undefined', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.remove('apple')).toBe(true);;
    expect(hashMapTest.get('apple')).toBe(undefined);
  });

  test('Remove returns false for an invalid entry', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.remove('pear')).toBe(false);
  });

  test('Length correctly counts empty hashmaps as 0', () => {
    const hashMapTest = new HashMap();
    expect(hashMapTest.length()).toBe(0);
  });

  test('Length correctly counts a populated hashmap', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('carrot', 'orange');
    hashMapTest.set('dog', 'brown');
    hashMapTest.set('elephant', 'gray');
    hashMapTest.set('frog', 'green');
    hashMapTest.set('grape', 'purple');
    hashMapTest.set('hat', 'black');
    hashMapTest.set('ice cream', 'white');
    hashMapTest.set('jacket', 'blue');
    hashMapTest.set('kite', 'pink');
    hashMapTest.set('lion', 'golden');

    expect(hashMapTest.length()).toBe(12);
  });

  test('Setting for an existing key overwrites its value', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('apple', 'golden');
    expect(hashMapTest.length()).toBe(1);
    expect(hashMapTest.get('apple')).toBe('golden');
  });

});

describe.skip('Hashmap spanning methods', () => {
  test('Clear all entries', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('carrot', 'orange');
    hashMapTest.set('dog', 'brown');
    hashMapTest.set('elephant', 'gray');
    hashMapTest.set('frog', 'green');
    expect(hashMapTest.length()).toBe(6);

    hashMapTest.clear();
    expect(hashMapTest.length()).toBe(0);
  });

  test('Get all keys', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('elephant', 'gray');
    hashMapTest.set('owl', 'speckled');

    expect(hashMapTest.keys().sort()).toEqual(['apple', 'banana', 'elephant', 'owl']);
  });

  test('Get all values', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('elephant', 'gray');
    hashMapTest.set('owl', 'speckled');

    expect(hashMapTest.values().sort()).toEqual(['gray', 'red', 'speckled', 'yellow']);
  });

  test('Get all entries', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('elephant', 'gray');
    hashMapTest.set('owl', 'speckled');

    expect(hashMapTest.entries().sort()).toEqual([['apple', 'red'], ['banana', 'yellow'], ['elephant', 'gray'], ['owl', 'speckled']]);
  });

});

describe.skip('Capacity growing', () => {
  test('Exceeding load factor doubles capacity', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    hashMapTest.set('banana', 'yellow');
    hashMapTest.set('carrot', 'orange');
    hashMapTest.set('dog', 'brown');
    hashMapTest.set('elephant', 'grey');
    hashMapTest.set('frog', 'green');
    hashMapTest.set('grape', 'purple');
    hashMapTest.set('hat', 'black');
    hashMapTest.set('ice cream', 'white');
    hashMapTest.set('jacket', 'blue');
    hashMapTest.set('kite', 'pink');
    hashMapTest.set('lion', 'golden');

    expect(hashMapTest.capacity).toBe(16);

    // Overwrite
    hashMapTest.set('hat', 'straw');
    expect(hashMapTest.capacity).toBe(16);

    hashMapTest.set('moon', 'silver');
    expect(hashMapTest.capacity).toBe(32);
    expect(hashMapTest.entries().sort()).toEqual([['apple', 'red'], ['banana', 'yellow'], 
      ['carrot', 'orange'], ['dog', 'brown'], ['elephant', 'grey'], ['frog', 'green'],
      ['grape', 'purple'], ['hat', 'straw'], ['ice cream', 'white'], ['jacket', 'blue'],
      ['kite', 'pink'], ['lion', 'golden'], ['moon', 'silver']
    ]);

  });

});

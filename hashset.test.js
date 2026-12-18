import { HashSet } from './hashset.js';
import { LinkedList } from './linked-list.js';

describe.skip('Hashset initialisation and hashing', () => {
  test('New hashset created with capacity and load factor', () => {
    const hashSetTest = new HashSet();
    expect(hashSetTest.capacity).toBe(16);
    expect(hashSetTest.loadFactor).toBe(0.75);
  });

  test('New hashset has 16 empty list buckets', () => {
    const hashSetTest = new HashSet();
    const buckets = hashSetTest.buckets;
    expect(buckets.length).toBe(16);
    for (let i = 0; i < 16; i++) {
      expect(buckets[i]).toEqual(new LinkedList(i));
    }
  });

});

describe.skip('Basic hashset entry functions', () => {
  test('Adding then finding a valid entry', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    expect(hashSetTest.has('apple')).toBe(true);
  });

  test('Finding an invalid entry returns false', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    expect(hashSetTest.has('pear')).toBe(false);
  });

  test('Delete returns true for a valid entry and sets it to undefined', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    expect(hashSetTest.delete('apple')).toBe(true);;
    expect(hashSetTest.has('apple')).toBe(false);
  });

  test('Delete returns false for an invalid entry', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    expect(hashSetTest.delete('pear')).toBe(false);
  });

  test('Length correctly counts empty hashsets as 0', () => {
    const hashSetTest = new HashSet();
    expect(hashSetTest.length()).toBe(0);
  });

  test('Length correctly counts a populated hashset', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    hashSetTest.add('banana');
    hashSetTest.add('carrot');
    hashSetTest.add('dog');
    hashSetTest.add('elephant');
    hashSetTest.add('frog');
    hashSetTest.add('grape');
    hashSetTest.add('hat');
    hashSetTest.add('ice cream');
    hashSetTest.add('jacket');
    hashSetTest.add('kite');
    hashSetTest.add('lion');

    expect(hashSetTest.length()).toBe(12);
  });

  test('Adding for an existing key has no effect', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    hashSetTest.add('apple');
    expect(hashSetTest.length()).toBe(1);
  });

});

describe.skip('hashset spanning methods', () => {
  test('Clear all entries', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    hashSetTest.add('banana');
    hashSetTest.add('carrot');
    hashSetTest.add('dog');
    hashSetTest.add('elephant');
    hashSetTest.add('frog');
    expect(hashSetTest.length()).toBe(6);

    hashSetTest.clear();
    expect(hashSetTest.length()).toBe(0);
  });

  test('Get all entries', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    hashSetTest.add('banana');
    hashSetTest.add('elephant');
    hashSetTest.add('owl');

    expect(hashSetTest.entries().sort()).toEqual(['apple', 'banana', 'elephant', 'owl']);
  });

});

describe.skip('Capacity growing', () => {
  test('Exceeding load factor doubles capacity', () => {
    const hashSetTest = new HashSet();
    hashSetTest.add('apple');
    hashSetTest.add('banana');
    hashSetTest.add('carrot');
    hashSetTest.add('dog');
    hashSetTest.add('elephant');
    hashSetTest.add('frog');
    hashSetTest.add('grape');
    hashSetTest.add('hat');
    hashSetTest.add('ice cream');
    hashSetTest.add('jacket');
    hashSetTest.add('kite');
    hashSetTest.add('lion');

    expect(hashSetTest.capacity).toBe(16);

    hashSetTest.add('moon');
    expect(hashSetTest.capacity).toBe(32);
    expect(hashSetTest.entries().sort()).toEqual(['apple', 'banana', 
      'carrot', 'dog', 'elephant', 'frog',
      'grape', 'hat', 'ice cream', 'jacket',
      'kite', 'lion', 'moon'
    ]);

  });

});

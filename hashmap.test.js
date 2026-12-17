import { HashMap } from './hashmap.js';
import { LinkedList } from './linked-list.js';

describe.skip('Hashmap initialisation and hashing', () => {
  test('New hashmap created with capacity and load factor', () => {
    const hashMapTest = new HashMap();
    expect(hashMapTest.capacity).toBe(16);
    expect(hashMapTest.loadFactor).toBe(0.75);
  });

  test('Hashing returns a capacity modulo number', () => {
    const hashMapTest = new HashMap();
    const hash = hashMapTest.hash('The quick brown fox');
    expect(hash).toBeLessThan(hashMapTest.capacity);
    expect(hash).toBeGreaterThanOrEqual(0);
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
  test('Setting an entry puts it in the correct bucket', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    const hash = hashMapTest.hash('apple');
    console.log(hashMapTest.buckets[hash]);
    expect(hashMapTest.buckets[hash].contains({ 'apple': 'red' })).toBe(true);
  });

  test('Getting a valid entry finds it', () => {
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
    expect(hashMapTest.remove('apple')).toBe(true);
    const hash = hashMapTest.hash('apple');
    expect(hashMapTest.buckets[hash]).toBe(undefined);

  });

  test('Remove returns false for an invalid entry', () => {
    const hashMapTest = new HashMap();
    hashMapTest.set('apple', 'red');
    expect(hashMapTest.remove('pear')).toBe(false);
  });

});

describe.skip('Handle collisions using linked lists in each bucket', () => {
  test('A new hash map is populated with empty linked lists', () => {
    const hashMapTest = new HashMap();
    for (let i = 0; i < 16; i++) {
      expect(hashMapTest.buckets[i] instanceof LinkedList).toBe(true);
    }
  });

});

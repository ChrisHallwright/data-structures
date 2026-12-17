import { HashMap } from './hashmap.js';
import { LinkedList } from './linked-list.js';

describe('Hashmap initialisation and hashing', () => {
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

describe('Basic hashmap entry functions', () => {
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
    hashMapTest.set('apple', 'red')
    hashMapTest.set('banana', 'yellow')
    hashMapTest.set('carrot', 'orange')
    hashMapTest.set('dog', 'brown')
    hashMapTest.set('elephant', 'gray')
    hashMapTest.set('frog', 'green')
    hashMapTest.set('grape', 'purple')
    hashMapTest.set('hat', 'black')
    hashMapTest.set('ice cream', 'white')
    hashMapTest.set('jacket', 'blue')
    hashMapTest.set('kite', 'pink')
    hashMapTest.set('lion', 'golden')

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


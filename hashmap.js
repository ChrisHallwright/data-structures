import { LinkedList } from './linked-list.js';

export class HashMap {
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;

    this.buckets = Array(capacity);
    for (let i = 0; i < capacity; i++) {
      this.buckets[i] = new LinkedList(i);
    }
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode = hashCode % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const ndx = this.hash(key);
    this.buckets[ndx].append({ [key]: value });
  }

  get(key) {
    const ndx = this.hash(key);
    const bucket = this.buckets[ndx];
    return bucket.contains(key) ? bucket[key] : undefined;
  }

  has(key) {
    const ndx = this.hash(key);
    const bucket = this.buckets[ndx];
    return bucket ? true : false;
  }

  remove(key) {
    if (this.has(key)) {
      const ndx = this.hash(key);
      this.buckets[ndx] = undefined;
      return true;
    } else {
      return false;
    }
  }

}
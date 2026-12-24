import { LinkedList } from './linked-list.js';

export class HashSet {
  constructor(capacity = 16, loadFactor = 0.75) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;

    this.buckets = Array(capacity);
    for (let i = 0; i < capacity; i++) {
      this.buckets[i] = new LinkedList(i);
    }
  }

  #hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode = hashCode % this.capacity;
    }
    return hashCode;
  }

  #bucketFor(key) {
    const bucketNo = this.#hash(key);
    return this.buckets[bucketNo];
  }

  #expandCapacity() {
    const entries = this.entries();
    this.clear();
    this.capacity *= 2;
    this.buckets = Array(this.capacity);
    for (let i = 0; i < this.capacity; i++) {
      this.buckets[i] = new LinkedList(i);
    }
    entries.forEach(entry => {
      this.#bucketFor(entry).append(entry);
    });
  }

  add(key) {
    const bucket = this.#bucketFor(key);
    let found = false, entry;
    for (let i = 0; i < bucket.size(); i++) {
      entry = bucket.at(i).value;
      if (String(entry) === String(key)) {
        found = true;
        break;
      }
    }
    if (!found) {
      // Expand capacity if append will exceed load factor
      if (this.length() + 1 > this.capacity * this.loadFactor) {
        this.#expandCapacity();
      }
      this.#bucketFor(key).append(key);
    }
  }

  has(key) {
    const bucket = this.#bucketFor(key);
    let found = false, entry;
    for (let i = 0; i < bucket.size(); i++) {
      entry = bucket.at(i).value;
      if (String(entry) === String(key)) {
        found = true;
        break;
      }
    }
    return found;
  }

  delete(key) {
    const bucket = this.#bucketFor(key);
    let found = false, entry;
    for (let i = 0; i < bucket.size(); i++) {
      entry = bucket.at(i).value;
      if (String(entry) === String(key)) {
        bucket.removeAt(i);
        found = true;
        break;
      }
    }
    return found;
  }

  length() {
    return this.buckets.reduce((accum, bucket) => {
      return accum + bucket.size();
    }, 0);
  }

  clear() {
    for (let i = 0; i < this.capacity; i++) {
      const bucket = this.buckets[i];
      for (let j = 0; j < bucket.size(); j++) {
        bucket.removeAt(j);
      }
    }
  }

  entries() {
    let rslt = [];
    for (let i = 0; i < this.capacity; i++) {
      const bucket = this.buckets[i];
      for (let j = 0; j < bucket.size(); j++) {
        rslt.push(bucket.at(j).value);
      }
    }
    return rslt;
  }
}
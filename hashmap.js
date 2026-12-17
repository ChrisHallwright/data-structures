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

  set(key, value) {
    const bucket = this.#bucketFor(key);
    let found = false, keyVal;
    for (let i = 0; i < bucket.size(); i++) {
      keyVal = bucket.at(i).value;
      if (String(keyVal[0]) === String(key)) {
        found = true;
        bucket.at(i).value[1] = value;
        break;
      }
    }
    if (!found) {
      this.#bucketFor(key).append([key, value]);
    }
  }

  get(key) {
    const bucket = this.#bucketFor(key);
    let found = false, keyVal;
    for (let i = 0; i < bucket.size(); i++) {
      keyVal = bucket.at(i).value;
      if (String(keyVal[0]) === String(key)) {
        found = true;
        break;
      }
    }
    return found ? keyVal[1] : undefined;
  }

  has(key) {
    const bucket = this.#bucketFor(key);
    let found = false, keyVal;
    for (let i = 0; i < bucket.size(); i++) {
      keyVal = bucket.at(i).value;
      if (String(keyVal[0]) === String(key)) {
        found = true;
        break;
      }
    }
    return found;
  }

  remove(key) {
    const bucket = this.#bucketFor(key);
    let found = false, keyVal;
    for (let i = 0; i < bucket.size(); i++) {
      keyVal = bucket.at(i).value;
      if (String(keyVal[0]) === String(key)) {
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
}
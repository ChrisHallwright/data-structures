import { Tree, prettyPrint } from './balanced-bst.js';
import { KnightMoves } from './knightmoves.js';

const randomBtn = document.querySelector('#randomBtn');
randomBtn.addEventListener('click', e => {
  let els = [];
  const nEls = document.querySelector('#numElements').value;
  for (let i = 0; i < nEls; i++) {
    const el = Math.round(Math.random() * 100);
    els.push(el);
  }
  const elInp = document.querySelector('#elements');
  elInp.value = els.join(', ');
});

const prettyPrintBtn = document.querySelector('#prettyPrintBtn');
prettyPrintBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  console.log(array);
  prettyPrint(tree.root);
  let height = tree.height(tree.root.data);
  console.log('height:', height);
});

/*   const del = parseInt(document.querySelector('#del').value);
  console.log('');
  const x = tree.deleteItem(del);
  console.log(x);
  prettyPrint(tree.root);
 */


const levelOrderTraverseBtn = document.querySelector('#levelOrderTraverseBtn');
levelOrderTraverseBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/).filter(el => !!el);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  const levelOrderArr = tree.levelOrderForEach(el => el);
  console.log(levelOrderArr);
});

const inOrderTraverseBtn = document.querySelector('#inOrderTraverseBtn');
inOrderTraverseBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/).filter(el => !!el);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  const inOrderArr = tree.inOrderForEach(el => el);
  console.log(inOrderArr);
});

const preOrderTraverseBtn = document.querySelector('#preOrderTraverseBtn');
preOrderTraverseBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/).filter(el => !!el);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  const preOrderArr = tree.preOrderForEach(el => el);
  console.log(preOrderArr);
});

const postOrderTraverseBtn = document.querySelector('#postOrderTraverseBtn');
postOrderTraverseBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/).filter(el => !!el);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  const postOrderArr = tree.postOrderForEach(el => el);
  console.log(postOrderArr);
});

const runKMBtn = document.querySelector('#runKM');
runKMBtn.addEventListener('click', (e) => {
  const board = new KnightMoves();
  const fromVertex = [parseInt(document.querySelector('#kMFromX').value),
  parseInt(document.querySelector('#kMFromY').value)];
  const toVertex = [parseInt(document.querySelector('#kMToX').value),
  parseInt(document.querySelector('#kMToY').value)];
  const result = board.knightMoves(fromVertex, toVertex);
  const steps = document.querySelector('#steps');
  steps.value = String(result.map(s => ` [${s}]`)).trim();
});
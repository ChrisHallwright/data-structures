import { Tree, prettyPrint } from './balanced-bst.js';

const prettyPrintBtn = document.querySelector('#prettyPrintBtn');
prettyPrintBtn.addEventListener('click', (e) => {
  const input = document.querySelector('#elements');
  let array = input.value.split(/[ ,]+/);
  array = array.map(e => parseInt(e));
  const tree = new Tree(array);
  console.log('');
  console.log(array);
  prettyPrint(tree.root);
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

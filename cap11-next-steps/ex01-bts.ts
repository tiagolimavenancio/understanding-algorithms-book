// Binary Search Tree - BST

type TreeNode = {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
};

function insertNode(root: TreeNode, value: number): TreeNode {
  if (root === null) {
    return {
      value,
      left: null,
      right: null,
    };
  }

  if (value < root.value) {
    root.left = insertNode(root.left, value);
  } else if (value > root.value) {
    root.right = insertNode(root.right, value);
  }

  return root;
}

function searchNode(root: TreeNode | null, value: number): TreeNode | null {
  if (root === null) {
    return null;
  }

  if (root.value === value) {
    return root;
  }

  if (value < root.value) {
    return searchNode(root.left, value);
  } else if (value > root.value) {
    return searchNode(root.right, value);
  }

  return null;
}

let root: TreeNode | null = null;

root = insertNode(root, 10);
root = insertNode(root, 8);
root = insertNode(root, 12);
root = insertNode(root, 5);
root = insertNode(root, 9);

console.log(root);

const result = searchNode(root, 9);
console.log(result);

function containsNode(root: TreeNode | null, value: number): boolean {
  return searchNode(root, value) !== null;
}

function inOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const left = inOrderTraversal(root.left);
  const current = root.value;
  const right = inOrderTraversal(root.right);

  return [...left, current, ...right];
}

function preOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const current = root.value;
  const left = preOrderTraversal(root.left);
  const right = preOrderTraversal(root.right);

  return [current, ...left, ...right];
}

function postOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const left = postOrderTraversal(root.left);
  const right = postOrderTraversal(root.right);
  const current = root.value;

  return [...left, ...right, current];
}

function findMinNode(root: TreeNode): TreeNode {
  if (root.left !== null) {
    return findMinNode(root.left);
  }

  return root;
}

function findMaxNode(root: TreeNode): TreeNode {
  if (root.right !== null) {
    return findMaxNode(root.right);
  }

  return root;
}

function deleteNode(root: TreeNode | null, value: number): TreeNode | null {
  if (root === null) {
    return null;
  }

  // Caso 1: Busca pelo nó que será removido
  if (value < root.value) {
    root.left = deleteNode(root.left, value);
  } else if (value > root.value) {
    root.right = deleteNode(root.right, value);
  } else {
    // Caso 2 e 3: Remoção de zero ou um filho
    if (root.left === null) {
      return root.right;
    }

    if (root.right === null) {
      return root.left;
    }

    // Caso 4: Remoção de dois filhos
    const successor = findMinNode(root.right);
    root.value = successor.value;
    root.right = deleteNode(root.right, successor.value);
  }

  return root;
}

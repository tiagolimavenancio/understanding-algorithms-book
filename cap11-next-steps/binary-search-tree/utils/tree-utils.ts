import { TreeNode } from "../src/tree-node";

export function insertNode(current: TreeNode | null, value: number): TreeNode {
  if (current === null) {
    return {
      value,
      left: null,
      right: null,
    };
  }

  if (value < current.value) {
    current.left = insertNode(current.left, value);
  } else if (value > current.value) {
    current.right = insertNode(current.right, value);
  }

  return current;
}

export function inOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const left = inOrderTraversal(root.left);
  const current = root.value;
  const right = inOrderTraversal(root.right);

  return [...left, current, ...right];
}

export function preOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const current = root.value;
  const left = preOrderTraversal(root.left);
  const right = preOrderTraversal(root.right);

  return [current, ...left, ...right];
}

export function postOrderTraversal(root: TreeNode | null): number[] {
  if (root === null) {
    return [];
  }

  const left = postOrderTraversal(root.left);
  const right = postOrderTraversal(root.right);
  const current = root.value;

  return [...left, ...right, current];
}

export function searchNode(current: TreeNode | null, value: number): TreeNode | null {
  if (current === null) return null;
  if (current.value === value) return current;

  if (value < current.value) {
    return searchNode(current.left, value);
  }

  return searchNode(current.right, value);
}

export function containsNode(current: TreeNode | null, value: number): boolean {
  return searchNode(current, value) !== null;
}

export function findMinNode(current: TreeNode): TreeNode {
  if (current.left !== null) {
    return findMinNode(current.left);
  }

  return current;
}

export function findMaxNode(current: TreeNode): TreeNode {
  if (current.right !== null) {
    return findMaxNode(current.right);
  }

  return current;
}

export function deleteNode(current: TreeNode | null, value: number): TreeNode | null {
  if (current === null) {
    return null;
  }

  // Caso 1: Busca pelo nó que será removido
  if (value < current.value) {
    current.left = deleteNode(current.left, value);
  } else if (value > current.value) {
    current.right = deleteNode(current.right, value);
  } else {
    // Caso 2 e 3: Remoção de zero ou um filho
    if (current.left === null) {
      return current.right;
    }

    if (current.right === null) {
      return current.left;
    }

    // Caso 4: Remoção de dois filhos
    const successor = findMinNode(current.right);
    current.value = successor.value;
    current.right = deleteNode(current.right, successor.value);
  }

  return current;
}

export function heightNode(current: TreeNode | null): number {
  if (current === null) {
    return 0;
  }

  const leftHeight = heightNode(current.left);
  const rightHeight = heightNode(current.right);

  return Math.max(leftHeight, rightHeight) + 1;
}

export function isBalancedNode(current: TreeNode | null): boolean {
  if (current === null) {
    return true;
  }

  const leftHeight = heightNode(current.left);
  const rightHeight = heightNode(current.right);

  if (Math.abs(leftHeight - rightHeight) > 1) {
    return false;
  }

  return isBalancedNode(current.left) && isBalancedNode(current.right);
}

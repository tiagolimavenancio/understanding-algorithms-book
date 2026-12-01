import { TreeNode } from "./tree-node";
import {
  insertNode,
  inOrderTraversal,
  preOrderTraversal,
  postOrderTraversal,
  searchNode,
  findMinNode,
  findMaxNode,
  deleteNode,
  heightNode,
  isBalancedNode,
} from "../utils/tree-utils";

export class BinarySearchTree {
  private root: TreeNode | null = null;

  insert(value: number): void {
    this.root = insertNode(this.root, value);
  }

  inOrder(): number[] {
    return inOrderTraversal(this.root);
  }

  preOrder(): number[] {
    return preOrderTraversal(this.root);
  }

  postOrder(): number[] {
    return postOrderTraversal(this.root);
  }

  search(value: number): TreeNode | null {
    return searchNode(this.root, value);
  }

  contains(value: number): boolean {
    return this.search(value) !== null;
  }

  findMin(): number | null {
    if (this.root === null) {
      return null;
    }

    return findMinNode(this.root)?.value;
  }

  findMax(): number | null {
    if (this.root === null) {
      return null;
    }

    return findMaxNode(this.root)?.value;
  }

  remove(value: number): void {
    this.root = deleteNode(this.root, value);
  }

  height(): number {
    return heightNode(this.root);
  }

  isBalanced(): boolean {
    return isBalancedNode(this.root);
  }
}

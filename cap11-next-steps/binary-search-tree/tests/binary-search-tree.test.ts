import { describe, it, expect } from "vitest";
import { BinarySearchTree } from "../src/binary-search-tree";

describe("BinarySearchTree", () => {
  it("should insert values and return them in ascending order", () => {
    const tree = new BinarySearchTree();

    tree.insert(50);
    tree.insert(70);
    tree.insert(30);

    const result = tree.inOrder();
    expect(result).toEqual([30, 50, 70]);
  });

  it("should maintain sorted order regardless of insertion order", () => {
    const tree = new BinarySearchTree();

    tree.insert(50);
    tree.insert(70);
    tree.insert(30);
    tree.insert(20);
    tree.insert(40);

    expect(tree.inOrder()).toEqual([20, 30, 40, 50, 70]);
  });

  it("should ignore duplicate values", () => {
    const tree = new BinarySearchTree();

    tree.insert(50);
    tree.insert(30);
    tree.insert(50);
    tree.insert(70);

    expect(tree.inOrder()).toEqual([30, 50, 70]);
  });

  it("should find an existing value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    const result = tree.search(30);
    expect(result).not.toBeNull();
    expect(result?.value).toBe(30);
  });

  it("should return null for a non-existing value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    const result = tree.search(90);
    expect(result).toBeNull();
  });

  it("should return true for an existing value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    const result = tree.contains(30);
    expect(result).toBe(true);
  });

  it("should return false for a non-existing value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    const result = tree.contains(90);
    expect(result).toBe(false);
  });

  it("should find the minimum value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);

    const result = tree.findMin();
    expect(result).toBe(20);
  });

  it("should find the maximum value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    const result = tree.findMax();
    expect(result).toBe(70);
  });

  it("should return null for findMin or findMax on an empty tree", () => {
    const tree = new BinarySearchTree();
    const minResult = tree.findMin();
    const maxResult = tree.findMax();

    expect(minResult).toBeNull();
    expect(maxResult).toBeNull();
  });

  it("should return null for findMax on an empty tree", () => {
    const tree = new BinarySearchTree();
    const result = tree.findMax();
    expect(result).toBeNull();
  });

  it("should remove a node with no children", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);

    tree.remove(20);
    expect(tree.inOrder()).toEqual([30, 50, 70]);
  });

  it("should remove a node with one child", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);

    tree.remove(30);
    expect(tree.inOrder()).toEqual([20, 50, 70]);
  });

  it("should remove a node with two children", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);
    tree.insert(40);

    tree.remove(30);
    expect(tree.inOrder()).toEqual([20, 40, 50, 70]);
  });

  it("should remove a non-existent value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    tree.remove(90);
    expect(tree.inOrder()).toEqual([30, 50, 70]);
  });

  it("should remove a root value", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);

    tree.remove(50);
    expect(tree.inOrder()).toEqual([30, 70]);
  });

  it("should return the height of the tree", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);

    expect(tree.height()).toBe(3);
  });

  it("should return the height of an empty tree", () => {
    const tree = new BinarySearchTree();
    expect(tree.height()).toBe(0);
  });

  it("should return the height of a tree with one node", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    expect(tree.height()).toBe(1);
  });

  it("should return true for an empty tree", () => {
    const tree = new BinarySearchTree();
    expect(tree.isBalanced()).toBe(true);
  });

  it("should return true for a balanced tree", () => {
    const tree = new BinarySearchTree();
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);
    tree.insert(80);

    expect(tree.isBalanced()).toBe(true);
  });

  it("should return false for an unbalanced tree", () => {
    const tree = new BinarySearchTree();

    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);
    tree.insert(10);

    expect(tree.isBalanced()).toBe(false);
  });
});

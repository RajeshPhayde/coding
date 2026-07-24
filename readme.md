# Practice Problems (JavaScript)

This workbook contains practice problems only (no solutions).

For every problem:

- Explain brute force.
- Explain optimized approach.
- Mention time and space complexity.
- Write the JavaScript function.

---

# Arrays

## 1. Two Sum

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Two Sum**. Handle edge cases and optimize for time complexity.

```javascript
function twoSum(nums, target) {
  let hMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    let val = nums[i];
    let need = target - val;
    if (hMap.has(need)) {
      return [hMap.get(need), i];
    } else {
      hMap.set(val, i);
    }
  }
  return [];
}

const nums = [2, 7, 11, 15],
  target = 9;
```

---

## 2. Best Time to Buy and Sell Stock

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Best Time to Buy and Sell Stock**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Contains Duplicate

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Contains Duplicate**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Product of Array Except Self

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Product of Array Except Self**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Maximum Subarray (Kadane)

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Maximum Subarray (Kadane)**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 6. Move Zeroes

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Move Zeroes**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 7. Merge Sorted Arrays

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Merge Sorted Arrays**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 8. Rotate Array

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Rotate Array**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 9. Find Missing Number

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Find Missing Number**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 10. Majority Element

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Majority Element**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 11. Single Number

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Single Number**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 12. Intersection of Two Arrays

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Intersection of Two Arrays**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 13. Remove Duplicates from Sorted Array

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Remove Duplicates from Sorted Array**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 14. Longest Consecutive Sequence

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Longest Consecutive Sequence**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 15. Top K Frequent Elements

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Top K Frequent Elements**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Strings

## 1. Valid Anagram

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Valid Anagram**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Group Anagrams

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Group Anagrams**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Longest Common Prefix

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Longest Common Prefix**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Valid Palindrome

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Valid Palindrome**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Reverse Words in a String

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Reverse Words in a String**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 6. Longest Substring Without Repeating Characters

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Longest Substring Without Repeating Characters**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 7. String Compression

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **String Compression**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 8. Roman to Integer

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Roman to Integer**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 9. Integer to Roman

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Integer to Roman**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 10. Minimum Window Substring

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Minimum Window Substring**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# HashMap & Set

## 1. First Unique Character

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **First Unique Character**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Isomorphic Strings

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Isomorphic Strings**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Word Pattern

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Word Pattern**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Happy Number

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Happy Number**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Ransom Note

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Ransom Note**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 6. Find All Duplicates

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Find All Duplicates**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 7. Frequency Sort Characters

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Frequency Sort Characters**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Stack & Queue

## 1. Valid Parentheses

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Valid Parentheses**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Min Stack

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Min Stack**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Evaluate Reverse Polish Notation

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Evaluate Reverse Polish Notation**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Daily Temperatures

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Daily Temperatures**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Implement Queue using Stacks

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Implement Queue using Stacks**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 6. Next Greater Element

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Next Greater Element**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Sliding Window

## 1. Maximum Sum Subarray of Size K

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Maximum Sum Subarray of Size K**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Longest Repeating Character Replacement

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Longest Repeating Character Replacement**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Permutation in String

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Permutation in String**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Minimum Size Subarray Sum

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Minimum Size Subarray Sum**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Fruit Into Baskets

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Fruit Into Baskets**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Binary Search

## 1. Binary Search

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Binary Search**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Search Insert Position

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Search Insert Position**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. First Bad Version

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **First Bad Version**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Search in Rotated Sorted Array

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Search in Rotated Sorted Array**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Find Peak Element

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Find Peak Element**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Linked List

## 1. Reverse Linked List

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Reverse Linked List**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Middle of Linked List

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Middle of Linked List**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Linked List Cycle

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Linked List Cycle**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Merge Two Sorted Lists

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Merge Two Sorted Lists**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Matrix

## 1. Set Matrix Zeroes

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Set Matrix Zeroes**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Spiral Matrix

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Spiral Matrix**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Rotate Image

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Rotate Image**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Number of Islands

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Number of Islands**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# Trees

## 1. Maximum Depth of Binary Tree

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Maximum Depth of Binary Tree**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Same Tree

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Same Tree**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Invert Binary Tree

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Invert Binary Tree**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Binary Tree Level Order Traversal

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Binary Tree Level Order Traversal**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Lowest Common Ancestor of BST

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Lowest Common Ancestor of BST**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

# REST API (HackerRank Style)

## 1. Fetch all pages and return filtered titles

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Fetch all pages and return filtered titles**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 2. Sort API response by rating

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Sort API response by rating**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 3. Find records by year

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Find records by year**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 4. Highest scoring movie

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Highest scoring movie**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 5. Employee age filter

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Employee age filter**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 6. Pagination aggregation

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Pagination aggregation**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 7. Country population lookup

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Country population lookup**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 8. Top comments article

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Top comments article**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 9. University API filter

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **University API filter**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

## 10. Currency exchange parser

**Difficulty:** Easy/Medium

**Problem Statement:** Solve the standard interview problem **Currency exchange parser**. Handle edge cases and optimize for time complexity.

```javascript
function solve(...) {

}
```

---

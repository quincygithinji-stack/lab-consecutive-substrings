# Consecutive Substrings Algorithm

## Project Description

This project implements a JavaScript algorithm that generates all possible consecutive substrings of a given string.

A consecutive substring consists of one or more characters appearing next to each other in the original string. The original character order is maintained.

## Example

**Input:**
```javascript
"abc"
```

**Output:**
```javascript
["a", "ab", "abc", "b", "bc", "c"]
```

An empty string returns an empty array.

## Algorithm Used

The solution uses a **Brute Force Nested Loop Algorithm**.

- The outer loop selects the starting index.
- The inner loop selects the ending index.
- The `slice()` method extracts each consecutive substring.
- Each substring is stored in an array.

## Pseudocode

1. Create an empty array.
2. Loop through each starting index.
3. Loop through each ending index.
4. Extract the substring using `slice()`.
5. Add the substring to the array.
6. Return the array.

## Time Complexity

**O(n³)**

There are O(n²) possible substrings. Each substring can take O(n) time to create using `slice()`.

Therefore, the overall time complexity is O(n³).

## Space Complexity

**O(n³)**

The output contains O(n²) substrings, with each substring potentially containing O(n) characters.

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Running Tests

Run the automated tests using:

```bash
npm test
```

## Technologies Used

- JavaScript
- Node.js
- Jest

## Conclusion

The algorithm successfully generates all consecutive substrings in their original order and handles empty strings, single-character strings, and longer strings.
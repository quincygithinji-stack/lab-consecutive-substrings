
function consecutiveSubstrings(str) {
  // Store all generated substrings
  const substrings = [];

  // Outer loop selects the starting position
  for (let start = 0; start < str.length; start++) {
    // Inner loop selects the ending position
    for (let end = start + 1; end <= str.length; end++) {
      // Extract and store each consecutive substring
      substrings.push(str.slice(start, end));
    }
  }

  return substrings;
}

// Time Complexity: O(n^3)
// O(n^2) substrings, each requiring up to O(n) time to create.

// Space Complexity: O(n^3)
// The output stores O(n^2) substrings with up to O(n) characters each.

module.exports = consecutiveSubstrings;

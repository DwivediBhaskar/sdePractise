/*
2. **Longest Substring Without Repeating Characters**
Find the length (and/or substring) of the longest contiguous substring without duplicate characters.
* **Input:** `"abcabcbb"`
* **Output:** `3` *(`"abc"`)*
*/

function longestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let maxLen = 0;
  let bestStart = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];

    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }

    lastSeen.set(ch, right);

    const windowLen = right - left + 1;
    if (windowLen > maxLen) {
      maxLen = windowLen;
      bestStart = left;
    }
  }

  return {
    length: maxLen,
    substring: s.slice(bestStart, bestStart + maxLen),
  };
}

console.log(longestSubstring("abcabcbb")); // { length: 3, substring: "abc" }
console.log(longestSubstring("bbbbb"));    // { length: 1, substring: "b" }
console.log(longestSubstring("pwwkew"));   // { length: 3, substring: "wke" }

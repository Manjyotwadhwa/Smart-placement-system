const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const CodingProblem = require("../models/CodingProblem");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const problems = [
  // ─── ARRAYS ───────────────────────────────────────────────
  {
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    companies: ["Amazon", "Google", "Microsoft", "TCS"],
    problemStatement: `Given an array of integers nums and an integer target, return the indices of the two numbers that add up to the target.

You may assume each input has exactly one solution and you may not use the same element twice.`,
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Only one valid answer exists"],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9, so return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] = 2 + 4 = 6." },
    ],
    expectedApproach: `Use a hash map to store each number and its index as you iterate. For each element, check if (target - current) already exists in the map. If it does, return both indices. This gives O(n) time instead of O(n²) brute force.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    hints: ["Think about what complement you need for each number", "A hash map gives O(1) lookup"],
    similarProblems: ["Three Sum", "Four Sum", "Two Sum II"],
  },
  {
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "Medium",
    topic: "Arrays",
    companies: ["Amazon", "Microsoft", "Infosys", "Wipro"],
    problemStatement: `Given an integer array nums, find the subarray with the largest sum and return its sum.

A subarray is a contiguous part of the array.`,
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "Subarray [4,-1,2,1] has the largest sum = 6." },
      { input: "nums = [1]", output: "1", explanation: "Single element is the only subarray." },
    ],
    expectedApproach: `Kadane's Algorithm: Maintain two variables — currentSum (max subarray ending at current position) and maxSum (global maximum). At each element, decide whether to extend the existing subarray or start fresh: currentSum = max(num, currentSum + num). Update maxSum if currentSum is greater.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["At each position, should you start fresh or extend the previous subarray?", "Track both local and global max"],
    similarProblems: ["Maximum Product Subarray", "Minimum Subarray"],
  },
  {
    title: "Container With Most Water",
    difficulty: "Medium",
    topic: "Arrays",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given n non-negative integers where each represents a vertical line drawn at position i with height height[i], find two lines that together with the x-axis form a container that holds the most water.

Return the maximum amount of water a container can store.`,
    constraints: ["n == height.length", "2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", explanation: "Lines at index 1 (height 8) and index 8 (height 7) give area = min(8,7) x (8-1) = 49." },
      { input: "height = [1,1]", output: "1", explanation: "Only two lines: area = min(1,1) x 1 = 1." },
    ],
    expectedApproach: `Two pointer approach: Start with left=0 and right=n-1. Calculate area = min(height[left], height[right]) * (right - left). Move the pointer pointing to the shorter line inward (since moving the taller one can only decrease area). Track the maximum area seen.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["Moving the shorter line inward gives the best chance of finding larger area", "Start with widest container"],
    similarProblems: ["Trapping Rain Water"],
  },
  {
    title: "Trapping Rain Water",
    difficulty: "Hard",
    topic: "Arrays",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,
    constraints: ["n == height.length", "1 <= n <= 2*10^4", "0 <= height[i] <= 10^5"],
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "The elevation map traps 6 units of rain water." },
      { input: "height = [4,2,0,3,2,5]", output: "9", explanation: "Water trapped between the bars totals 9 units." },
    ],
    expectedApproach: `Two pointer approach: Maintain leftMax and rightMax as you traverse from both ends. At each position, water trapped = min(leftMax, rightMax) - height[i]. Move whichever pointer has the smaller max inward. This avoids the O(n) extra space of the prefix-array approach.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["Water at any position is determined by the minimum of max-left and max-right heights", "Can you do this without extra arrays?"],
    similarProblems: ["Container With Most Water"],
  },
  {
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    topic: "Arrays",
    companies: ["Amazon", "Microsoft", "TCS", "Infosys"],
    problemStatement: `You are given an array prices where prices[i] is the price of a stock on day i.

You want to maximize your profit by choosing a single day to buy and a different later day to sell.

Return the maximum profit achievable. If no profit is possible, return 0.`,
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price=1), sell on day 5 (price=6). Profit = 5." },
      { input: "prices = [7,6,4,3,1]", output: "0", explanation: "Prices always decrease, no profit possible." },
    ],
    expectedApproach: `Single pass: Track minPrice seen so far and maxProfit. For each price, update minPrice if smaller, then check if (price - minPrice) > maxProfit. This is a simplified Kadane's variant.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["Track the minimum price seen so far", "At each day, calculate profit if you sold today"],
    similarProblems: ["Best Time to Buy and Sell Stock II", "Maximum Subarray"],
  },

  // ─── STRINGS ──────────────────────────────────────────────
  {
    title: "Valid Anagram",
    difficulty: "Easy",
    topic: "Strings",
    companies: ["Amazon", "TCS", "Infosys", "Wipro"],
    problemStatement: `Given two strings s and t, return true if t is an anagram of s and false otherwise.

An anagram is a word formed by rearranging the letters of another, using all the original letters exactly once.`,
    constraints: ["1 <= s.length, t.length <= 5*10^4", "s and t consist of lowercase English letters"],
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true", explanation: "Both strings contain the same characters with the same frequencies." },
      { input: 's = "rat", t = "car"', output: "false", explanation: "Different characters." },
    ],
    expectedApproach: `Use a frequency map (array of size 26 or a hash map). Increment count for each character in s, decrement for each in t. If all counts are zero at the end, t is an anagram. This is O(n) time. Alternatively, sort both strings and compare — O(n log n).`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) — fixed 26-character alphabet",
    hints: ["Count character frequencies", "If lengths differ, immediately return false"],
    similarProblems: ["Group Anagrams", "Find All Anagrams in a String"],
  },
  {
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    topic: "Strings",
    companies: ["Amazon", "Google", "Microsoft", "Infosys"],
    problemStatement: `Given a string s, find the length of the longest substring without repeating characters.`,
    constraints: ["0 <= s.length <= 5*10^4", "s consists of English letters, digits, symbols and spaces"],
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc" with length 3.' },
      { input: 's = "bbbbb"', output: "1", explanation: 'The answer is "b" with length 1.' },
      { input: 's = "pwwkew"', output: "3", explanation: 'The answer is "wke" with length 3.' },
    ],
    expectedApproach: `Sliding window with a hash set: Use two pointers left and right. Expand right; if s[right] is already in the set, shrink from the left until the duplicate is removed. Track the maximum window size (right - left + 1).`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(n, 128)) — bounded by character set",
    hints: ["Use a sliding window", "When you find a duplicate, move the left pointer"],
    similarProblems: ["Longest Repeating Character Replacement", "Minimum Window Substring"],
  },
  {
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Strings",
    companies: ["Amazon", "Google", "TCS", "Wipro"],
    problemStatement: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
- Open brackets are closed by the same type of bracket.
- Open brackets are closed in the correct order.
- Every close bracket has a corresponding open bracket.`,
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses characters only"],
    examples: [
      { input: 's = "()"', output: "true", explanation: "Single matching pair." },
      { input: 's = "()[]{}"', output: "true", explanation: "All pairs match in order." },
      { input: 's = "(]"', output: "false", explanation: "Mismatched bracket types." },
    ],
    expectedApproach: `Use a stack. For every opening bracket push it. For every closing bracket check if the top of the stack is the matching opener — if not, return false. At the end, the stack must be empty (no unclosed brackets).`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    hints: ["A stack naturally matches the most recent opening bracket", "Check empty stack before popping"],
    similarProblems: ["Minimum Remove to Make Valid Parentheses", "Generate Parentheses"],
  },
  {
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    topic: "Strings",
    companies: ["Amazon", "Microsoft", "Google"],
    problemStatement: `Given a string s, return the longest palindromic substring in s.

A substring is palindromic if it reads the same forwards and backwards.`,
    constraints: ["1 <= s.length <= 1000", "s consists of only digits and English letters"],
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also valid.' },
      { input: 's = "cbbd"', output: '"bb"', explanation: 'Longest palindrome is "bb".' },
    ],
    expectedApproach: `Expand Around Center: For each character (and each pair of adjacent characters), try to expand outward as long as the characters match. Track the longest palindrome found. This is O(n²) time with O(1) extra space, better than brute force O(n³).`,
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    hints: ["A palindrome expands symmetrically from its center", "Handle both odd-length and even-length palindromes separately"],
    similarProblems: ["Palindromic Substrings", "Longest Palindromic Subsequence"],
  },

  // ─── LINKED LIST ──────────────────────────────────────────
  {
    title: "Reverse a Linked List",
    difficulty: "Easy",
    topic: "Linked List",
    companies: ["Amazon", "Microsoft", "TCS", "Infosys", "Wipro"],
    problemStatement: `Given the head of a singly linked list, reverse the list and return the reversed list.`,
    constraints: ["The number of nodes is in range [0, 5000]", "-5000 <= Node.val <= 5000"],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", explanation: "List reversed in-place." },
      { input: "head = [1,2]", output: "[2,1]", explanation: "Two-node list reversed." },
    ],
    expectedApproach: `Iterative: Use three pointers — prev (null), curr (head), next. In each iteration, save next = curr.next, point curr.next to prev, move prev to curr, move curr to next. When curr is null, prev is the new head. This is O(n) time, O(1) space.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["You need to change next pointers, so save the next node before overwriting", "prev starts as null (new tail's next is null)"],
    similarProblems: ["Reverse Linked List II", "Palindrome Linked List"],
  },
  {
    title: "Detect Cycle in a Linked List",
    difficulty: "Easy",
    topic: "Linked List",
    companies: ["Amazon", "Microsoft", "Google", "TCS"],
    problemStatement: `Given head of a linked list, determine if the linked list has a cycle in it.

There is a cycle if some node in the list can be reached again by continuously following the next pointer.`,
    constraints: ["The number of nodes is in range [0, 10^4]", "-10^5 <= Node.val <= 10^5"],
    examples: [
      { input: "head = [3,2,0,-4], pos = 1", output: "true", explanation: "Tail connects to node at index 1, forming a cycle." },
      { input: "head = [1,2], pos = 0", output: "true", explanation: "Tail connects to node at index 0." },
      { input: "head = [1], pos = -1", output: "false", explanation: "No cycle." },
    ],
    expectedApproach: `Floyd's Cycle Detection (Tortoise and Hare): Use two pointers, slow (moves 1 step) and fast (moves 2 steps). If they ever meet, there's a cycle. If fast reaches null, no cycle. O(n) time, O(1) space — far better than storing visited nodes in a hash set.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["If there's a cycle, a faster pointer will eventually catch up to a slower one", "Floyd's algorithm uses O(1) space"],
    similarProblems: ["Find the Duplicate Number", "Linked List Cycle II"],
  },
  {
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topic: "Linked List",
    companies: ["Amazon", "Microsoft", "Wipro", "Cognizant"],
    problemStatement: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.`,
    constraints: ["The number of nodes in both lists is in range [0, 50]", "-100 <= Node.val <= 100", "Both lists are sorted in non-decreasing order"],
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "Merge by comparing heads and taking the smaller one each time." },
      { input: "list1 = [], list2 = []", output: "[]", explanation: "Both empty, return empty." },
    ],
    expectedApproach: `Use a dummy head node to simplify edge cases. Compare list1 and list2 heads; append the smaller to the result and advance that pointer. When one list is exhausted, append the remainder of the other. Return dummy.next.`,
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(1)",
    hints: ["A dummy head node removes special cases for the result head", "After the loop, one list may still have remaining nodes"],
    similarProblems: ["Merge k Sorted Lists", "Sort List"],
  },
  {
    title: "Find the Middle of a Linked List",
    difficulty: "Easy",
    topic: "Linked List",
    companies: ["Amazon", "TCS", "Infosys"],
    problemStatement: `Given the head of a singly linked list, return the middle node.

If there are two middle nodes, return the second middle node.`,
    constraints: ["The number of nodes is in range [1, 100]", "1 <= Node.val <= 100"],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[3,4,5]", explanation: "Node 3 is the middle node." },
      { input: "head = [1,2,3,4,5,6]", output: "[4,5,6]", explanation: "With two middles, return the second." },
    ],
    expectedApproach: `Slow and fast pointer: Move slow by 1 and fast by 2. When fast reaches the end, slow is at the middle. This avoids counting the length first and is O(n) with a single pass.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["Fast pointer moves twice as fast as slow", "When fast is null or fast.next is null, slow is the middle"],
    similarProblems: ["Palindrome Linked List", "Reorder List"],
  },

  // ─── TREES ────────────────────────────────────────────────
  {
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    topic: "Trees",
    companies: ["Amazon", "Microsoft", "TCS", "Infosys"],
    problemStatement: `Given the root of a binary tree, return its maximum depth.

Maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
    constraints: ["The number of nodes is in range [0, 10^4]", "-100 <= Node.val <= 100"],
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3", explanation: "Longest path is 3 → 20 → 15 or 3 → 20 → 7." },
      { input: "root = [1,null,2]", output: "2", explanation: "Depth is 2." },
    ],
    expectedApproach: `Recursive DFS: maxDepth(root) = 1 + max(maxDepth(root.left), maxDepth(root.right)). Base case: null node returns 0. Alternatively, use BFS and count levels.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(h) — h is the height of the tree (call stack)",
    hints: ["The depth of a null tree is 0", "Recursion naturally handles the tree structure"],
    similarProblems: ["Minimum Depth of Binary Tree", "Balanced Binary Tree"],
  },
  {
    title: "Inorder Traversal of Binary Tree",
    difficulty: "Easy",
    topic: "Trees",
    companies: ["Amazon", "TCS", "Infosys", "Wipro"],
    problemStatement: `Given the root of a binary tree, return the inorder traversal of its node values.

Inorder traversal visits nodes in the order: Left → Root → Right.`,
    constraints: ["The number of nodes is in range [0, 100]", "-100 <= Node.val <= 100"],
    examples: [
      { input: "root = [1,null,2,3]", output: "[1,3,2]", explanation: "Inorder: 1 (left is null) → 3 → 2." },
      { input: "root = []", output: "[]", explanation: "Empty tree." },
    ],
    expectedApproach: `Recursive: traverse left subtree, add root value, traverse right subtree. Iterative: use a stack — push nodes going left until null, pop and record, then go right. Iterative is preferred for large trees to avoid stack overflow.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    hints: ["Recursion makes this trivial", "For the iterative version, think about simulating the call stack"],
    similarProblems: ["Preorder Traversal", "Postorder Traversal", "BST Inorder Sorted"],
  },
  {
    title: "Validate Binary Search Tree",
    difficulty: "Medium",
    topic: "Trees",
    companies: ["Amazon", "Microsoft", "Google"],
    problemStatement: `Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:
- Left subtree only contains nodes with keys strictly less than the node's key.
- Right subtree only contains nodes with keys strictly greater than the node's key.
- Both the left and right subtrees must also be binary search trees.`,
    constraints: ["The number of nodes is in range [1, 10^4]", "-2^31 <= Node.val <= 2^31 - 1"],
    examples: [
      { input: "root = [2,1,3]", output: "true", explanation: "1 < 2 < 3, valid BST." },
      { input: "root = [5,1,4,null,null,3,6]", output: "false", explanation: "Right child is 4 but 4 < 5 is required to be > 5." },
    ],
    expectedApproach: `Pass valid range (min, max) down the recursion. Root starts with (-Infinity, +Infinity). Left child must satisfy (min, node.val). Right child must satisfy (node.val, max). If any node violates its range, return false. This is better than the naive inorder-sort comparison.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    hints: ["Don't just check parent-child relationship — a node must satisfy all ancestor constraints", "Pass (min, max) bounds down"],
    similarProblems: ["Binary Search Tree Iterator", "Recover Binary Search Tree"],
  },
  {
    title: "Level Order Traversal of Binary Tree",
    difficulty: "Medium",
    topic: "Trees",
    companies: ["Amazon", "Microsoft", "Google", "Infosys"],
    problemStatement: `Given the root of a binary tree, return the level order traversal of its nodes' values — i.e., from left to right, level by level.`,
    constraints: ["The number of nodes is in range [0, 2000]", "-1000 <= Node.val <= 1000"],
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]", explanation: "Three levels: [3], [9,20], [15,7]." },
      { input: "root = [1]", output: "[[1]]", explanation: "Single node." },
    ],
    expectedApproach: `BFS using a queue. Start with root. For each level, record the current queue size, process exactly that many nodes (adding their children), and append the level's values to results. The queue size trick isolates each level cleanly.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    hints: ["Use a queue for BFS", "Process exactly queue.length nodes per level to group by level"],
    similarProblems: ["Binary Tree Zigzag Level Order", "Average of Levels in Binary Tree"],
  },
  {
    title: "Lowest Common Ancestor of BST",
    difficulty: "Medium",
    topic: "Trees",
    companies: ["Amazon", "Microsoft", "Google"],
    problemStatement: `Given a binary search tree, find the lowest common ancestor (LCA) of two given nodes p and q.

The LCA is the lowest node that has both p and q as descendants (a node can be a descendant of itself).`,
    constraints: ["All node values are unique", "p and q exist in the tree", "p != q"],
    examples: [
      { input: "root = [6,2,8,0,4,7,9], p = 2, q = 8", output: "6", explanation: "6 is the LCA because 2 is in left subtree and 8 is in right subtree." },
      { input: "root = [6,2,8,0,4,7,9], p = 2, q = 4", output: "2", explanation: "2 is the LCA of 2 and 4 since 2 is an ancestor of 4." },
    ],
    expectedApproach: `Exploit BST property: If both p and q are smaller than root, LCA is in left subtree. If both are larger, LCA is in right subtree. Otherwise, root is the LCA. This gives O(h) time without traversing the entire tree.`,
    timeComplexity: "O(h) — h is tree height",
    spaceComplexity: "O(1) iterative, O(h) recursive",
    hints: ["Use BST ordering property to navigate efficiently", "No need to explore both subtrees"],
    similarProblems: ["LCA of Binary Tree", "Smallest Common Region"],
  },

  // ─── DYNAMIC PROGRAMMING ──────────────────────────────────
  {
    title: "Climbing Stairs",
    difficulty: "Easy",
    topic: "Dynamic Programming",
    companies: ["Amazon", "Google", "TCS", "Infosys"],
    problemStatement: `You are climbing a staircase with n steps. Each time you can climb either 1 or 2 steps.

In how many distinct ways can you climb to the top?`,
    constraints: ["1 <= n <= 45"],
    examples: [
      { input: "n = 2", output: "2", explanation: "Two ways: {1,1} or {2}." },
      { input: "n = 3", output: "3", explanation: "Three ways: {1,1,1}, {1,2}, {2,1}." },
    ],
    expectedApproach: `This is exactly the Fibonacci sequence. ways(n) = ways(n-1) + ways(n-2) because you arrive at step n either from step n-1 (taking 1 step) or step n-2 (taking 2 steps). Use DP with just two variables instead of an array to get O(1) space.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    hints: ["How many ways to reach step n from n-1? From n-2?", "This recurrence is Fibonacci"],
    similarProblems: ["Min Cost Climbing Stairs", "House Robber"],
  },
  {
    title: "Coin Change",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `You are given an integer array coins representing different coin denominations and an integer amount representing a total amount of money.

Return the fewest number of coins needed to make up that amount. If the amount cannot be reached, return -1.

You may use each coin unlimited times.`,
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    examples: [
      { input: "coins = [1,5,10,25], amount = 41", output: "4", explanation: "25+10+5+1 = 41, using 4 coins." },
      { input: "coins = [2], amount = 3", output: "-1", explanation: "Cannot make 3 with only 2s." },
    ],
    expectedApproach: `Bottom-up DP: Create dp[0..amount] where dp[i] = minimum coins to reach amount i. Initialize dp[0]=0, rest to Infinity. For each amount from 1 to amount, try every coin: dp[i] = min(dp[i], dp[i-coin] + 1). Return dp[amount] or -1 if still Infinity.`,
    timeComplexity: "O(amount × coins.length)",
    spaceComplexity: "O(amount)",
    hints: ["Build the answer from smaller amounts up", "dp[0] = 0 is the base case"],
    similarProblems: ["Coin Change II", "Perfect Squares"],
  },
  {
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given two strings text1 and text2, return the length of their longest common subsequence. A subsequence is a sequence that appears in the same relative order but not necessarily consecutively.

If there is no common subsequence, return 0.`,
    constraints: ["1 <= text1.length, text2.length <= 1000", "Both strings consist of lowercase English letters"],
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: 'The LCS is "ace" with length 3.' },
      { input: 'text1 = "abc", text2 = "abc"', output: "3", explanation: 'The LCS is "abc".' },
      { input: 'text1 = "abc", text2 = "def"', output: "0", explanation: "No common subsequence." },
    ],
    expectedApproach: `2D DP table: dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]. If text1[i-1] == text2[j-1], dp[i][j] = dp[i-1][j-1] + 1. Otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1]). Fill the table bottom-up.`,
    timeComplexity: "O(m × n)",
    spaceComplexity: "O(m × n)",
    hints: ["Build a 2D table where rows are text1 chars and columns are text2 chars", "When characters match, extend the diagonal"],
    similarProblems: ["Longest Common Substring", "Edit Distance", "Shortest Common Supersequence"],
  },
  {
    title: "0/1 Knapsack Problem",
    difficulty: "Hard",
    topic: "Dynamic Programming",
    companies: ["Amazon", "Google", "Microsoft", "Infosys"],
    problemStatement: `Given n items each with a weight and value, and a knapsack with capacity W, determine the maximum value you can obtain by selecting items such that their total weight does not exceed W.

Each item can only be selected once (0/1 constraint).`,
    constraints: ["1 <= n <= 1000", "1 <= W <= 1000", "1 <= weight[i], value[i] <= 1000"],
    examples: [
      { input: "weights=[1,3,4,5], values=[1,4,5,7], W=7", output: "9", explanation: "Select items with weights 3 and 4 (values 4+5=9)." },
      { input: "weights=[1,2,3], values=[6,10,12], W=5", output: "22", explanation: "Select items 2 and 3 (weight 2+3=5, value 10+12=22)." },
    ],
    expectedApproach: `2D DP: dp[i][w] = max value using first i items with capacity w. For each item: if it fits (weight[i] <= w), dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w-weight[i]]). Otherwise dp[i][w] = dp[i-1][w]. Optimize to 1D array by traversing w from right to left.`,
    timeComplexity: "O(n × W)",
    spaceComplexity: "O(n × W) — reducible to O(W)",
    hints: ["For each item decide: include or exclude?", "Use a 1D array and traverse capacity backwards to avoid using an item twice"],
    similarProblems: ["Unbounded Knapsack", "Partition Equal Subset Sum", "Target Sum"],
  },

  // ─── GRAPHS ───────────────────────────────────────────────
  {
    title: "Number of Islands",
    difficulty: "Medium",
    topic: "Graphs",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given an m x n 2D binary grid where '1' represents land and '0' represents water, return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    constraints: ["m == grid.length", "n == grid[i].length", "1 <= m, n <= 300", "grid[i][j] is '0' or '1'"],
    examples: [
      { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: "1", explanation: "One large connected island." },
      { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: "3", explanation: "Three separate islands." },
    ],
    expectedApproach: `DFS/BFS flood fill: For each unvisited '1', increment island count and do a DFS/BFS to mark all connected land cells as visited (change to '0' or use a visited set). The number of DFS calls from the main loop equals the number of islands.`,
    timeComplexity: "O(m × n)",
    spaceComplexity: "O(m × n) — recursion stack in worst case",
    hints: ["Each BFS/DFS from an unvisited land cell covers one entire island", "Mark visited cells to avoid re-counting"],
    similarProblems: ["Max Area of Island", "Pacific Atlantic Water Flow", "Surrounded Regions"],
  },
  {
    title: "Detect Cycle in a Directed Graph",
    difficulty: "Medium",
    topic: "Graphs",
    companies: ["Amazon", "Microsoft", "Google"],
    problemStatement: `Given a directed graph with V vertices and E edges, detect if there is a cycle in the graph.`,
    constraints: ["1 <= V <= 10^4", "0 <= E <= 10^4"],
    examples: [
      { input: "V=4, edges=[[0,1],[1,2],[2,3],[3,1]]", output: "true", explanation: "Cycle: 1 → 2 → 3 → 1." },
      { input: "V=3, edges=[[0,1],[1,2]]", output: "false", explanation: "No cycle, it's a DAG." },
    ],
    expectedApproach: `DFS with two visited arrays: visited[] (visited in any DFS call) and inStack[] (currently on the DFS recursion stack). If we reach a node that is already in the current DFS stack, we've found a back edge = cycle. For undirected graphs, simply track parent to avoid false positives.`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    hints: ["A cycle in a directed graph means reaching a node that is currently on the DFS call stack", "Use two boolean arrays: visited and recursionStack"],
    similarProblems: ["Topological Sort", "Course Schedule", "Find Eventual Safe States"],
  },
  {
    title: "Shortest Path in an Unweighted Graph (BFS)",
    difficulty: "Medium",
    topic: "Graphs",
    companies: ["Amazon", "Google", "TCS"],
    problemStatement: `Given an unweighted undirected graph with V vertices and E edges, find the shortest path from a source vertex S to all other vertices.

Return an array dist[] where dist[i] is the minimum number of edges between S and vertex i.`,
    constraints: ["1 <= V <= 10^4", "1 <= E <= 10^5", "0 <= S < V"],
    examples: [
      { input: "V=6, edges=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]], S=0", output: "[0,1,1,2,3,4]", explanation: "BFS from 0: distances to each vertex." },
    ],
    expectedApproach: `BFS from source S: Initialize dist[] with Infinity, dist[S]=0. Use a queue. For each dequeued node u, iterate over neighbors v: if dist[v] == Infinity, set dist[v] = dist[u]+1 and enqueue v. BFS guarantees shortest path in unweighted graphs because it explores by edge count.`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    hints: ["BFS explores nodes level by level — each level is one edge farther", "This only works for unweighted graphs — use Dijkstra for weighted"],
    similarProblems: ["Dijkstra's Algorithm", "Word Ladder", "Rotten Oranges"],
  },

  // ─── BINARY SEARCH ────────────────────────────────────────
  {
    title: "Binary Search",
    difficulty: "Easy",
    topic: "Binary Search",
    companies: ["Amazon", "Microsoft", "TCS", "Infosys", "Wipro"],
    problemStatement: `Given an array of integers nums sorted in ascending order and an integer target, write a function to search target in nums.

Return its index if found, or -1 if not found.`,
    constraints: ["1 <= nums.length <= 10^4", "-10^4 <= nums[i], target <= 10^4", "All integers in nums are unique", "nums is sorted in ascending order"],
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4", explanation: "9 exists at index 4." },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1", explanation: "2 does not exist in nums." },
    ],
    expectedApproach: `Classic binary search: Set low=0, high=n-1. While low <= high: mid = low + (high-low)/2 (avoids integer overflow). If nums[mid]==target return mid. If target > nums[mid], low=mid+1. Else high=mid-1. Return -1 if not found.`,
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    hints: ["Always calculate mid as low + (high-low)/2 to avoid overflow", "Ensure your loop terminates by updating low or high past mid"],
    similarProblems: ["Search in Rotated Sorted Array", "Find First and Last Position"],
  },
  {
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    topic: "Binary Search",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `An integer array nums sorted in ascending order has been rotated at some pivot point. Given the rotated array and a target, return the index of target or -1 if not found.

You must write an algorithm with O(log n) runtime.`,
    constraints: ["1 <= nums.length <= 5000", "All values are unique", "nums is guaranteed to be rotated"],
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4", explanation: "0 is at index 4." },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1", explanation: "3 is not in the array." },
    ],
    expectedApproach: `Modified binary search: At any mid, one half is always sorted. Check which half is sorted (by comparing nums[low] with nums[mid]). If target falls in the sorted half, search there; otherwise search the other half. This maintains O(log n) even with rotation.`,
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    hints: ["One of the two halves created by mid is always sorted", "Determine which half is sorted, then check if target lies in it"],
    similarProblems: ["Find Minimum in Rotated Sorted Array", "Search in Rotated Array II"],
  },

  // ─── STACK & QUEUE ────────────────────────────────────────
  {
    title: "Implement Stack using Queues",
    difficulty: "Medium",
    topic: "Stack",
    companies: ["Amazon", "Microsoft", "TCS"],
    problemStatement: `Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support push, pop, top, and empty operations.`,
    constraints: ["1 <= x <= 9", "At most 100 calls to push, pop, top, empty", "All calls to pop and top are valid"],
    examples: [
      { input: '["MyStack","push","push","top","pop","empty"] [[],[1],[2],[],[],[]]', output: "[null,null,null,2,2,false]", explanation: "Push 1, push 2, top is 2, pop returns 2, stack is not empty (1 remains)." },
    ],
    expectedApproach: `Two approaches: (1) Costly push — when pushing, transfer all existing elements to the second queue, add new element to first, transfer back. Pop is O(1). (2) Costly pop — push is O(1), but pop requires transferring n-1 elements to find the bottom. Choose based on expected operation frequency.`,
    timeComplexity: "O(n) for push or pop depending on approach",
    spaceComplexity: "O(n)",
    hints: ["To simulate LIFO with FIFO, you need to reverse order somehow", "Transferring between queues reverses order"],
    similarProblems: ["Implement Queue using Stacks", "Design Circular Queue"],
  },
  {
    title: "Next Greater Element",
    difficulty: "Medium",
    topic: "Stack",
    companies: ["Amazon", "Microsoft", "Infosys"],
    problemStatement: `Given a circular integer array nums, return the next greater number for every element. The next greater number of a number x is the first greater number to its traversal-order next in the array, wrapping around.

Return -1 if there is no greater number.`,
    constraints: ["1 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9"],
    examples: [
      { input: "nums = [1,2,1]", output: "[2,-1,2]", explanation: "For 1 at index 0, next greater is 2. For 2, there is none. For 1 at index 2, next greater wraps around to 2." },
    ],
    expectedApproach: `Monotonic stack: Traverse the array twice (simulate circular by iterating 2n times with modulo). Maintain a decreasing monotonic stack of indices. For each element, pop the stack while nums[stack.top()] < current element and set their answer to current. Push current index.`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    hints: ["Traverse 2n times using index % n to simulate circular", "A monotonic decreasing stack efficiently finds the next greater element"],
    similarProblems: ["Daily Temperatures", "Next Greater Element I"],
  },

  // ─── RECURSION & BACKTRACKING ─────────────────────────────
  {
    title: "Generate All Subsets (Power Set)",
    difficulty: "Medium",
    topic: "Backtracking",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given an integer array nums of unique elements, return all possible subsets (the power set).

The solution set must not contain duplicate subsets. Return the solution in any order.`,
    constraints: ["1 <= nums.length <= 10", "All elements are unique", "-10 <= nums[i] <= 10"],
    examples: [
      { input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]", explanation: "All 2^3 = 8 possible subsets." },
      { input: "nums = [0]", output: "[[],[0]]", explanation: "Two subsets: empty and [0]." },
    ],
    expectedApproach: `Backtracking: At each index, make two choices — include the element or not. Recurse for both choices. Alternatively, use bit manipulation: for each number from 0 to 2^n-1, the set bits represent which elements to include. Backtracking is more generalizable.`,
    timeComplexity: "O(n × 2^n)",
    spaceComplexity: "O(n × 2^n)",
    hints: ["For each element you have exactly two choices: include or exclude", "Bit manipulation: bit at position i represents including nums[i]"],
    similarProblems: ["Subsets II (with duplicates)", "Combination Sum", "Permutations"],
  },
  {
    title: "Permutations",
    difficulty: "Medium",
    topic: "Backtracking",
    companies: ["Amazon", "Google", "Microsoft"],
    problemStatement: `Given an array nums of distinct integers, return all the possible permutations.

You can return the answer in any order.`,
    constraints: ["1 <= nums.length <= 6", "-10 <= nums[i] <= 10", "All integers are unique"],
    examples: [
      { input: "nums = [1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]", explanation: "All 3! = 6 permutations." },
      { input: "nums = [0,1]", output: "[[0,1],[1,0]]", explanation: "Two permutations." },
    ],
    expectedApproach: `Backtracking: At each position, try placing each unused element. Swap element into current position, recurse for the next position, then swap back (backtrack). Alternatively, use a used[] array and always build from position 0.`,
    timeComplexity: "O(n × n!)",
    spaceComplexity: "O(n)",
    hints: ["At each position, try all elements not yet used", "Swap-based approach avoids extra space for 'used' tracking"],
    similarProblems: ["Permutations II (with duplicates)", "Next Permutation", "Subsets"],
  },
];

const seedCoding = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for coding seed...");

    await CodingProblem.deleteMany({});
    console.log("Cleared existing coding problems");

    await CodingProblem.insertMany(problems);
    console.log(`Seeded ${problems.length} coding problems successfully`);

    const stats = {
      Easy: await CodingProblem.countDocuments({ difficulty: "Easy" }),
      Medium: await CodingProblem.countDocuments({ difficulty: "Medium" }),
      Hard: await CodingProblem.countDocuments({ difficulty: "Hard" }),
    };
    console.log("Distribution:", stats);
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedCoding();
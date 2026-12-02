(() => {
  const solutions = {
    1768: {
      remember: "Alternate: take one from each word, then append the leftover tail.",
      js: `var mergeAlternately = function(word1, word2) {
  const answer = [];
  for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
    if (i < word1.length) answer.push(word1[i]);
    if (i < word2.length) answer.push(word2[i]);
  }
  return answer.join("");
};`,
      java: `import java.util.*;
class Solution {
    public String mergeAlternately(String word1, String word2) {
        StringBuilder answer = new StringBuilder();
        for (int i = 0; i < Math.max(word1.length(), word2.length()); i++) {
            if (i < word1.length()) answer.append(word1.charAt(i));
            if (i < word2.length()) answer.append(word2.charAt(i));
        }
        return answer.toString();
    }
}`
    },
    1071: {
      remember: "Concatenate both orders; if they match, the answer length is gcd of lengths.",
      js: `var gcdOfStrings = function(str1, str2) {
  if (str1 + str2 !== str2 + str1) return "";
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  return str1.slice(0, gcd(str1.length, str2.length));
};`,
      java: `import java.util.*;
class Solution {
    public String gcdOfStrings(String str1, String str2) {
        if (!(str1 + str2).equals(str2 + str1)) return "";
        int a = str1.length(), b = str2.length();
        while (b != 0) { int r = a % b; a = b; b = r; }
        return str1.substring(0, a);
    }
}`
    },
    1431: {
      remember: "Find the current max once; each child passes if candies + extra reaches it.",
      js: `var kidsWithCandies = function(candies, extraCandies) {
  const max = Math.max(...candies);
  return candies.map(count => count + extraCandies >= max);
};`,
      java: `import java.util.*;
class Solution {
    public List<Boolean> kidsWithCandies(int[] candies, int extraCandies) {
        int max = Arrays.stream(candies).max().orElse(0);
        List<Boolean> answer = new ArrayList<>();
        for (int count : candies) answer.add(count + extraCandies >= max);
        return answer;
    }
}`
    },
    605: {
      remember: "Plant only in an empty spot with empty (or missing) neighbors; skip the next spot.",
      js: `var canPlaceFlowers = function(flowerbed, n) {
  for (let i = 0; i < flowerbed.length && n > 0; i++) {
    if (flowerbed[i] === 0 &&
        (i === 0 || flowerbed[i - 1] === 0) &&
        (i === flowerbed.length - 1 || flowerbed[i + 1] === 0)) {
      flowerbed[i] = 1;
      n--;
    }
  }
  return n === 0;
};`,
      java: `import java.util.*;
class Solution {
    public boolean canPlaceFlowers(int[] flowerbed, int n) {
        for (int i = 0; i < flowerbed.length && n > 0; i++) {
            if (flowerbed[i] == 0 &&
                (i == 0 || flowerbed[i - 1] == 0) &&
                (i == flowerbed.length - 1 || flowerbed[i + 1] == 0)) {
                flowerbed[i] = 1;
                n--;
            }
        }
        return n == 0;
    }
}`
    },
    345: {
      remember: "Two pointers seek vowels from opposite ends; swap only when both stop on vowels.",
      js: `var reverseVowels = function(s) {
  const chars = s.split("");
  const vowels = new Set("aeiouAEIOU");
  let left = 0, right = chars.length - 1;
  while (left < right) {
    while (left < right && !vowels.has(chars[left])) left++;
    while (left < right && !vowels.has(chars[right])) right--;
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++; right--;
  }
  return chars.join("");
};`,
      java: `import java.util.*;
class Solution {
    public String reverseVowels(String s) {
        char[] chars = s.toCharArray();
        String vowels = "aeiouAEIOU";
        int left = 0, right = chars.length - 1;
        while (left < right) {
            while (left < right && vowels.indexOf(chars[left]) < 0) left++;
            while (left < right && vowels.indexOf(chars[right]) < 0) right--;
            char temp = chars[left]; chars[left] = chars[right]; chars[right] = temp;
            left++; right--;
        }
        return new String(chars);
    }
}`
    },
    151: {
      remember: "Scan backward: skip spaces, take the next word, and append it with one separator.",
      js: `var reverseWords = function(s) {
  const words = [];
  let i = s.length - 1;
  while (i >= 0) {
    while (i >= 0 && s[i] === " ") i--;
    if (i < 0) break;
    const end = i;
    while (i >= 0 && s[i] !== " ") i--;
    words.push(s.slice(i + 1, end + 1));
  }
  return words.join(" ");
};`,
      java: `import java.util.*;
class Solution {
    public String reverseWords(String s) {
        StringBuilder answer = new StringBuilder();
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;
            if (answer.length() > 0) answer.append(' ');
            answer.append(s, i + 1, end + 1);
        }
        return answer.toString();
    }
}`
    },
    238: {
      remember: "Answer = product on the left × product on the right; never divide.",
      js: `var productExceptSelf = function(nums) {
  const answer = Array(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] *= suffix;
    suffix *= nums[i];
  }
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] answer = new int[nums.length];
        int prefix = 1;
        for (int i = 0; i < nums.length; i++) {
            answer[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
}`
    },
    334: {
      remember: "Keep the smallest first and second; any number above both completes the triplet.",
      js: `var increasingTriplet = function(nums) {
  let first = Infinity, second = Infinity;
  for (const n of nums) {
    if (n <= first) first = n;
    else if (n <= second) second = n;
    else return true;
  }
  return false;
};`,
      java: `import java.util.Arrays;
class Solution {
    public boolean increasingTriplet(int[] nums) {
        int first = Integer.MAX_VALUE, second = Integer.MAX_VALUE;
        for (int n : nums) {
            if (n <= first) first = n;
            else if (n <= second) second = n;
            else return true;
        }
        return false;
    }
}`
    },
    443: {
      remember: "Read a same-character run; write its character and, if needed, each count digit.",
      js: `var compress = function(chars) {
  let read = 0, write = 0;
  while (read < chars.length) {
    const ch = chars[read];
    let end = read;
    while (end < chars.length && chars[end] === ch) end++;
    chars[write++] = ch;
    const count = end - read;
    if (count > 1) {
      for (const digit of String(count)) chars[write++] = digit;
    }
    read = end;
  }
  return write;
};`,
      java: `import java.util.*;
class Solution {
    public int compress(char[] chars) {
        int read = 0, write = 0;
        while (read < chars.length) {
            char ch = chars[read];
            int end = read;
            while (end < chars.length && chars[end] == ch) end++;
            chars[write++] = ch;
            int count = end - read;
            if (count > 1) {
                for (char digit : Integer.toString(count).toCharArray())
                    chars[write++] = digit;
            }
            read = end;
        }
        return write;
    }
}`
    }
  };

  Object.assign(solutions, {
    283: {
      js: `var moveZeroes = function(nums) {
  let write = 0;
  for (const value of nums) {
    if (value !== 0) nums[write++] = value;
  }
  while (write < nums.length) nums[write++] = 0;
};`,
      java: `import java.util.*;
class Solution {
    public void moveZeroes(int[] nums) {
        int write = 0;
        for (int value : nums) {
            if (value != 0) nums[write++] = value;
        }
        while (write < nums.length) nums[write++] = 0;
    }
}`
    },
    392: {
      js: `var isSubsequence = function(s, t) {
  let i = 0;
  for (const ch of t) {
    if (i < s.length && s[i] === ch) i++;
  }
  return i === s.length;
};`,
      java: `class Solution {
    public boolean isSubsequence(String s, String t) {
        int i = 0;
        for (int j = 0; j < t.length() && i < s.length(); j++) {
            if (s.charAt(i) == t.charAt(j)) i++;
        }
        return i == s.length();
    }
}`
    },
    11: {
      js: `var maxArea = function(height) {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    best = Math.max(best, (right - left) * Math.min(height[left], height[right]));
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
};`,
      java: `class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1, best = 0;
        while (left < right) {
            best = Math.max(best, (right - left) * Math.min(height[left], height[right]));
            if (height[left] < height[right]) left++;
            else right--;
        }
        return best;
    }
}`
    },
    1679: {
      js: `var maxOperations = function(nums, k) {
  nums.sort((a, b) => a - b);
  let left = 0, right = nums.length - 1, count = 0;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === k) { count++; left++; right--; }
    else if (sum < k) left++;
    else right--;
  }
  return count;
};`,
      java: `import java.util.*;
class Solution {
    public int maxOperations(int[] nums, int k) {
        Arrays.sort(nums);
        int left = 0, right = nums.length - 1, count = 0;
        while (left < right) {
            int sum = nums[left] + nums[right];
            if (sum == k) { count++; left++; right--; }
            else if (sum < k) left++;
            else right--;
        }
        return count;
    }
}`
    },
    643: {
      js: `var findMaxAverage = function(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    best = Math.max(best, sum);
  }
  return best / k;
};`,
      java: `class Solution {
    public double findMaxAverage(int[] nums, int k) {
        int sum = 0;
        for (int i = 0; i < k; i++) sum += nums[i];
        int best = sum;
        for (int right = k; right < nums.length; right++) {
            sum += nums[right] - nums[right - k];
            best = Math.max(best, sum);
        }
        return (double) best / k;
    }
}`
    },
    1456: {
      js: `var maxVowels = function(s, k) {
  const vowels = new Set("aeiou");
  let count = 0;
  for (let i = 0; i < k; i++) if (vowels.has(s[i])) count++;
  let best = count;
  for (let right = k; right < s.length; right++) {
    if (vowels.has(s[right])) count++;
    if (vowels.has(s[right - k])) count--;
    best = Math.max(best, count);
  }
  return best;
};`,
      java: `import java.util.*;
class Solution {
    public int maxVowels(String s, int k) {
        int count = 0;
        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;
        int best = count;
        for (int right = k; right < s.length(); right++) {
            if (isVowel(s.charAt(right))) count++;
            if (isVowel(s.charAt(right - k))) count--;
            best = Math.max(best, count);
        }
        return best;
    }
    private boolean isVowel(char ch) {
        return "aeiou".indexOf(ch) >= 0;
    }
}`
    },
    1004: {
      js: `var longestOnes = function(nums, k) {
  let left = 0, zeros = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;
    while (zeros > k) {
      if (nums[left++] === 0) zeros--;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};`,
      java: `class Solution {
    public int longestOnes(int[] nums, int k) {
        int left = 0, zeros = 0, best = 0;
        for (int right = 0; right < nums.length; right++) {
            if (nums[right] == 0) zeros++;
            while (zeros > k) {
                if (nums[left++] == 0) zeros--;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`
    },
    1493: {
      js: `var longestSubarray = function(nums) {
  let left = 0, zeros = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;
    while (zeros > 1) if (nums[left++] === 0) zeros--;
    best = Math.max(best, right - left);
  }
  return best;
};`,
      java: `class Solution {
    public int longestSubarray(int[] nums) {
        int left = 0, zeros = 0, best = 0;
        for (int right = 0; right < nums.length; right++) {
            if (nums[right] == 0) zeros++;
            while (zeros > 1) if (nums[left++] == 0) zeros--;
            best = Math.max(best, right - left);
        }
        return best;
    }
}`
    },
    1732: {
      js: `var largestAltitude = function(gain) {
  let altitude = 0, highest = 0;
  for (const change of gain) {
    altitude += change;
    highest = Math.max(highest, altitude);
  }
  return highest;
};`,
      java: `class Solution {
    public int largestAltitude(int[] gain) {
        int altitude = 0, highest = 0;
        for (int change : gain) {
            altitude += change;
            highest = Math.max(highest, altitude);
        }
        return highest;
    }
}`
    },
    724: {
      js: `var pivotIndex = function(nums) {
  const total = nums.reduce((sum, value) => sum + value, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
};`,
      java: `class Solution {
    public int pivotIndex(int[] nums) {
        int total = 0;
        for (int value : nums) total += value;
        int left = 0;
        for (int i = 0; i < nums.length; i++) {
            if (left == total - left - nums[i]) return i;
            left += nums[i];
        }
        return -1;
    }
}`
    },
    2215: {
      js: `var findDifference = function(nums1, nums2) {
  const first = new Set(nums1), second = new Set(nums2);
  return [
    [...first].filter(value => !second.has(value)),
    [...second].filter(value => !first.has(value))
  ];
};`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> findDifference(int[] nums1, int[] nums2) {
        Set<Integer> first = new HashSet<>(), second = new HashSet<>();
        for (int value : nums1) first.add(value);
        for (int value : nums2) second.add(value);
        List<Integer> onlyFirst = new ArrayList<>(), onlySecond = new ArrayList<>();
        for (int value : first) if (!second.contains(value)) onlyFirst.add(value);
        for (int value : second) if (!first.contains(value)) onlySecond.add(value);
        return Arrays.asList(onlyFirst, onlySecond);
    }
}`
    },
    1207: {
      js: `var uniqueOccurrences = function(arr) {
  const counts = new Map();
  for (const value of arr) counts.set(value, (counts.get(value) || 0) + 1);
  return new Set(counts.values()).size === counts.size;
};`,
      java: `import java.util.*;
class Solution {
    public boolean uniqueOccurrences(int[] arr) {
        Map<Integer, Integer> counts = new HashMap<>();
        for (int value : arr) counts.put(value, counts.getOrDefault(value, 0) + 1);
        return new HashSet<>(counts.values()).size() == counts.size();
    }
}`
    },
    1657: {
      js: `var closeStrings = function(word1, word2) {
  if (word1.length !== word2.length) return false;
  const counts = word => {
    const map = new Map();
    for (const ch of word) map.set(ch, (map.get(ch) || 0) + 1);
    return map;
  };
  const first = counts(word1), second = counts(word2);
  if (first.size !== second.size) return false;
  for (const ch of first.keys()) if (!second.has(ch)) return false;
  return [...first.values()].sort((a,b) => a-b).join(",") ===
    [...second.values()].sort((a,b) => a-b).join(",");
};`,
      java: `import java.util.*;
class Solution {
    public boolean closeStrings(String word1, String word2) {
        if (word1.length() != word2.length()) return false;
        int[] first = new int[26], second = new int[26];
        for (char ch : word1.toCharArray()) first[ch - 'a']++;
        for (char ch : word2.toCharArray()) second[ch - 'a']++;
        for (int i = 0; i < 26; i++)
            if ((first[i] == 0) != (second[i] == 0)) return false;
        Arrays.sort(first);
        Arrays.sort(second);
        return Arrays.equals(first, second);
    }
}`
    },
    2352: {
      js: `var equalPairs = function(grid) {
  const rows = new Map();
  for (const row of grid) {
    const key = JSON.stringify(row);
    rows.set(key, (rows.get(key) || 0) + 1);
  }
  let pairs = 0;
  for (let col = 0; col < grid.length; col++) {
    const key = JSON.stringify(grid.map(row => row[col]));
    pairs += rows.get(key) || 0;
  }
  return pairs;
};`,
      java: `import java.util.*;
class Solution {
    public int equalPairs(int[][] grid) {
        Map<String, Integer> rows = new HashMap<>();
        for (int[] row : grid) {
            String key = Arrays.toString(row);
            rows.put(key, rows.getOrDefault(key, 0) + 1);
        }
        int pairs = 0;
        for (int col = 0; col < grid.length; col++) {
            int[] values = new int[grid.length];
            for (int row = 0; row < grid.length; row++) values[row] = grid[row][col];
            pairs += rows.getOrDefault(Arrays.toString(values), 0);
        }
        return pairs;
    }
}`
    },
    2390: {
      js: `var removeStars = function(s) {
  const stack = [];
  for (const ch of s) {
    if (ch === "*") stack.pop();
    else stack.push(ch);
  }
  return stack.join("");
};`,
      java: `class Solution {
    public String removeStars(String s) {
        StringBuilder stack = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (ch == '*') stack.deleteCharAt(stack.length() - 1);
            else stack.append(ch);
        }
        return stack.toString();
    }
}`
    },
    735: {
      js: `var asteroidCollision = function(asteroids) {
  const stack = [];
  for (const asteroid of asteroids) {
    let alive = true;
    while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -asteroid) stack.pop();
      else if (top === -asteroid) { stack.pop(); alive = false; }
      else alive = false;
    }
    if (alive) stack.push(asteroid);
  }
  return stack;
};`,
      java: `import java.util.*;
class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (int asteroid : asteroids) {
            boolean alive = true;
            while (alive && asteroid < 0 && !stack.isEmpty() && stack.peek() > 0) {
                int top = stack.peek();
                if (top < -asteroid) stack.pop();
                else if (top == -asteroid) { stack.pop(); alive = false; }
                else alive = false;
            }
            if (alive) stack.push(asteroid);
        }
        int[] answer = new int[stack.size()];
        for (int i = answer.length - 1; i >= 0; i--) answer[i] = stack.pop();
        return answer;
    }
}`
    },
    394: {
      js: `var decodeString = function(s) {
  const counts = [], prefixes = [];
  let current = "", number = 0;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") number = number * 10 + Number(ch);
    else if (ch === "[") {
      counts.push(number); prefixes.push(current);
      number = 0; current = "";
    } else if (ch === "]") {
      current = prefixes.pop() + current.repeat(counts.pop());
    } else current += ch;
  }
  return current;
};`,
      java: `import java.util.*;
class Solution {
    public String decodeString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> prefixes = new ArrayDeque<>();
        StringBuilder current = new StringBuilder();
        int number = 0;
        for (char ch : s.toCharArray()) {
            if (Character.isDigit(ch)) number = number * 10 + ch - '0';
            else if (ch == '[') {
                counts.push(number); prefixes.push(current);
                number = 0; current = new StringBuilder();
            } else if (ch == ']') {
                StringBuilder decoded = prefixes.pop();
                int repeat = counts.pop();
                for (int i = 0; i < repeat; i++) decoded.append(current);
                current = decoded;
            } else current.append(ch);
        }
        return current.toString();
    }
}`
    },
    933: {
      js: `var RecentCounter = function() {
  this.times = [];
  this.head = 0;
};
RecentCounter.prototype.ping = function(t) {
  this.times.push(t);
  while (this.times[this.head] < t - 3000) this.head++;
  if (this.head > 1024 && this.head * 2 > this.times.length) {
    this.times = this.times.slice(this.head);
    this.head = 0;
  }
  return this.times.length - this.head;
};`,
      java: `import java.util.*;
class RecentCounter {
    private final Queue<Integer> times = new ArrayDeque<>();
    public int ping(int t) {
        times.offer(t);
        while (times.peek() < t - 3000) times.poll();
        return times.size();
    }
}`
    },
    649: {
      js: `var predictPartyVictory = function(senate) {
  const radiant = [], dire = [], n = senate.length;
  for (let i = 0; i < n; i++) (senate[i] === "R" ? radiant : dire).push(i);
  let rHead = 0, dHead = 0;
  while (rHead < radiant.length && dHead < dire.length) {
    const r = radiant[rHead++], d = dire[dHead++];
    if (r < d) radiant.push(r + n);
    else dire.push(d + n);
  }
  return rHead < radiant.length ? "Radiant" : "Dire";
};`,
      java: `import java.util.*;
class Solution {
    public String predictPartyVictory(String senate) {
        Queue<Integer> radiant = new ArrayDeque<>(), dire = new ArrayDeque<>();
        int n = senate.length();
        for (int i = 0; i < n; i++)
            (senate.charAt(i) == 'R' ? radiant : dire).offer(i);
        while (!radiant.isEmpty() && !dire.isEmpty()) {
            int r = radiant.poll(), d = dire.poll();
            if (r < d) radiant.offer(r + n);
            else dire.offer(d + n);
        }
        return radiant.isEmpty() ? "Dire" : "Radiant";
    }
}`
    }
  });

  Object.assign(solutions, {
    2095: {
      js: `var deleteMiddle = function(head) {
  if (!head || !head.next) return null;
  let slow = head, fast = head, previous = null;
  while (fast && fast.next) {
    previous = slow;
    slow = slow.next;
    fast = fast.next.next;
  }
  previous.next = slow.next;
  return head;
};`,
      java: `class Solution {
    public ListNode deleteMiddle(ListNode head) {
        if (head == null || head.next == null) return null;
        ListNode slow = head, fast = head, previous = null;
        while (fast != null && fast.next != null) {
            previous = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        previous.next = slow.next;
        return head;
    }
}`
    },
    328: {
      js: `var oddEvenList = function(head) {
  if (!head || !head.next) return head;
  let odd = head, even = head.next, evenHead = even;
  while (even && even.next) {
    odd.next = even.next;
    odd = odd.next;
    even.next = odd.next;
    even = even.next;
  }
  odd.next = evenHead;
  return head;
};`,
      java: `class Solution {
    public ListNode oddEvenList(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode odd = head, even = head.next, evenHead = even;
        while (even != null && even.next != null) {
            odd.next = even.next;
            odd = odd.next;
            even.next = odd.next;
            even = even.next;
        }
        odd.next = evenHead;
        return head;
    }
}`
    },
    206: {
      js: `var reverseList = function(head) {
  let previous = null, current = head;
  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }
  return previous;
};`,
      java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode previous = null, current = head;
        while (current != null) {
            ListNode next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        return previous;
    }
}`
    },
    2130: {
      js: `var pairSum = function(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let previous = null, current = slow;
  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }
  let left = head, right = previous, best = 0;
  while (right) {
    best = Math.max(best, left.val + right.val);
    left = left.next;
    right = right.next;
  }
  return best;
};`,
      java: `class Solution {
    public int pairSum(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode previous = null, current = slow;
        while (current != null) {
            ListNode next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        int best = 0;
        ListNode left = head, right = previous;
        while (right != null) {
            best = Math.max(best, left.val + right.val);
            left = left.next;
            right = right.next;
        }
        return best;
    }
}`
    },
    104: {
      js: `var maxDepth = function(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
};`,
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`
    },
    872: {
      js: `var leafSimilar = function(root1, root2) {
  const leaves = root => {
    const result = [];
    const visit = node => {
      if (!node) return;
      if (!node.left && !node.right) { result.push(node.val); return; }
      visit(node.left);
      visit(node.right);
    };
    visit(root);
    return result;
  };
  const first = leaves(root1), second = leaves(root2);
  return first.length === second.length && first.every((value, i) => value === second[i]);
};`,
      java: `import java.util.*;
class Solution {
    public boolean leafSimilar(TreeNode root1, TreeNode root2) {
        List<Integer> first = new ArrayList<>(), second = new ArrayList<>();
        collect(root1, first);
        collect(root2, second);
        return first.equals(second);
    }
    private void collect(TreeNode node, List<Integer> leaves) {
        if (node == null) return;
        if (node.left == null && node.right == null) {
            leaves.add(node.val);
            return;
        }
        collect(node.left, leaves);
        collect(node.right, leaves);
    }
}`
    },
    1448: {
      js: `var goodNodes = function(root) {
  const visit = (node, maxOnPath) => {
    if (!node) return 0;
    const good = node.val >= maxOnPath ? 1 : 0;
    const nextMax = Math.max(maxOnPath, node.val);
    return good + visit(node.left, nextMax) + visit(node.right, nextMax);
  };
  return visit(root, -Infinity);
};`,
      java: `class Solution {
    public int goodNodes(TreeNode root) {
        return count(root, Integer.MIN_VALUE);
    }
    private int count(TreeNode node, int maxOnPath) {
        if (node == null) return 0;
        int good = node.val >= maxOnPath ? 1 : 0;
        int nextMax = Math.max(maxOnPath, node.val);
        return good + count(node.left, nextMax) + count(node.right, nextMax);
    }
}`
    },
    437: {
      js: `var pathSum = function(root, targetSum) {
  const prefixCounts = new Map([[0, 1]]);
  const visit = (node, sum) => {
    if (!node) return 0;
    sum += node.val;
    let paths = prefixCounts.get(sum - targetSum) || 0;
    prefixCounts.set(sum, (prefixCounts.get(sum) || 0) + 1);
    paths += visit(node.left, sum) + visit(node.right, sum);
    const remaining = prefixCounts.get(sum) - 1;
    if (remaining === 0) prefixCounts.delete(sum);
    else prefixCounts.set(sum, remaining);
    return paths;
  };
  return visit(root, 0);
};`,
      java: `import java.util.*;
class Solution {
    public int pathSum(TreeNode root, int targetSum) {
        Map<Long, Integer> prefixCounts = new HashMap<>();
        prefixCounts.put(0L, 1);
        return count(root, 0L, targetSum, prefixCounts);
    }
    private int count(TreeNode node, long sum, int target,
                      Map<Long, Integer> prefixCounts) {
        if (node == null) return 0;
        sum += node.val;
        int paths = prefixCounts.getOrDefault(sum - target, 0);
        prefixCounts.put(sum, prefixCounts.getOrDefault(sum, 0) + 1);
        paths += count(node.left, sum, target, prefixCounts);
        paths += count(node.right, sum, target, prefixCounts);
        int remaining = prefixCounts.get(sum) - 1;
        if (remaining == 0) prefixCounts.remove(sum);
        else prefixCounts.put(sum, remaining);
        return paths;
    }
}`
    },
    1372: {
      js: `var longestZigZag = function(root) {
  let best = 0;
  const visit = node => {
    if (!node) return [-1, -1];
    const left = visit(node.left), right = visit(node.right);
    const goLeft = left[1] + 1, goRight = right[0] + 1;
    best = Math.max(best, goLeft, goRight);
    return [goLeft, goRight];
  };
  visit(root);
  return best;
};`,
      java: `class Solution {
    private int best = 0;
    public int longestZigZag(TreeNode root) {
        best = 0;
        visit(root);
        return best;
    }
    private int[] visit(TreeNode node) {
        if (node == null) return new int[]{-1, -1};
        int[] left = visit(node.left), right = visit(node.right);
        int goLeft = left[1] + 1, goRight = right[0] + 1;
        best = Math.max(best, Math.max(goLeft, goRight));
        return new int[]{goLeft, goRight};
    }
}`
    },
    236: {
      js: `var lowestCommonAncestor = function(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
};`,
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`
    },
    199: {
      js: `var rightSideView = function(root) {
  if (!root) return [];
  const queue = [root], answer = [];
  let head = 0;
  while (head < queue.length) {
    const levelEnd = queue.length;
    answer.push(queue[levelEnd - 1].val);
    while (head < levelEnd) {
      const node = queue[head++];
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> answer = new ArrayList<>();
        if (root == null) return answer;
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                if (i == size - 1) answer.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
        }
        return answer;
    }
}`
    },
    1161: {
      js: `var maxLevelSum = function(root) {
  const queue = [root];
  let head = 0, level = 0, bestLevel = 1, bestSum = -Infinity;
  while (head < queue.length) {
    const end = queue.length;
    let sum = 0;
    level++;
    while (head < end) {
      const node = queue[head++];
      sum += node.val;
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    if (sum > bestSum) { bestSum = sum; bestLevel = level; }
  }
  return bestLevel;
};`,
      java: `import java.util.*;
class Solution {
    public int maxLevelSum(TreeNode root) {
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);
        int level = 0, bestLevel = 1, bestSum = Integer.MIN_VALUE;
        while (!queue.isEmpty()) {
            int size = queue.size(), sum = 0;
            level++;
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                sum += node.val;
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            if (sum > bestSum) { bestSum = sum; bestLevel = level; }
        }
        return bestLevel;
    }
}`
    },
    700: {
      js: `var searchBST = function(root, val) {
  while (root && root.val !== val) {
    root = val < root.val ? root.left : root.right;
  }
  return root;
};`,
      java: `class Solution {
    public TreeNode searchBST(TreeNode root, int val) {
        while (root != null && root.val != val) {
            root = val < root.val ? root.left : root.right;
        }
        return root;
    }
}`
    },
    450: {
      js: `var deleteNode = function(root, key) {
  if (!root) return null;
  if (key < root.val) root.left = deleteNode(root.left, key);
  else if (key > root.val) root.right = deleteNode(root.right, key);
  else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let successor = root.right;
    while (successor.left) successor = successor.left;
    root.val = successor.val;
    root.right = deleteNode(root.right, successor.val);
  }
  return root;
};`,
      java: `class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) root.left = deleteNode(root.left, key);
        else if (key > root.val) root.right = deleteNode(root.right, key);
        else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode successor = root.right;
            while (successor.left != null) successor = successor.left;
            root.val = successor.val;
            root.right = deleteNode(root.right, successor.val);
        }
        return root;
    }
}`
    },
    841: {
      js: `var canVisitAllRooms = function(rooms) {
  const seen = new Set([0]), stack = [0];
  while (stack.length) {
    const room = stack.pop();
    for (const key of rooms[room]) {
      if (!seen.has(key)) { seen.add(key); stack.push(key); }
    }
  }
  return seen.size === rooms.length;
};`,
      java: `import java.util.*;
class Solution {
    public boolean canVisitAllRooms(List<List<Integer>> rooms) {
        boolean[] seen = new boolean[rooms.size()];
        Deque<Integer> stack = new ArrayDeque<>();
        seen[0] = true; stack.push(0);
        int visited = 1;
        while (!stack.isEmpty()) {
            int room = stack.pop();
            for (int key : rooms.get(room)) {
                if (!seen[key]) { seen[key] = true; visited++; stack.push(key); }
            }
        }
        return visited == rooms.size();
    }
}`
    },
    547: {
      js: `var findCircleNum = function(isConnected) {
  const n = isConnected.length, seen = new Array(n).fill(false);
  let provinces = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    provinces++;
    const stack = [start];
    seen[start] = true;
    while (stack.length) {
      const city = stack.pop();
      for (let next = 0; next < n; next++) {
        if (isConnected[city][next] && !seen[next]) {
          seen[next] = true; stack.push(next);
        }
      }
    }
  }
  return provinces;
};`,
      java: `import java.util.*;
class Solution {
    public int findCircleNum(int[][] isConnected) {
        int n = isConnected.length, provinces = 0;
        boolean[] seen = new boolean[n];
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            provinces++;
            Deque<Integer> stack = new ArrayDeque<>();
            stack.push(start); seen[start] = true;
            while (!stack.isEmpty()) {
                int city = stack.pop();
                for (int next = 0; next < n; next++) {
                    if (isConnected[city][next] == 1 && !seen[next]) {
                        seen[next] = true; stack.push(next);
                    }
                }
            }
        }
        return provinces;
    }
}`
    },
    1466: {
      js: `var minReorder = function(n, connections) {
  const graph = Array.from({length: n}, () => []);
  for (const [from, to] of connections) {
    graph[from].push([to, 1]);
    graph[to].push([from, 0]);
  }
  let changes = 0;
  const stack = [[0, -1]];
  while (stack.length) {
    const [city, parent] = stack.pop();
    for (const [next, cost] of graph[city]) {
      if (next === parent) continue;
      changes += cost;
      stack.push([next, city]);
    }
  }
  return changes;
};`,
      java: `import java.util.*;
class Solution {
    public int minReorder(int n, int[][] connections) {
        List<int[]>[] graph = new ArrayList[n];
        for (int i = 0; i < n; i++) graph[i] = new ArrayList<>();
        for (int[] edge : connections) {
            graph[edge[0]].add(new int[]{edge[1], 1});
            graph[edge[1]].add(new int[]{edge[0], 0});
        }
        int changes = 0;
        Deque<int[]> stack = new ArrayDeque<>();
        stack.push(new int[]{0, -1});
        while (!stack.isEmpty()) {
            int[] state = stack.pop();
            for (int[] edge : graph[state[0]]) {
                if (edge[0] == state[1]) continue;
                changes += edge[1];
                stack.push(new int[]{edge[0], state[0]});
            }
        }
        return changes;
    }
}`
    },
    399: {
      js: `var calcEquation = function(equations, values, queries) {
  const graph = new Map();
  const add = (from, to, weight) => {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push([to, weight]);
  };
  equations.forEach(([a, b], i) => {
    add(a, b, values[i]);
    add(b, a, 1 / values[i]);
  });
  const find = (from, to, product, seen) => {
    if (from === to) return product;
    seen.add(from);
    for (const [next, weight] of graph.get(from) || []) {
      if (!seen.has(next)) {
        const result = find(next, to, product * weight, seen);
        if (result !== -1) return result;
      }
    }
    return -1;
  };
  return queries.map(([a, b]) =>
    !graph.has(a) || !graph.has(b) ? -1 : find(a, b, 1, new Set()));
};`,
      java: `import java.util.*;
class Solution {
    private static class Edge {
        String to; double weight;
        Edge(String to, double weight) { this.to = to; this.weight = weight; }
    }
    public double[] calcEquation(List<List<String>> equations, double[] values,
                                 List<List<String>> queries) {
        Map<String, List<Edge>> graph = new HashMap<>();
        for (int i = 0; i < equations.size(); i++) {
            String a = equations.get(i).get(0), b = equations.get(i).get(1);
            double value = values[i];
            graph.computeIfAbsent(a, key -> new ArrayList<>()).add(new Edge(b, value));
            graph.computeIfAbsent(b, key -> new ArrayList<>()).add(new Edge(a, 1.0 / value));
        }
        double[] answer = new double[queries.size()];
        for (int i = 0; i < queries.size(); i++) {
            String a = queries.get(i).get(0), b = queries.get(i).get(1);
            if (!graph.containsKey(a) || !graph.containsKey(b)) answer[i] = -1.0;
            else answer[i] = search(a, b, 1.0, graph, new HashSet<>());
        }
        return answer;
    }
    private double search(String current, String target, double product,
                          Map<String, List<Edge>> graph, Set<String> seen) {
        if (current.equals(target)) return product;
        seen.add(current);
        for (Edge edge : graph.get(current)) {
            if (!seen.contains(edge.to)) {
                double result = search(edge.to, target, product * edge.weight, graph, seen);
                if (result != -1.0) return result;
            }
        }
        return -1.0;
    }
}`
    },
    1926: {
      js: `var nearestExit = function(maze, entrance) {
  const rows = maze.length, cols = maze[0].length;
  const queue = [[entrance[0], entrance[1], 0]];
  maze[entrance[0]][entrance[1]] = "+";
  let head = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (head < queue.length) {
    const [r, c, distance] = queue[head++];
    if (distance > 0 && (r === 0 || c === 0 || r === rows - 1 || c === cols - 1)) return distance;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr][nc] === ".") {
        maze[nr][nc] = "+";
        queue.push([nr, nc, distance + 1]);
      }
    }
  }
  return -1;
};`,
      java: `import java.util.*;
class Solution {
    public int nearestExit(char[][] maze, int[] entrance) {
        int rows = maze.length, cols = maze[0].length;
        Queue<int[]> queue = new ArrayDeque<>();
        queue.offer(new int[]{entrance[0], entrance[1], 0});
        maze[entrance[0]][entrance[1]] = '+';
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            int r = cell[0], c = cell[1], distance = cell[2];
            if (distance > 0 && (r == 0 || c == 0 || r == rows - 1 || c == cols - 1))
                return distance;
            for (int[] dir : dirs) {
                int nr = r + dir[0], nc = c + dir[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr][nc] == '.') {
                    maze[nr][nc] = '+';
                    queue.offer(new int[]{nr, nc, distance + 1});
                }
            }
        }
        return -1;
    }
}`
    },
    994: {
      js: `var orangesRotting = function(grid) {
  const rows = grid.length, cols = grid[0].length, queue = [];
  let fresh = 0, head = 0, minutes = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (grid[r][c] === 2) queue.push([r,c]);
    else if (grid[r][c] === 1) fresh++;
  }
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (head < queue.length && fresh > 0) {
    const end = queue.length;
    while (head < end) {
      const [r,c] = queue[head++];
      for (const [dr,dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; queue.push([nr,nc]);
        }
      }
    }
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
};`,
      java: `import java.util.*;
class Solution {
    public int orangesRotting(int[][] grid) {
        int rows = grid.length, cols = grid[0].length, fresh = 0, minutes = 0;
        Queue<int[]> queue = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) queue.offer(new int[]{r,c});
            else if (grid[r][c] == 1) fresh++;
        }
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!queue.isEmpty() && fresh > 0) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                int[] cell = queue.poll();
                for (int[] dir : dirs) {
                    int nr = cell[0] + dir[0], nc = cell[1] + dir[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2; fresh--; queue.offer(new int[]{nr,nc});
                    }
                }
            }
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }
}`
    }
  });

  Object.assign(solutions, {
    215: {
      js: `var findKthLargest = function(nums, k) {
  const target = nums.length - k;
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const pivot = nums[left + Math.floor(Math.random() * (right - left + 1))];
    let low = left, current = left, high = right;
    while (current <= high) {
      if (nums[current] < pivot) {
        const temp = nums[low]; nums[low] = nums[current]; nums[current] = temp;
        low++; current++;
      } else if (nums[current] > pivot) {
        const temp = nums[current]; nums[current] = nums[high]; nums[high] = temp;
        high--;
      } else current++;
    }
    if (target < low) right = low - 1;
    else if (target > high) left = high + 1;
    else return nums[target];
  }
};`,
      java: `import java.util.*;
class Solution {
    public int findKthLargest(int[] nums, int k) {
        int target = nums.length - k, left = 0, right = nums.length - 1;
        Random random = new Random();
        while (left <= right) {
            int pivot = nums[left + random.nextInt(right - left + 1)];
            int low = left, current = left, high = right;
            while (current <= high) {
                if (nums[current] < pivot) {
                    int temp = nums[low]; nums[low++] = nums[current]; nums[current++] = temp;
                } else if (nums[current] > pivot) {
                    int temp = nums[current]; nums[current] = nums[high]; nums[high--] = temp;
                } else current++;
            }
            if (target < low) right = low - 1;
            else if (target > high) left = high + 1;
            else return nums[target];
        }
        return -1;
    }
}`
    },
    2336: {
      js: `var SmallestInfiniteSet = function() {
  this.next = 1;
  this.heap = [];
  this.restored = new Set();
};
SmallestInfiniteSet.prototype.popSmallest = function() {
  if (!this.heap.length) return this.next++;
  const smallest = this.heap[0], last = this.heap.pop();
  this.restored.delete(smallest);
  if (this.heap.length) {
    this.heap[0] = last;
    let i = 0;
    while (true) {
      let child = i * 2 + 1;
      if (child >= this.heap.length) break;
      if (child + 1 < this.heap.length && this.heap[child + 1] < this.heap[child]) child++;
      if (this.heap[i] <= this.heap[child]) break;
      [this.heap[i], this.heap[child]] = [this.heap[child], this.heap[i]];
      i = child;
    }
  }
  return smallest;
};
SmallestInfiniteSet.prototype.addBack = function(num) {
  if (num >= this.next || this.restored.has(num)) return;
  this.restored.add(num);
  this.heap.push(num);
  let i = this.heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (this.heap[parent] <= this.heap[i]) break;
    [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
    i = parent;
  }
};`,
      java: `import java.util.*;
class SmallestInfiniteSet {
    private int next = 1;
    private final PriorityQueue<Integer> restored = new PriorityQueue<>();
    private final Set<Integer> present = new HashSet<>();
    public int popSmallest() {
        if (restored.isEmpty()) return next++;
        int value = restored.poll();
        present.remove(value);
        return value;
    }
    public void addBack(int num) {
        if (num < next && present.add(num)) restored.offer(num);
    }
}`
    },
    2542: {
      js: `var maxScore = function(nums1, nums2, k) {
  const pairs = nums1.map((value, i) => [nums2[i], value]).sort((a,b) => b[0] - a[0]);
  const heap = [];
  const push = value => {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]]; i = p;
    }
  };
  const pop = () => {
    const min = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let c = i * 2 + 1;
        if (c >= heap.length) break;
        if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
        if (heap[i] <= heap[c]) break;
        [heap[i], heap[c]] = [heap[c], heap[i]]; i = c;
      }
    }
    return min;
  };
  let sum = 0, best = 0;
  for (const [minimum, value] of pairs) {
    push(value); sum += value;
    if (heap.length > k) sum -= pop();
    if (heap.length === k) best = Math.max(best, sum * minimum);
  }
  return best;
};`,
      java: `import java.util.*;
class Solution {
    public long maxScore(int[] nums1, int[] nums2, int k) {
        int n = nums1.length;
        int[][] pairs = new int[n][2];
        for (int i = 0; i < n; i++) { pairs[i][0] = nums2[i]; pairs[i][1] = nums1[i]; }
        Arrays.sort(pairs, (a, b) -> Integer.compare(b[0], a[0]));
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        long sum = 0, best = 0;
        for (int[] pair : pairs) {
            minHeap.offer(pair[1]); sum += pair[1];
            if (minHeap.size() > k) sum -= minHeap.poll();
            if (minHeap.size() == k) best = Math.max(best, sum * pair[0]);
        }
        return best;
    }
}`
    },
    2462: {
      js: `var totalCost = function(costs, k, candidates) {
  const leftHeap = [], rightHeap = [], n = costs.length;
  const less = (a,b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  const push = (heap, item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (!less(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]]; i = p;
    }
  };
  const pop = heap => {
    const item = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let c = i * 2 + 1;
        if (c >= heap.length) break;
        if (c + 1 < heap.length && less(heap[c + 1], heap[c])) c++;
        if (!less(heap[c], heap[i])) break;
        [heap[i], heap[c]] = [heap[c], heap[i]]; i = c;
      }
    }
    return item;
  };
  let left = 0, right = n - 1;
  for (let i = 0; i < candidates && left <= right; i++) push(leftHeap, [costs[left], left++]);
  for (let i = 0; i < candidates && left <= right; i++) push(rightHeap, [costs[right], right--]);
  let total = 0;
  while (k-- > 0) {
    if (!rightHeap.length || (leftHeap.length && less(leftHeap[0], rightHeap[0]))) {
      const [cost] = pop(leftHeap); total += cost;
      if (left <= right) push(leftHeap, [costs[left], left++]);
    } else {
      const [cost] = pop(rightHeap); total += cost;
      if (left <= right) push(rightHeap, [costs[right], right--]);
    }
  }
  return total;
};`,
      java: `import java.util.*;
class Solution {
    public long totalCost(int[] costs, int k, int candidates) {
        Comparator<int[]> order = (a, b) -> a[0] != b[0]
            ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]);
        PriorityQueue<int[]> leftHeap = new PriorityQueue<>(order);
        PriorityQueue<int[]> rightHeap = new PriorityQueue<>(order);
        int left = 0, right = costs.length - 1;
        for (int i = 0; i < candidates && left <= right; i++)
            leftHeap.offer(new int[]{costs[left], left++});
        for (int i = 0; i < candidates && left <= right; i++)
            rightHeap.offer(new int[]{costs[right], right--});
        long total = 0;
        for (int hired = 0; hired < k; hired++) {
            if (rightHeap.isEmpty() || (!leftHeap.isEmpty() &&
                order.compare(leftHeap.peek(), rightHeap.peek()) <= 0)) {
                total += leftHeap.poll()[0];
                if (left <= right) leftHeap.offer(new int[]{costs[left], left++});
            } else {
                total += rightHeap.poll()[0];
                if (left <= right) rightHeap.offer(new int[]{costs[right], right--});
            }
        }
        return total;
    }
}`
    },
    374: {
      js: `var guessNumber = function(n) {
  let low = 1, high = n;
  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    const result = guess(mid);
    if (result === 0) return mid;
    if (result < 0) high = mid - 1;
    else low = mid + 1;
  }
};`,
      java: `// LeetCode provides guess(int num) through GuessGame.
public class Solution extends GuessGame {
    public int guessNumber(int n) {
        int low = 1, high = n;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int result = guess(mid);
            if (result == 0) return mid;
            if (result < 0) high = mid - 1;
            else low = mid + 1;
        }
        return -1;
    }
}`
    },
    2300: {
      js: `var successfulPairs = function(spells, potions, success) {
  potions.sort((a, b) => a - b);
  const answer = [];
  for (const spell of spells) {
    let low = 0, high = potions.length;
    while (low < high) {
      const mid = low + Math.floor((high - low) / 2);
      if (spell * potions[mid] >= success) high = mid;
      else low = mid + 1;
    }
    answer.push(potions.length - low);
  }
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public int[] successfulPairs(int[] spells, int[] potions, long success) {
        Arrays.sort(potions);
        int[] answer = new int[spells.length];
        for (int i = 0; i < spells.length; i++) {
            int low = 0, high = potions.length;
            while (low < high) {
                int mid = low + (high - low) / 2;
                if ((long) spells[i] * potions[mid] >= success) high = mid;
                else low = mid + 1;
            }
            answer[i] = potions.length - low;
        }
        return answer;
    }
}`
    },
    162: {
      js: `var findPeakElement = function(nums) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[mid + 1]) right = mid;
    else left = mid + 1;
  }
  return left;
};`,
      java: `class Solution {
    public int findPeakElement(int[] nums) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[mid + 1]) right = mid;
            else left = mid + 1;
        }
        return left;
    }
}`
    },
    875: {
      js: `var minEatingSpeed = function(piles, h) {
  let low = 1, high = Math.max(...piles);
  while (low < high) {
    const speed = low + Math.floor((high - low) / 2);
    let hours = 0;
    for (const pile of piles) hours += Math.ceil(pile / speed);
    if (hours <= h) high = speed;
    else low = speed + 1;
  }
  return low;
};`,
      java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int low = 1, high = 0;
        for (int pile : piles) high = Math.max(high, pile);
        while (low < high) {
            int speed = low + (high - low) / 2;
            long hours = 0;
            for (int pile : piles) hours += (pile + (long) speed - 1) / speed;
            if (hours <= h) high = speed;
            else low = speed + 1;
        }
        return low;
    }
}`
    },
    17: {
      js: `var letterCombinations = function(digits) {
  if (!digits.length) return [];
  const letters = ["","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"];
  const answer = [], path = [];
  const backtrack = index => {
    if (index === digits.length) { answer.push(path.join("")); return; }
    for (const ch of letters[Number(digits[index])]) {
      path.push(ch); backtrack(index + 1); path.pop();
    }
  };
  backtrack(0);
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    private static final String[] LETTERS = {"", "", "abc", "def", "ghi",
        "jkl", "mno", "pqrs", "tuv", "wxyz"};
    public List<String> letterCombinations(String digits) {
        List<String> answer = new ArrayList<>();
        if (!digits.isEmpty()) build(digits, 0, new StringBuilder(), answer);
        return answer;
    }
    private void build(String digits, int index, StringBuilder path, List<String> answer) {
        if (index == digits.length()) { answer.add(path.toString()); return; }
        for (char ch : LETTERS[digits.charAt(index) - '0'].toCharArray()) {
            path.append(ch); build(digits, index + 1, path, answer); path.deleteCharAt(path.length() - 1);
        }
    }
}`
    },
    216: {
      js: `var combinationSum3 = function(k, n) {
  const answer = [], path = [];
  const backtrack = (start, remaining) => {
    if (path.length === k) {
      if (remaining === 0) answer.push([...path]);
      return;
    }
    for (let value = start; value <= 9; value++) {
      if (value > remaining) break;
      path.push(value);
      backtrack(value + 1, remaining - value);
      path.pop();
    }
  };
  backtrack(1, n);
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> combinationSum3(int k, int n) {
        List<List<Integer>> answer = new ArrayList<>();
        build(1, k, n, new ArrayList<>(), answer);
        return answer;
    }
    private void build(int start, int k, int remaining, List<Integer> path,
                       List<List<Integer>> answer) {
        if (path.size() == k) {
            if (remaining == 0) answer.add(new ArrayList<>(path));
            return;
        }
        for (int value = start; value <= 9 && value <= remaining; value++) {
            path.add(value);
            build(value + 1, k, remaining - value, path, answer);
            path.remove(path.size() - 1);
        }
    }
}`
    }
  });

  Object.assign(solutions, {
    1137: {
      js: `var tribonacci = function(n) {
  if (n === 0) return 0;
  if (n < 3) return 1;
  let a = 0, b = 1, c = 1;
  for (let i = 3; i <= n; i++) [a, b, c] = [b, c, a + b + c];
  return c;
};`,
      java: `class Solution {
    public int tribonacci(int n) {
        if (n == 0) return 0;
        if (n < 3) return 1;
        int a = 0, b = 1, c = 1;
        for (int i = 3; i <= n; i++) {
            int next = a + b + c;
            a = b; b = c; c = next;
        }
        return c;
    }
}`
    },
    746: {
      js: `var minCostClimbingStairs = function(cost) {
  let twoBack = 0, oneBack = 0;
  for (let step = 2; step <= cost.length; step++) {
    const current = Math.min(oneBack + cost[step - 1], twoBack + cost[step - 2]);
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
};`,
      java: `class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int twoBack = 0, oneBack = 0;
        for (int step = 2; step <= cost.length; step++) {
            int current = Math.min(oneBack + cost[step - 1], twoBack + cost[step - 2]);
            twoBack = oneBack;
            oneBack = current;
        }
        return oneBack;
    }
}`
    },
    198: {
      js: `var rob = function(nums) {
  let twoBack = 0, oneBack = 0;
  for (const money of nums) {
    const current = Math.max(oneBack, twoBack + money);
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
};`,
      java: `class Solution {
    public int rob(int[] nums) {
        int twoBack = 0, oneBack = 0;
        for (int money : nums) {
            int current = Math.max(oneBack, twoBack + money);
            twoBack = oneBack;
            oneBack = current;
        }
        return oneBack;
    }
}`
    },
    790: {
      js: `var numTilings = function(n) {
  const mod = 1000000007;
  if (n < 3) return n;
  let a = 1, b = 1, c = 2;
  for (let i = 3; i <= n; i++) {
    const next = (2 * c + a) % mod;
    a = b; b = c; c = next;
  }
  return c;
};`,
      java: `class Solution {
    public int numTilings(int n) {
        int mod = 1_000_000_007;
        if (n < 3) return n;
        long a = 1, b = 1, c = 2;
        for (int i = 3; i <= n; i++) {
            long next = (2 * c + a) % mod;
            a = b; b = c; c = next;
        }
        return (int) c;
    }
}`
    },
    62: {
      js: `var uniquePaths = function(m, n) {
  const dp = new Array(n).fill(1);
  for (let row = 1; row < m; row++) {
    for (let col = 1; col < n; col++) dp[col] += dp[col - 1];
  }
  return dp[n - 1];
};`,
      java: `import java.util.Arrays;
class Solution {
    public int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int row = 1; row < m; row++)
            for (int col = 1; col < n; col++) dp[col] += dp[col - 1];
        return dp[n - 1];
    }
}`
    },
    1143: {
      js: `var longestCommonSubsequence = function(text1, text2) {
  let a = text1, b = text2;
  if (b.length > a.length) [a, b] = [b, a];
  const dp = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = 0;
    for (let j = 1; j <= b.length; j++) {
      const old = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? diagonal + 1 : Math.max(dp[j], dp[j - 1]);
      diagonal = old;
    }
  }
  return dp[b.length];
};`,
      java: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        String a = text1, b = text2;
        if (b.length() > a.length()) { a = text2; b = text1; }
        int[] dp = new int[b.length() + 1];
        for (int i = 1; i <= a.length(); i++) {
            int diagonal = 0;
            for (int j = 1; j <= b.length(); j++) {
                int old = dp[j];
                dp[j] = a.charAt(i - 1) == b.charAt(j - 1)
                    ? diagonal + 1 : Math.max(dp[j], dp[j - 1]);
                diagonal = old;
            }
        }
        return dp[b.length()];
    }
}`
    },
    714: {
      js: `var maxProfit = function(prices, fee) {
  let cash = 0, hold = -prices[0];
  for (let i = 1; i < prices.length; i++) {
    const previousCash = cash;
    cash = Math.max(cash, hold + prices[i] - fee);
    hold = Math.max(hold, previousCash - prices[i]);
  }
  return cash;
};`,
      java: `class Solution {
    public int maxProfit(int[] prices, int fee) {
        int cash = 0, hold = -prices[0];
        for (int i = 1; i < prices.length; i++) {
            int previousCash = cash;
            cash = Math.max(cash, hold + prices[i] - fee);
            hold = Math.max(hold, previousCash - prices[i]);
        }
        return cash;
    }
}`
    },
    72: {
      js: `var minDistance = function(word1, word2) {
  let a = word1, b = word2;
  if (b.length > a.length) [a, b] = [b, a];
  let dp = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = dp[j];
      dp[j] = a[i - 1] === b[j - 1]
        ? diagonal
        : 1 + Math.min(diagonal, dp[j], dp[j - 1]);
      diagonal = old;
    }
  }
  return dp[b.length];
};`,
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        String a = word1, b = word2;
        if (b.length() > a.length()) { a = word2; b = word1; }
        int[] dp = new int[b.length() + 1];
        for (int j = 0; j <= b.length(); j++) dp[j] = j;
        for (int i = 1; i <= a.length(); i++) {
            int diagonal = dp[0];
            dp[0] = i;
            for (int j = 1; j <= b.length(); j++) {
                int old = dp[j];
                dp[j] = a.charAt(i - 1) == b.charAt(j - 1)
                    ? diagonal : 1 + Math.min(diagonal, Math.min(dp[j], dp[j - 1]));
                diagonal = old;
            }
        }
        return dp[b.length()];
    }
}`
    },
    338: {
      js: `var countBits = function(n) {
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);
  return bits;
};`,
      java: `class Solution {
    public int[] countBits(int n) {
        int[] bits = new int[n + 1];
        for (int i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);
        return bits;
    }
}`
    },
    136: {
      js: `var singleNumber = function(nums) {
  let result = 0;
  for (const value of nums) result ^= value;
  return result;
};`,
      java: `class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int value : nums) result ^= value;
        return result;
    }
}`
    },
    1318: {
      js: `var minFlips = function(a, b, c) {
  let flips = 0;
  while (a || b || c) {
    const bitA = a & 1, bitB = b & 1, bitC = c & 1;
    if (bitC === 1) {
      if (bitA === 0 && bitB === 0) flips++;
    } else {
      flips += bitA + bitB;
    }
    a >>>= 1; b >>>= 1; c >>>= 1;
  }
  return flips;
};`,
      java: `class Solution {
    public int minFlips(int a, int b, int c) {
        int flips = 0;
        while (a != 0 || b != 0 || c != 0) {
            int bitA = a & 1, bitB = b & 1, bitC = c & 1;
            if (bitC == 1) {
                if (bitA == 0 && bitB == 0) flips++;
            } else flips += bitA + bitB;
            a >>>= 1; b >>>= 1; c >>>= 1;
        }
        return flips;
    }
}`
    },
    208: {
      js: `var Trie = function() {
  this.root = { children: new Map(), isWord: false };
};
Trie.prototype.insert = function(word) {
  let node = this.root;
  for (const ch of word) {
    if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), isWord: false });
    node = node.children.get(ch);
  }
  node.isWord = true;
};
Trie.prototype.search = function(word) {
  let node = this.root;
  for (const ch of word) {
    if (!node.children.has(ch)) return false;
    node = node.children.get(ch);
  }
  return node.isWord;
};
Trie.prototype.startsWith = function(prefix) {
  let node = this.root;
  for (const ch of prefix) {
    if (!node.children.has(ch)) return false;
    node = node.children.get(ch);
  }
  return true;
};`,
      java: `class Trie {
    private static class Node {
        Node[] children = new Node[26];
        boolean isWord;
    }
    private final Node root = new Node();
    public void insert(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            int index = ch - 'a';
            if (node.children[index] == null) node.children[index] = new Node();
            node = node.children[index];
        }
        node.isWord = true;
    }
    public boolean search(String word) {
        Node node = find(word);
        return node != null && node.isWord;
    }
    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }
    private Node find(String text) {
        Node node = root;
        for (char ch : text.toCharArray()) {
            node = node.children[ch - 'a'];
            if (node == null) return null;
        }
        return node;
    }
}`
    },
    1268: {
      js: `var suggestedProducts = function(products, searchWord) {
  products.sort();
  const answer = [];
  let prefix = "";
  for (const ch of searchWord) {
    prefix += ch;
    let low = 0, high = products.length;
    while (low < high) {
      const mid = low + Math.floor((high - low) / 2);
      if (products[mid] < prefix) low = mid + 1;
      else high = mid;
    }
    const suggestions = [];
    for (let i = low; i < products.length && suggestions.length < 3; i++) {
      if (!products[i].startsWith(prefix)) break;
      suggestions.push(products[i]);
    }
    answer.push(suggestions);
  }
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public List<List<String>> suggestedProducts(String[] products, String searchWord) {
        Arrays.sort(products);
        List<List<String>> answer = new ArrayList<>();
        StringBuilder prefix = new StringBuilder();
        for (char ch : searchWord.toCharArray()) {
            prefix.append(ch);
            String key = prefix.toString();
            int low = 0, high = products.length;
            while (low < high) {
                int mid = low + (high - low) / 2;
                if (products[mid].compareTo(key) < 0) low = mid + 1;
                else high = mid;
            }
            List<String> suggestions = new ArrayList<>();
            for (int i = low; i < products.length && suggestions.size() < 3; i++) {
                if (!products[i].startsWith(key)) break;
                suggestions.add(products[i]);
            }
            answer.add(suggestions);
        }
        return answer;
    }
}`
    },
    435: {
      js: `var eraseOverlapIntervals = function(intervals) {
  if (!intervals.length) return 0;
  intervals.sort((a, b) => a[1] - b[1]);
  let kept = 1, end = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= end) { kept++; end = intervals[i][1]; }
  }
  return intervals.length - kept;
};`,
      java: `import java.util.*;
class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        if (intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int kept = 1, end = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] >= end) { kept++; end = intervals[i][1]; }
        }
        return intervals.length - kept;
    }
}`
    },
    452: {
      js: `var findMinArrowShots = function(points) {
  if (!points.length) return 0;
  points.sort((a, b) => a[1] - b[1]);
  let arrows = 1, position = points[0][1];
  for (let i = 1; i < points.length; i++) {
    if (points[i][0] > position) { arrows++; position = points[i][1]; }
  }
  return arrows;
};`,
      java: `import java.util.*;
class Solution {
    public int findMinArrowShots(int[][] points) {
        if (points.length == 0) return 0;
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1, position = points[0][1];
        for (int i = 1; i < points.length; i++) {
            if (points[i][0] > position) { arrows++; position = points[i][1]; }
        }
        return arrows;
    }
}`
    },
    739: {
      js: `var dailyTemperatures = function(temperatures) {
  const answer = new Array(temperatures.length).fill(0), stack = [];
  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const previous = stack.pop();
      answer[previous] = i - previous;
    }
    stack.push(i);
  }
  return answer;
};`,
      java: `import java.util.*;
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] answer = new int[temperatures.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < temperatures.length; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int previous = stack.pop();
                answer[previous] = i - previous;
            }
            stack.push(i);
        }
        return answer;
    }
}`
    },
    901: {
      js: `var StockSpanner = function() {
  this.stack = [];
};
StockSpanner.prototype.next = function(price) {
  let span = 1;
  while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) {
    span += this.stack.pop()[1];
  }
  this.stack.push([price, span]);
  return span;
};`,
      java: `import java.util.*;
class StockSpanner {
    private final Deque<int[]> stack = new ArrayDeque<>();
    public int next(int price) {
        int span = 1;
        while (!stack.isEmpty() && stack.peek()[0] <= price) span += stack.pop()[1];
        stack.push(new int[]{price, span});
        return span;
    }
}`
    }
  });

  const modal = document.querySelector("#solutionModal");
  if (!modal) return;
  const card = modal.querySelector(".modal-card");
  const guides = {
    1768: {
      recognize: "Two sequences must be interleaved in order.",
      rule: "At each index, append word1[i] if it exists, then word2[i] if it exists.",
      cost: "Time O(m + n); extra space O(m + n).",
      steps: ["Create an empty result.", "Walk to the longer word's length.", "Append each word's character when that index exists.", "Return the joined result."]
    },
    1071: {
      recognize: "Both strings may be repetitions of one shared base string.",
      rule: "Check str1 + str2 equals str2 + str1; the base length is gcd of lengths.",
      cost: "Time O(m + n); extra space O(m + n) for concatenation.",
      steps: ["Check whether the strings are compatible by comparing both concatenation orders.", "If they differ, return an empty string.", "Compute gcd of the two lengths.", "Return that many characters from either string."]
    },
    1431: {
      recognize: "Each item is checked independently against one fixed target.",
      rule: "Find the maximum once, then test candies[i] + extraCandies >= maximum.",
      cost: "Time O(n); extra space O(n) for the returned booleans.",
      steps: ["Find the largest current candy count.", "For each child, add the extra candies.", "Compare the new count with the maximum.", "Return the boolean results in input order."]
    },
    605: {
      recognize: "A local choice is safe when this plot and both neighbors are empty.",
      rule: "Treat out-of-bounds neighbors as empty; plant greedily and count down n.",
      cost: "Time O(n); extra space O(1).",
      steps: ["Scan each plot from left to right.", "Skip occupied plots.", "Check that the left and right neighbors are empty or outside the bed.", "Plant, decrement n, and finish early once n reaches zero."]
    },
    345: {
      recognize: "Reverse only selected characters while leaving all other positions in place.",
      rule: "Move two pointers inward until both point at vowels, then swap.",
      cost: "Time O(n); extra space O(n) for the mutable character array.",
      steps: ["Convert the string to a mutable character array.", "Move the left pointer to the next vowel.", "Move the right pointer to the previous vowel.", "Swap, move both inward, and return the rebuilt string."]
    },
    151: {
      recognize: "Reverse word order and normalize any repeated spaces.",
      rule: "Split on whitespace, reverse the words, and join with one space.",
      cost: "Time O(n); extra space O(n).",
      steps: ["Trim leading and trailing spaces.", "Split into words using one-or-more whitespace.", "Reverse the word sequence.", "Join with a single space."]
    },
    238: {
      recognize: "Each output needs all values except its own; division is not allowed.",
      rule: "Store the prefix product, then multiply by a running suffix product.",
      cost: "Time O(n); extra space O(1) beyond the required output array.",
      steps: ["Create the answer array.", "Scan left to right, storing the product before each index.", "Scan right to left, multiplying by the product after each index.", "Return the answer without using division."]
    },
    334: {
      recognize: "Determine whether three values exist in increasing index and value order.",
      rule: "Track the smallest first value and smallest second value; a larger third completes it.",
      cost: "Time O(n); extra space O(1).",
      steps: ["Initialize first and second thresholds to infinity.", "For each number, lower first if possible.", "Otherwise lower second if possible.", "If neither threshold can be lowered, an increasing triplet exists."]
    },
    443: {
      recognize: "Compress consecutive runs in place and return the new length.",
      rule: "Use a read pointer for runs and a write pointer for compressed output.",
      cost: "Time O(n); extra space O(1) beyond count digits.",
      steps: ["Start read and write pointers at zero.", "Find the end of the current same-character run.", "Write the character, then the run length digits if it exceeds one.", "Continue at the next run and return the write pointer."]
    }
  };
  const beginnerGuides = {
    1768: {
      why: "This trains you to combine two ordered lists without losing the order inside either one. The same idea appears when merging timelines, alternating turns, or combining two streams of data.",
      analogy: "Imagine dealing one card from your left hand, then one from your right hand. If one hand runs out, keep dealing from the other.",
      walkthrough: "Take 'abc' and 'pqr': choose a, then p; choose b, then q; choose c, then r. The result is 'apbqcr'.",
      extraInput: "word1 = 'ab', word2 = 'pqrs'",
      extraOutput: "'apbqrs'",
      extraWalkthrough: "Alternate a, p, b, q. word1 is finished, so append the remaining 'rs'."
    },
    1071: {
      why: "This teaches how a repeated pattern can be the common building block of two strings. It is useful for detecting periodic strings and reasoning about common divisors.",
      analogy: "Two patterned ribbons share a base pattern only if laying them end-to-end looks the same whichever ribbon comes first.",
      walkthrough: "'ABCABC' and 'ABC' are both made from repeating 'ABC'; the longest shared repeating block is 'ABC'.",
      extraInput: "str1 = 'ABABAB', str2 = 'ABAB'",
      extraOutput: "'AB'",
      extraWalkthrough: "Both strings can be built by repeating 'AB'. Their lengths are 6 and 4, whose gcd is 2."
    },
    1431: {
      why: "This practices comparing every item against one shared target. That pattern is useful for threshold checks, eligibility lists, and ranking questions.",
      analogy: "Ask each child the same question: 'After receiving these extra candies, do you tie or beat today's leader?'",
      walkthrough: "For [2,3,5,1,3] with 3 extra, the maximum is 5. The first child reaches 5, so the first answer is true.",
      extraInput: "candies = [4,2,1,1,2], extraCandies = 1",
      extraOutput: "[true,false,false,false,false]",
      extraWalkthrough: "The current maximum is 4. Only the child with 4 reaches or exceeds 4 after adding one."
    },
    605: {
      why: "This is a safe-choice problem: make a placement only when it cannot break the neighbor rule. Greedy choices help when each valid local choice is immediately safe.",
      analogy: "Place people in seats with one empty seat between neighbors; choose the first seat that has enough space around it.",
      walkthrough: "In [1,0,0,0,1], the middle plot has empty neighbors, so planting there is safe and one flower fits.",
      extraInput: "flowerbed = [1,0,0,0,0,1], n = 1",
      extraOutput: "true",
      extraWalkthrough: "Plot 2 (zero-based) has empty neighbors, so plant there and the requested count reaches zero."
    },
    345: {
      why: "This separates positions that matter (vowels) from positions that must stay fixed (consonants). The same two-pointer technique is useful whenever only selected characters should be rearranged.",
      analogy: "Keep every consonant's seat reserved; only the vowels trade seats, starting from the two ends.",
      walkthrough: "In 'hello', the vowels are e and o. Swap them while h, l, and l stay in place to get 'holle'.",
      extraInput: "s = 'leetcode'",
      extraOutput: "'leotcede'",
      extraWalkthrough: "The vowels are e, e, o, e. Swap from the ends inward; the middle e and o change places."
    },
    151: {
      why: "This combines tokenizing text with cleaning inconsistent spacing. It is useful for normalizing user-entered text before processing or display.",
      analogy: "Treat each word as a separate card: ignore the gaps, turn the stack around, then put exactly one space between cards.",
      walkthrough: "'the sky is blue' becomes the word list [the, sky, is, blue]. Reverse it and join: 'blue is sky the'.",
      extraInput: "s = 'a good   example'",
      extraOutput: "'example good a'",
      extraWalkthrough: "Repeated spaces do not create extra words; reverse [a, good, example] and join with single spaces."
    },
    238: {
      why: "This teaches how to combine information from both sides of each position. It is useful when division is forbidden or zero values make division unsafe.",
      analogy: "For each seat, multiply everyone sitting to its left by everyone sitting to its right, leaving out the person in that seat.",
      walkthrough: "For [1,2,3,4], the answer for index 1 is left product 1 times right product 12, giving 12.",
      extraInput: "nums = [-1,1,0,-3,3]",
      extraOutput: "[0,0,9,0,0]",
      extraWalkthrough: "Because there is one zero, products for every other index include that zero. The zero's answer is (-1) × 1 × (-3) × 3 = 9."
    },
    334: {
      why: "This practices remembering the best small candidates seen so far instead of storing every possible pair. It is useful for subsequence and ordered-pattern detection.",
      analogy: "Keep the cheapest first ticket and cheapest second ticket; if a later price is above both, you found an increasing trio.",
      walkthrough: "For [2,1,5,0,4,6], 0 becomes the best first value, 4 becomes the second, and 6 is larger than both: true.",
      extraInput: "nums = [5,4,3,2,1]",
      extraOutput: "false",
      extraWalkthrough: "The values only decrease, so no earlier-small, middle, later-large trio can exist."
    },
    443: {
      why: "This teaches in-place compression: store a shorter representation in the same array instead of creating another full array. This matters when memory is limited.",
      analogy: "Read a line of repeated letters, then write one letter and its count on top of the old line.",
      walkthrough: "The run 'a,a,b,b,b' becomes 'a,2,b,3'. Single letters are written without a count.",
      extraInput: "chars = ['a','a','a','b','b','a','a']",
      extraOutput: "['a','3','b','2','a','2'] (length 6)",
      extraWalkthrough: "There are three runs: aaa, bb, aa. Write each letter followed by its run length."
    }
  };
  const patternWhy = {
    "Two pointers": "Two moving positions help compare, pair, or rearrange data in one pass instead of repeatedly searching.",
    "String math": "String lengths and repeating patterns can reveal a shared structure without trying every possible substring.",
    "Array scan": "A single scan answers many per-item questions while reusing a shared fact such as the maximum.",
    "Greedy": "A locally safe choice can solve the problem without exploring every possible arrangement.",
    "String processing": "Breaking text into meaningful pieces makes ordering and spacing rules easier to apply.",
    "Prefix/suffix": "Values from the left and right can be combined to answer each position efficiently.",
    "Fixed window": "A fixed-size window reuses most of the previous calculation instead of starting over.",
    "Variable window": "A growing and shrinking range efficiently finds a longest or shortest valid contiguous segment.",
    "Prefix sum": "A running total makes cumulative changes and range comparisons easier to calculate.",
    "Set": "A set gives a quick way to remember which distinct values have already appeared.",
    "Frequency map": "Counting occurrences turns repeated comparisons into simple lookups.",
    "Hashing": "A hash map can record seen values or counts for fast matching.",
    "Stack": "A stack is useful when the newest unresolved item must be handled first.",
    "Queue": "A queue processes items in arrival order, which is central to simulations and breadth-first search.",
    "Slow/fast pointers": "Pointers moving at different speeds can find a middle, detect structure, or split a linked list.",
    "Pointer rearrangement": "Changing links in place rearranges a list without rebuilding its values.",
    "Pointer reversal": "Reversing links one at a time lets a singly linked list be traversed backward.",
    "DFS recursion": "Depth-first search follows one branch fully and returns information as it unwinds.",
    "DFS": "Depth-first search explores a path before backtracking, which works well for trees and connected regions.",
    "DFS path state": "Carrying information along a path lets each node be checked using its ancestors.",
    "DFS + prefix sum": "Prefix totals along a path let us count matching path sums efficiently.",
    "DFS state": "A small state passed between nodes can track direction or path length.",
    "BFS": "Breadth-first search checks nearby nodes first and finds the closest level or path in an unweighted graph.",
    "BST traversal": "A binary-search tree's ordering tells us which direction to search.",
    "BST": "Using the tree's sorted property avoids exploring branches that cannot contain the answer.",
    "Graph traversal": "Tracking visited nodes prevents repeated work while exploring connections.",
    "DFS components": "Repeated graph searches reveal how many separate connected groups exist.",
    "DFS + graph": "A graph traversal can collect reachability and edge information for every location.",
    "Weighted graph": "Storing relative weights on edges lets a traversal combine ratios along a route.",
    "BFS shortest path": "Breadth-first search discovers the fewest-step route in an unweighted maze.",
    "Multi-source BFS": "Starting a queue from every source at once models simultaneous spreading.",
    "Heap / selection": "A heap keeps the most important candidate accessible without sorting everything.",
    "Heap + set": "A heap chooses the next smallest value while a set tracks values that were removed or restored.",
    "Heap + greedy": "A heap keeps the best current choice while a greedy rule decides what to retain.",
    "Two heaps": "Separate heaps let us compare the best candidate from two different groups.",
    "Binary search": "A sorted or monotonic search space can be cut in half after each comparison.",
    "Binary search on answer": "If a candidate answer is feasible, testing feasibility lets binary search find the smallest or largest valid answer.",
    "Backtracking": "Backtracking builds choices one at a time and undoes a choice when that path is finished.",
    "DP / iteration": "Dynamic programming saves earlier answers so each next state is computed only once.",
    "DP": "Dynamic programming breaks a problem into smaller overlapping subproblems and reuses their answers.",
    "DP state recurrence": "A recurrence expresses each answer using a small number of previous states.",
    "2D DP": "A table records answers for pairs of positions or prefixes so choices can be compared systematically.",
    "DP states": "Keeping a small number of states captures the best outcomes for different choices.",
    "Bit DP": "A number's bits can reuse information from a smaller number to compute the next result.",
    "XOR": "XOR cancels pairs of equal values, leaving an unpaired value.",
    "Bitwise": "Thinking one bit at a time exposes which positions must change to satisfy a bitwise condition.",
    "Trie": "A trie shares common prefixes so words can be searched by their starting characters.",
    "Trie / sorted search": "Sorting or indexing by prefix narrows suggestions to words that match the typed beginning.",
    "Greedy intervals": "Sorting intervals by their ending points helps keep the most room for future intervals.",
    "Monotonic stack": "A stack kept in sorted order quickly finds the next larger or smaller value."
  };
  const problemConcepts = {
    1768: {
      concepts: "Two-pointer/index scan; alternating merge; string construction.",
      structure: "Two input strings, index variables, and an output character array (no specialized data structure).",
      explanation: "The index is the position being read from both words. The output array collects characters in order and is joined once, avoiding repeated rebuilding of a long string.",
      algorithm: "At each index, append the character from each word if it exists. Stop after the longer word is exhausted."
    },
    1071: {
      concepts: "Repeating string patterns; common divisors; Euclid's GCD algorithm.",
      structure: "Strings and integer variables; no specialized data structure.",
      explanation: "The concatenation check verifies both strings repeat the same base pattern. Euclid's algorithm finds the greatest common divisor of their lengths, which gives the longest possible base-pattern length.",
      algorithm: "Check str1 + str2 equals str2 + str1, calculate gcd(length1, length2), then return that prefix."
    },
    1431: {
      concepts: "Array traversal; precomputation; threshold comparison.",
      structure: "Input array, one maximum-value variable, and a boolean output array.",
      explanation: "The maximum is a single summary value reused for every child. The output array stores one independent true/false result per input position.",
      algorithm: "Find the maximum once, then check whether each count plus extraCandies reaches it."
    },
    605: {
      concepts: "Greedy choice; local-neighbor checks; one-pass array scan.",
      structure: "The flowerbed array itself; no extra data structure is needed.",
      explanation: "Only the current plot and its immediate neighbors determine whether planting is safe. Updating the array records each new flower so the next check sees it.",
      algorithm: "Scan left to right, plant in an empty spot whose neighbors are empty or outside the array, and stop once enough flowers are planted."
    },
    345: {
      concepts: "Two pointers; filtering; swapping selected characters.",
      structure: "A mutable character array plus a Set for quick vowel membership checks.",
      explanation: "The character array allows swapping in place. The Set answers whether a character is a vowel; left and right indices find the next pair to swap.",
      algorithm: "Move inward from both ends, skip non-vowels, swap the vowels found, and continue until the pointers meet."
    },
    151: {
      concepts: "String normalization; token boundaries; reverse traversal.",
      structure: "The input string, two index variables, and a StringBuilder/output string.",
      explanation: "The indices locate each word from right to left without storing a separate word array. StringBuilder efficiently collects the answer with normalized single spaces.",
      algorithm: "Skip spaces from the end, find one word, append it, and repeat until the beginning is reached."
    },
    238: {
      concepts: "Prefix products; suffix products; two-pass accumulation.",
      structure: "The required output array plus two scalar running products; no helper arrays are needed.",
      explanation: "The output slot first stores the product to its left. A backward running suffix product is then multiplied into that slot, so the current number is never included and division is unnecessary.",
      algorithm: "Fill output with left-side products in a forward pass, then multiply in right-side products during a backward pass."
    },
    334: {
      concepts: "Greedy invariant; subsequence detection; one-pass thresholds.",
      structure: "Two scalar variables representing the smallest first and second values seen so far.",
      explanation: "These thresholds summarize the best possible start and middle of an increasing triplet. A later value larger than both completes the sequence; positions are preserved by scanning left to right.",
      algorithm: "Update the smallest first value, then the smallest valid second value; if neither changes for a number, a triplet exists."
    },
    443: {
      concepts: "Run-length encoding; read/write pointers; in-place compression.",
      structure: "The input character array with a read index and a write index.",
      explanation: "The read index finds a whole run while the write index stores its shorter encoding at the beginning of the same array. Since the compressed output never grows beyond the input, unread characters are not overwritten.",
      algorithm: "Count each consecutive run, write its character and any count digits, then return the final write index."
    }
  };
  const conceptsForPattern = (pattern, idea) => {
    let structure;
    let explanation;
    const normalizedPattern = pattern.toLowerCase();
    if (normalizedPattern.indexOf("linked") >= 0 || normalizedPattern.indexOf("slow/fast") >= 0 ||
        normalizedPattern.indexOf("pointer reversal") >= 0 || normalizedPattern.indexOf("pointer rearrangement") >= 0) {
      structure = "Linked-list nodes and next pointers.";
      explanation = "Each node stores a value and a link to the next node. Moving or changing links lets the algorithm traverse or rearrange the list without shifting array elements.";
    } else if (normalizedPattern.indexOf("bst") >= 0) {
      structure = "Binary search tree (BST).";
      explanation = "Each node's left subtree contains smaller values and its right subtree contains larger values. The ordering lets a search discard one side at each step.";
    } else if (normalizedPattern.indexOf("heap") >= 0 && normalizedPattern.indexOf("set") >= 0) {
      structure = "Min-heap plus a set.";
      explanation = "The heap exposes the next smallest candidate, while the set tracks values already used or restored so they are not processed incorrectly.";
    } else if (normalizedPattern.indexOf("two heaps") >= 0) {
      structure = "Two heaps / priority queues.";
      explanation = "Each heap keeps the best candidate for one group, so the two group leaders can be compared without sorting all values.";
    } else if (normalizedPattern.indexOf("heap") >= 0) {
      structure = "Heap / priority queue.";
      explanation = "A heap keeps the smallest or largest current candidate at its root, so the next priority item can be selected efficiently without sorting everything.";
    } else if (normalizedPattern.indexOf("trie") >= 0) {
      structure = "Trie (prefix tree).";
      explanation = "Each edge represents a character and shared prefixes share the same path. This makes prefix lookup direct, at the cost of storing nodes for the indexed characters.";
    } else if (normalizedPattern.indexOf("stack") >= 0) {
      structure = "Stack (last in, first out).";
      explanation = "The most recently added unresolved item is handled first. This is useful for nested structure and next-greater/smaller relationships.";
    } else if (normalizedPattern.indexOf("queue") >= 0 || normalizedPattern.indexOf("bfs") >= 0) {
      structure = "Queue (first in, first out), often with a visited set.";
      explanation = "A queue processes earlier discoveries first. BFS therefore visits graph levels in order; a visited set prevents processing the same node repeatedly.";
    } else if (normalizedPattern.indexOf("set") >= 0) {
      structure = "Set.";
      explanation = "A set stores distinct values and supports quick membership checks, which helps avoid duplicate work or detect previously seen items.";
    } else if (normalizedPattern.indexOf("frequency") >= 0 || normalizedPattern.indexOf("hashing") >= 0) {
      structure = "Hash map / frequency map.";
      explanation = "A map associates each key with a count or saved value, making it quick to record and look up information about items already seen.";
    } else if (normalizedPattern.indexOf("dfs") >= 0 || normalizedPattern.indexOf("graph") >= 0 || normalizedPattern.indexOf("weighted") >= 0) {
      structure = "Graph/tree adjacency data, a visited set, and a DFS call stack.";
      explanation = "An adjacency list records each node's neighbors. DFS follows one route deeply; visited state prevents cycles or repeated work.";
    } else if (normalizedPattern.indexOf("backtracking") >= 0) {
      structure = "A recursion call stack and a path/choice list.";
      explanation = "The call stack remembers earlier choices. The algorithm adds one choice, explores it, then undoes it before trying the next branch.";
    } else if (normalizedPattern.indexOf("binary search") >= 0) {
      structure = "A sorted array or monotonic search range with low, middle, and high indices.";
      explanation = "Each comparison rules out half of the remaining candidates, so the search range shrinks quickly.";
    } else if (normalizedPattern.indexOf("dp") >= 0) {
      structure = "DP array/table or a small set of running state variables.";
      explanation = "Each stored state is the answer to a smaller subproblem. Later states reuse these answers instead of repeating the same work.";
    } else if (normalizedPattern.indexOf("prefix sum") >= 0 || normalizedPattern.indexOf("prefix/suffix") >= 0) {
      structure = "Input array plus prefix/suffix totals or running values.";
      explanation = "A prefix or suffix summary stores information from one side of each position, so range or per-position answers can be combined without rescanning that side.";
    } else if (normalizedPattern.indexOf("window") >= 0) {
      structure = "Input array/string, two boundary indices, and any needed counts.";
      explanation = "The indices mark a contiguous window. Moving its boundaries reuses the old window's information instead of recalculating the whole range.";
    } else {
      structure = "Input array/string and a few index or state variables; no specialized data structure is required.";
      explanation = "The algorithm processes the input directly and keeps only the values needed for its current decision.";
    }
    return {
      concepts: `${pattern}. ${patternWhy[pattern] || "The pattern provides a reusable way to process the input."}`,
      structure,
      explanation,
      algorithm: idea
    };
  };
  const approachDetails = {
    1768: [
      { name: "Brute force — recursion", idea: "Build the answer one character at a time by making the required choice at each step.", time: "O(m + n)", space: "O(m + n)", why: "Each character is handled once; the recursive calls and result use extra space." },
      { name: "Better — loop and concatenate", idea: "Walk across both words and add the available character from each.", time: "O(m + n) typical; may be O((m+n)^2) with repeated string copies", space: "O(m + n)", why: "It removes recursion, but repeatedly copying a growing string can cost extra in some languages." },
      { name: "Most efficient — character buffer", idea: "Append chosen characters to a buffer, then join once.", time: "O(m + n)", space: "O(m + n)", why: "Every character is added once without rebuilding the result on each step." }
    ],
    1071: [
      { name: "Brute force — try every prefix", idea: "Try candidate prefix lengths from largest to smallest; check whether each prefix repeats to form both strings.", time: "O(min(m,n) × (m+n))", space: "O(m + n)", why: "A candidate may require checking most of both strings, and many lengths may be tested." },
      { name: "Better — test common divisors", idea: "Only test lengths that divide both string lengths, then verify the repeated pattern.", time: "O((m+n) × d)", space: "O(m + n)", why: "Skipping lengths that cannot divide both strings reduces the number of candidates; d is the number of tested divisors." },
      { name: "Most efficient — concatenation + GCD", idea: "Check str1+str2 equals str2+str1. If it does, take the prefix whose length is gcd(m,n).", time: "O(m + n)", space: "O(m + n) for concatenation", why: "The order check proves the same pattern fits both strings, and Euclid's algorithm finds the longest valid length." }
    ],
    1431: [
      { name: "Brute force — recompute the leader", idea: "For every child, scan the whole list to find the current maximum, then compare.", time: "O(n^2)", space: "O(n) for the answer", why: "The same maximum search is repeated n times." },
      { name: "Better — find maximum once", idea: "Scan once for the maximum, then scan again to make the boolean answers.", time: "O(n)", space: "O(n) for the answer", why: "Each scan is linear, so the total work is still linear." },
      { name: "Most efficient — two linear passes", idea: "Keep one maximum value, then map each count + extra against it.", time: "O(n)", space: "O(n) for the required answer", why: "This meets the lower bound: every child must be checked and every result returned." }
    ],
    605: [
      { name: "Brute force — try planting combinations", idea: "Explore possible sets of empty plots and keep only sets with no neighboring flowers.", time: "O(2^n) worst case", space: "O(n) recursion depth", why: "Each plot can branch into plant or skip, so the number of choices can double." },
      { name: "Better — test each plot locally", idea: "Scan from left to right and check the current plot and its neighbors before planting.", time: "O(n)", space: "O(1)", why: "Only nearby positions matter, so one pass is enough." },
      { name: "Most efficient — greedy safe planting", idea: "Plant immediately in every currently safe spot and stop when n reaches zero.", time: "O(n)", space: "O(1)", why: "A safe plant cannot block an earlier valid choice; no extra data structure is needed." }
    ],
    345: [
      { name: "Brute force — collect and put back vowels", idea: "Collect vowels, reverse that small list, then fill vowel positions in order.", time: "O(n)", space: "O(n)", why: "The string is scanned to collect and replace vowels, and a separate list is stored." },
      { name: "Better — save vowels in a stack", idea: "Collect vowels, then replace vowel positions by popping them in reverse order.", time: "O(n)", space: "O(n)", why: "The stack stores the vowels, so they can be placed back from last to first." },
      { name: "Most efficient — two pointers", idea: "Move inward from both ends, skip consonants, and swap when both pointers find vowels.", time: "O(n)", space: "O(n) for the mutable character buffer", why: "Each pointer only moves inward, so no character is searched repeatedly." }
    ],
    151: [
      { name: "Brute force — repeatedly prepend words", idea: "Read each word and insert it at the beginning of the answer.", time: "O(n^2) worst case", space: "O(n)", why: "Prepending may shift or copy the answer built so far for every word." },
      { name: "Better — split and reverse", idea: "Trim, split on whitespace, reverse the word array, and join with spaces.", time: "O(n)", space: "O(n)", why: "Each character and word is processed a small number of times." },
      { name: "Most efficient — scan from the end", idea: "Skip spaces from right to left, append each word, and add one separator.", time: "O(n)", space: "O(n) for the returned string", why: "It avoids a separate word array while still reading the input only once." }
    ],
    238: [
      { name: "Brute force — multiply all other values", idea: "For each index, loop over every other index and multiply those values.", time: "O(n^2)", space: "O(n) for the answer", why: "Nearly every pair of indices is visited." },
      { name: "Better — store prefix and suffix arrays", idea: "Build products before and after each index in two helper arrays, then multiply them.", time: "O(n)", space: "O(n) extra, plus answer", why: "Each element is processed a few times, but both helper arrays consume memory." },
      { name: "Most efficient — prefix then running suffix", idea: "Write prefix products into the answer, then multiply by a suffix value while scanning backward.", time: "O(n)", space: "O(1) extra, excluding answer", why: "The answer array replaces helper storage; every input value is handled twice." }
    ],
    334: [
      { name: "Brute force — test every triple", idea: "Try every i, j, k combination and check whether indices and values increase.", time: "O(n^3)", space: "O(1)", why: "Three nested choices can inspect every possible triple." },
      { name: "Better — suffix maximum + pair scan", idea: "Precompute the largest value to the right, then check whether a smaller middle value has a larger value after it.", time: "O(n^2)", space: "O(n)", why: "The suffix table answers the 'is there a larger value later?' question in O(1), avoiding a third loop." },
      { name: "Most efficient — keep two smallest thresholds", idea: "Track the smallest first value and smallest second value; a value above both finishes the triplet.", time: "O(n)", space: "O(1)", why: "Only two numbers need to be remembered while scanning once." }
    ],
    443: [
      { name: "Brute force — build a new compressed list", idea: "Count each run and write its character and count into a separate list.", time: "O(n)", space: "O(n)", why: "Each character is read once, but a second output structure is stored." },
      { name: "Better — cache compressed groups", idea: "Count each run and store its short encoded form, then copy those groups back.", time: "O(n)", space: "O(n)", why: "Caching avoids rescanning groups but uses extra storage; the best method writes directly into the input." },
      { name: "Most efficient — read/write pointers", idea: "Read one run at a time and immediately write its character and count digits at the front.", time: "O(n)", space: "O(1)", why: "Every character is read and written only as needed, without extra storage." }
    ]
  };
  const genericApproaches = pattern => [
    { name: "Brute-force strategy to consider", idea: "Try the most direct solution: check candidates one by one or repeat a full scan whenever needed.", time: "Often O(n^2) or O(2^n); exact cost depends on the choices explored.", space: "Often O(1) to O(n).", why: "Easy to understand, but repeated work or many possible choices can make it slow." },
    { name: "Improved strategy template (not verified)", idea: `Use a helpful structure or organize the input before applying ${pattern}.`, time: "Often O(n log n) or O(n); verify against the exact method.", space: "Often O(n) for stored helper data.", why: "Remembering useful information avoids rechecking the same facts." },
    { name: "Pattern-based strategy to verify", idea: `Apply this problem's core idea: ${patternWhy[pattern] || "process only the information needed for each step."}`, time: "Commonly O(n) for a one-pass method, or O(n log n) when sorting/search is required; verify the implementation.", space: "Often O(1) to O(n), depending on required output and helper structures.", why: "The pattern aims to remove unnecessary work while keeping the result correct." }
  ];
  const approachCode = {
    1768: {
      brute: {
        js: `var mergeAlternately = function(word1, word2) {
  function build(i, answer) {
    if (i === Math.max(word1.length, word2.length)) return answer;
    if (i < word1.length) answer += word1[i];
    if (i < word2.length) answer += word2[i];
    return build(i + 1, answer);
  }
  return build(0, "");
};`,
        java: `class Solution {
    private String build(String a, String b, int i, String answer) {
        if (i == Math.max(a.length(), b.length())) return answer;
        if (i < a.length()) answer += a.charAt(i);
        if (i < b.length()) answer += b.charAt(i);
        return build(a, b, i + 1, answer);
    }
    public String mergeAlternately(String word1, String word2) {
        return build(word1, word2, 0, "");
    }
}`
      },
      better: {
        js: `var mergeAlternately = function(word1, word2) {
  let answer = "";
  for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
    if (i < word1.length) answer += word1[i];
    if (i < word2.length) answer += word2[i];
  }
  return answer;
};`,
        java: `class Solution {
    public String mergeAlternately(String word1, String word2) {
        String answer = "";
        for (int i = 0; i < Math.max(word1.length(), word2.length()); i++) {
            if (i < word1.length()) answer += word1.charAt(i);
            if (i < word2.length()) answer += word2.charAt(i);
        }
        return answer;
    }
}`
      }
    },
    1071: {
      brute: {
        js: `var gcdOfStrings = function(str1, str2) {
  for (let len = Math.min(str1.length, str2.length); len >= 1; len--) {
    if (str1.length % len || str2.length % len) continue;
    const base = str1.slice(0, len);
    if (base.repeat(str1.length / len) === str1 &&
        base.repeat(str2.length / len) === str2) return base;
  }
  return "";
};`,
        java: `class Solution {
    public String gcdOfStrings(String str1, String str2) {
        for (int len = Math.min(str1.length(), str2.length()); len >= 1; len--) {
            if (str1.length() % len != 0 || str2.length() % len != 0) continue;
            String base = str1.substring(0, len);
            if (base.repeat(str1.length() / len).equals(str1) &&
                base.repeat(str2.length() / len).equals(str2)) return base;
        }
        return "";
    }
}`
      },
      better: {
        js: `var gcdOfStrings = function(str1, str2) {
  let answer = "";
  for (let len = 1; len <= Math.min(str1.length, str2.length); len++) {
    if (str1.length % len !== 0 || str2.length % len !== 0) continue;
    const base = str1.slice(0, len);
    if (base.repeat(str1.length / len) === str1 &&
        base.repeat(str2.length / len) === str2) answer = base;
  }
  return answer;
};`,
        java: `class Solution {
    public String gcdOfStrings(String str1, String str2) {
        String answer = "";
        for (int len = 1; len <= Math.min(str1.length(), str2.length()); len++) {
            if (str1.length() % len != 0 || str2.length() % len != 0) continue;
            String base = str1.substring(0, len);
            if (base.repeat(str1.length() / len).equals(str1) &&
                base.repeat(str2.length() / len).equals(str2)) answer = base;
        }
        return answer;
    }
}`
      }
    },
    1431: {
      brute: {
        js: `var kidsWithCandies = function(candies, extraCandies) {
  return candies.map((_, i) => {
    const max = Math.max(...candies);
    return candies[i] + extraCandies >= max;
  });
};`,
        java: `import java.util.*;
class Solution {
    public List<Boolean> kidsWithCandies(int[] candies, int extraCandies) {
        List<Boolean> answer = new ArrayList<>();
        for (int i = 0; i < candies.length; i++) {
            int max = 0;
            for (int value : candies) max = Math.max(max, value);
            answer.add(candies[i] + extraCandies >= max);
        }
        return answer;
    }
}`
      },
      better: {
        js: `var kidsWithCandies = function(candies, extraCandies) {
  let max = 0;
  for (const count of candies) max = Math.max(max, count);
  const answer = [];
  for (const count of candies) answer.push(count + extraCandies >= max);
  return answer;
};`,
        java: `import java.util.*;
class Solution {
    public List<Boolean> kidsWithCandies(int[] candies, int extraCandies) {
        int max = 0;
        for (int count : candies) max = Math.max(max, count);
        List<Boolean> answer = new ArrayList<>();
        for (int count : candies) answer.add(count + extraCandies >= max);
        return answer;
    }
}`
      }
    },
    605: {
      brute: {
        js: `var canPlaceFlowers = function(flowerbed, n) {
  const bed = flowerbed.slice();
  function search(i, left) {
    if (left === 0) return true;
    if (i >= bed.length) return false;
    if (bed[i] === 0 && (i === 0 || bed[i - 1] === 0) &&
        (i === bed.length - 1 || bed[i + 1] === 0)) {
      bed[i] = 1;
      if (search(i + 1, left - 1)) return true;
      bed[i] = 0;
    }
    return search(i + 1, left);
  }
  return search(0, n);
};`,
        java: `class Solution {
    private boolean search(int[] bed, int i, int left) {
        if (left == 0) return true;
        if (i >= bed.length) return false;
        if (bed[i] == 0 && (i == 0 || bed[i - 1] == 0) &&
            (i == bed.length - 1 || bed[i + 1] == 0)) {
            bed[i] = 1;
            if (search(bed, i + 1, left - 1)) return true;
            bed[i] = 0;
        }
        return search(bed, i + 1, left);
    }
    public boolean canPlaceFlowers(int[] flowerbed, int n) {
        return search(flowerbed.clone(), 0, n);
    }
}`
      },
      better: {
        js: `var canPlaceFlowers = function(flowerbed, n) {
  for (let i = 0; i < flowerbed.length; i++) {
    if (flowerbed[i] === 0 &&
        (i === 0 || flowerbed[i - 1] === 0) &&
        (i === flowerbed.length - 1 || flowerbed[i + 1] === 0)) {
      flowerbed[i] = 1;
      n--;
    }
  }
  return n <= 0;
};`,
        java: `class Solution {
    public boolean canPlaceFlowers(int[] flowerbed, int n) {
        for (int i = 0; i < flowerbed.length; i++) {
            if (flowerbed[i] == 0 && (i == 0 || flowerbed[i - 1] == 0) &&
                (i == flowerbed.length - 1 || flowerbed[i + 1] == 0)) {
                flowerbed[i] = 1;
                n--;
            }
        }
        return n <= 0;
    }
}`
      }
    },
    345: {
      brute: {
        js: `var reverseVowels = function(s) {
  const chars = s.split("");
  const vowels = chars.filter(ch => "aeiouAEIOU".includes(ch)).reverse();
  let index = 0;
  for (let i = 0; i < chars.length; i++) {
    if ("aeiouAEIOU".includes(chars[i])) chars[i] = vowels[index++];
  }
  return chars.join("");
};`,
        java: `import java.util.*;
class Solution {
    public String reverseVowels(String s) {
        char[] chars = s.toCharArray();
        List<Character> vowels = new ArrayList<>();
        for (char ch : chars) if ("aeiouAEIOU".indexOf(ch) >= 0) vowels.add(ch);
        Collections.reverse(vowels);
        int index = 0;
        for (int i = 0; i < chars.length; i++)
            if ("aeiouAEIOU".indexOf(chars[i]) >= 0) chars[i] = vowels.get(index++);
        return new String(chars);
    }
}`
      },
      better: {
        js: `var reverseVowels = function(s) {
  const chars = s.split("");
  const isVowel = ch => "aeiouAEIOU".includes(ch);
  const stack = [];
  for (const ch of chars) if (isVowel(ch)) stack.push(ch);
  for (let i = 0; i < chars.length; i++) {
    if (isVowel(chars[i])) chars[i] = stack.pop();
  }
  return chars.join("");
};`,
        java: `import java.util.*;
class Solution {
    public String reverseVowels(String s) {
        char[] chars = s.toCharArray();
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : chars) if ("aeiouAEIOU".indexOf(ch) >= 0) stack.push(ch);
        for (int i = 0; i < chars.length; i++)
            if ("aeiouAEIOU".indexOf(chars[i]) >= 0) chars[i] = stack.pop();
        return new String(chars);
    }
}`
      }
    },
    151: {
      brute: {
        js: `var reverseWords = function(s) {
  const words = s.trim().split(/\\s+/);
  let answer = "";
  for (const word of words) answer = word + (answer ? " " + answer : "");
  return answer;
};`,
        java: `import java.util.*;
class Solution {
    public String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+");
        String answer = "";
        for (String word : words) answer = answer.isEmpty() ? word : word + " " + answer;
        return answer;
    }
}`
      },
      better: {
        js: `var reverseWords = function(s) {
  return s.trim().split(/\\s+/).reverse().join(" ");
};`,
        java: `import java.util.*;
class Solution {
    public String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+");
        Collections.reverse(Arrays.asList(words));
        return String.join(" ", words);
    }
}`
      }
    },
    238: {
      brute: {
        js: `var productExceptSelf = function(nums) {
  return nums.map((_, i) => {
    let product = 1;
    for (let j = 0; j < nums.length; j++) if (i !== j) product *= nums[j];
    return product;
  });
};`,
        java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] answer = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            answer[i] = 1;
            for (int j = 0; j < nums.length; j++)
                if (i != j) answer[i] *= nums[j];
        }
        return answer;
    }
}`
      },
      better: {
        js: `var productExceptSelf = function(nums) {
  const n = nums.length;
  const left = Array(n).fill(1), right = Array(n).fill(1);
  for (let i = 1; i < n; i++) left[i] = left[i - 1] * nums[i - 1];
  for (let i = n - 2; i >= 0; i--) right[i] = right[i + 1] * nums[i + 1];
  return nums.map((_, i) => left[i] * right[i]);
};`,
        java: `import java.util.Arrays;
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] left = new int[n], right = new int[n], answer = new int[n];
        Arrays.fill(left, 1); Arrays.fill(right, 1);
        for (int i = 1; i < n; i++) left[i] = left[i - 1] * nums[i - 1];
        for (int i = n - 2; i >= 0; i--) right[i] = right[i + 1] * nums[i + 1];
        for (int i = 0; i < n; i++) answer[i] = left[i] * right[i];
        return answer;
    }
}`
      }
    },
    334: {
      brute: {
        js: `var increasingTriplet = function(nums) {
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      for (let k = j + 1; k < nums.length; k++)
        if (nums[i] < nums[j] && nums[j] < nums[k]) return true;
  return false;
};`,
        java: `class Solution {
    public boolean increasingTriplet(int[] nums) {
        for (int i = 0; i < nums.length; i++)
            for (int j = i + 1; j < nums.length; j++)
                for (int k = j + 1; k < nums.length; k++)
                    if (nums[i] < nums[j] && nums[j] < nums[k]) return true;
        return false;
    }
}`
      },
      better: {
        js: `var increasingTriplet = function(nums) {
  const suffixMax = Array(nums.length).fill(-Infinity);
  for (let i = nums.length - 2; i >= 0; i--) {
    suffixMax[i] = Math.max(suffixMax[i + 1], nums[i + 1]);
  }
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length - 1; j++)
      if (nums[i] < nums[j] && nums[j] < suffixMax[j + 1]) return true;
  }
  return false;
};`,
        java: `class Solution {
    public boolean increasingTriplet(int[] nums) {
        int[] suffixMax = new int[nums.length];
        suffixMax[nums.length - 1] = Integer.MIN_VALUE;
        for (int i = nums.length - 2; i >= 0; i--)
            suffixMax[i] = Math.max(suffixMax[i + 1], nums[i + 1]);
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length - 1; j++)
                if (nums[i] < nums[j] && nums[j] < suffixMax[j + 1]) return true;
        }
        return false;
    }
}`
      }
    },
    443: {
      brute: {
        js: `var compress = function(chars) {
  const output = [];
  for (let i = 0; i < chars.length;) {
    let end = i;
    while (end < chars.length && chars[end] === chars[i]) end++;
    output.push(chars[i]);
    if (end - i > 1) output.push(...String(end - i));
    i = end;
  }
  for (let i = 0; i < output.length; i++) chars[i] = output[i];
  return output.length;
};`,
        java: `import java.util.*;
class Solution {
    public int compress(char[] chars) {
        List<Character> output = new ArrayList<>();
        for (int i = 0; i < chars.length;) {
            int end = i;
            while (end < chars.length && chars[end] == chars[i]) end++;
            output.add(chars[i]);
            if (end - i > 1)
                for (char digit : Integer.toString(end - i).toCharArray()) output.add(digit);
            i = end;
        }
        for (int i = 0; i < output.size(); i++) chars[i] = output.get(i);
        return output.size();
    }
}`
      },
      better: {
        js: `var compress = function(chars) {
  const groups = [];
  for (let i = 0; i < chars.length;) {
    let end = i;
    while (end < chars.length && chars[end] === chars[i]) end++;
    const count = end - i;
    groups.push(chars[i] + (count > 1 ? count : ""));
    i = end;
  }
  let write = 0;
  for (const group of groups)
    for (const ch of group) chars[write++] = ch;
  return write;
};`,
        java: `import java.util.*;
class Solution {
    public int compress(char[] chars) {
        List<String> groups = new ArrayList<>();
        for (int i = 0; i < chars.length;) {
            int end = i;
            while (end < chars.length && chars[end] == chars[i]) end++;
            int count = end - i;
            groups.add(Character.toString(chars[i]) + (count > 1 ? count : ""));
            i = end;
        }
        int write = 0;
        for (String group : groups)
            for (char ch : group.toCharArray()) chars[write++] = ch;
        return write;
    }
}`
      }
    }
  };
  const codeWalkthroughs = {
    1768: {
      brute: ["Base case: stop when the index reaches the longer word's length.", "At each call, add any characters present at this index, then recurse with the next index."],
      better: ["Scan indices from left to right up to the longer word's length.", "Append a character from each word only while that word still has one."],
      best: ["The output array collects chosen characters without repeated string concatenation.", "Append available characters in alternating order, then join the array once."]
    },
    1071: {
      brute: ["Try candidate prefix lengths from longest to shortest.", "Skip lengths that do not divide both strings; return the first prefix that rebuilds both strings."],
      better: ["Try lengths that divide both strings and verify the repeated prefix.", "Keep replacing the answer so the longest valid prefix remains."],
      best: ["The concatenation equality checks that both strings share a repeating base.", "Euclid's GCD gives the base length; return that prefix."]
    },
    1431: {
      brute: ["For each child, recompute the current maximum by scanning the array.", "Compare that child's candies plus the extra against the maximum."],
      better: ["Find the maximum once, then compare every child against it.", "Store each comparison in the returned boolean list."],
      best: ["Compute one shared maximum, then map each count to a true/false result.", "Every child is checked once after the maximum scan."]
    },
    605: {
      brute: ["At each empty plot, explore planting and skipping as separate choices.", "Return whether any complete choice sequence can plant the requested number."],
      better: ["Check each plot and its immediate neighbors before planting.", "Update the flowerbed after planting so later checks respect that choice."],
      best: ["Plant immediately whenever the current plot is safely available.", "Count down the remaining flowers and stop as soon as the target is met."]
    },
    345: {
      brute: ["Copy the string into a mutable character array and collect its vowels.", "Reverse the collected vowels, then place them back only at vowel positions."],
      better: ["Push each vowel onto a stack while scanning the characters.", "Replace vowel positions by popping, which returns them in reverse order."],
      best: ["Use a Set to recognize vowels and two indices moving inward.", "Skip consonants, swap the next vowel pair, and return the joined characters."]
    },
    151: {
      brute: ["Read each word and insert it before the answer built so far.", "Prepending is easy to understand but can repeatedly copy the growing result."],
      better: ["Trim and split the sentence into words, then reverse the word array.", "Join with one space to discard repeated and leading/trailing spaces."],
      best: ["Scan from right to left, skipping spaces to find each word boundary.", "Append each word and one separator to the StringBuilder."]
    },
    238: {
      brute: ["For each output index, multiply every input value except the one at that index.", "This directly follows the definition but repeats many multiplications."],
      better: ["Build arrays of products strictly to the left and strictly to the right.", "Multiply the two saved products for each output position."],
      best: ["Store each left-side product directly in the answer array.", "Scan backward with one running suffix product and multiply it into each answer."]
    },
    334: {
      brute: ["Try every ordered triple of indices.", "Return true only when both the indices and values increase."],
      better: ["Build a suffix-maximum array to summarize the largest later value.", "For each middle index, check whether a smaller earlier value and larger later value exist."],
      best: ["Keep the smallest first value and smallest valid second value seen so far.", "A number larger than both completes an increasing triplet."]
    },
    443: {
      brute: ["Read each consecutive run and write its character plus count to a new list.", "Copy the compressed list back and return its length."],
      better: ["Save each run's compressed text in a temporary list.", "Copy those saved groups into the input array and return the write position."],
      best: ["The read index finds the end of one repeated-character run.", "The write index stores its character and count digits in place; return the final write index."]
    }
  };
  const withCodeComments = (source, number) => {
    const lines = codeWalkthroughs[number] && codeWalkthroughs[number][activeCodeApproach] ||
      activeCodeApproach === "best" && [`Core idea: ${activeIdea}`];
    return lines && source
      ? `${lines.map((line, index) => `// Step ${index + 1}: ${line}`).join("\n")}\n\n${source}`
      : source;
  };
  const bestComplexities = {
    1768: { time: "O(m + n)", space: "O(m + n), including the output" },
    1071: { time: "O(m + n)", space: "O(m + n) for concatenation" },
    1431: { time: "O(n)", space: "O(n) for the required answer" },
    605: { time: "O(n)", space: "O(1)" },
    345: { time: "O(n)", space: "O(n) for the mutable character buffer" },
    151: { time: "O(n)", space: "O(n) for the output" },
    238: { time: "O(n)", space: "O(1) extra, excluding the answer" },
    334: { time: "O(n)", space: "O(1)" },
    443: { time: "O(n)", space: "O(1) extra" },
    283: { time: "O(n)", space: "O(1)" },
    392: { time: "O(m + n)", space: "O(1)" },
    11: { time: "O(n)", space: "O(1)" },
    1679: { time: "O(n log n)", space: "O(log n) for sorting" },
    643: { time: "O(n)", space: "O(1)" },
    1456: { time: "O(n)", space: "O(1)" },
    1004: { time: "O(n)", space: "O(1)" },
    1493: { time: "O(n)", space: "O(1)" },
    1732: { time: "O(n)", space: "O(1)" },
    724: { time: "O(n)", space: "O(1)" },
    2215: { time: "O(n + m)", space: "O(n + m) for sets and output" },
    1207: { time: "O(n)", space: "O(n)" },
    1657: { time: "O(n + m)", space: "O(1) for the fixed 26-letter alphabet" },
    2352: { time: "O(n²)", space: "O(n²) for encoded rows" },
    2390: { time: "O(n)", space: "O(n)" },
    735: { time: "O(n)", space: "O(n)" },
    394: { time: "O(n + k)", space: "O(n + k), including decoded output" },
    933: { time: "O(1) amortized per ping", space: "O(w) for calls in the active time window" },
    649: { time: "O(n)", space: "O(n)" },
    2095: { time: "O(n)", space: "O(1)" },
    328: { time: "O(n)", space: "O(1)" },
    206: { time: "O(n)", space: "O(1)" },
    2130: { time: "O(n)", space: "O(1)" },
    104: { time: "O(n)", space: "O(h) recursion depth" },
    872: { time: "O(n + m)", space: "O(n + m) for leaf sequences" },
    1448: { time: "O(n)", space: "O(h) recursion depth" },
    437: { time: "O(n)", space: "O(h) path-prefix map and recursion" },
    1372: { time: "O(n)", space: "O(h) recursion depth" },
    236: { time: "O(n)", space: "O(h) recursion depth" },
    199: { time: "O(n)", space: "O(w) BFS queue" },
    1161: { time: "O(n)", space: "O(w) BFS queue" },
    700: { time: "O(h)", space: "O(1) iterative" },
    450: { time: "O(h)", space: "O(h) recursion depth" },
    841: { time: "O(V + E)", space: "O(V)" },
    547: { time: "O(n²)", space: "O(n) extra" },
    1466: { time: "O(V + E)", space: "O(V + E)" },
    399: { time: "O(E + Q(V + E))", space: "O(V + E)" },
    1926: { time: "O(R × C)", space: "O(R × C) queue in the worst case" },
    994: { time: "O(R × C)", space: "O(R × C) queue in the worst case" },
    215: { time: "O(n) expected; O(n²) worst case", space: "O(1) extra" },
    2336: { time: "O(log r) per add/pop", space: "O(r) restored values" },
    2542: { time: "O(n log n + n log k)", space: "O(n + k)" },
    2462: { time: "O((c + k) log c)", space: "O(c)" },
    374: { time: "O(log n)", space: "O(1)" },
    2300: { time: "O(p log p + s log p)", space: "O(p) for sorting and output" },
    162: { time: "O(log n)", space: "O(1)" },
    875: { time: "O(n log M)", space: "O(1)" },
    17: { time: "O(4^d × d), including combinations", space: "O(d) recursion, excluding output" },
    216: { time: "O(C(9,k) × k), including results", space: "O(k) recursion, excluding output" },
    1137: { time: "O(n)", space: "O(1)" },
    746: { time: "O(n)", space: "O(1)" },
    198: { time: "O(n)", space: "O(1)" },
    790: { time: "O(n)", space: "O(1)" },
    62: { time: "O(m × n)", space: "O(n)" },
    1143: { time: "O(m × n)", space: "O(min(m, n))" },
    714: { time: "O(n)", space: "O(1)" },
    72: { time: "O(m × n)", space: "O(min(m, n))" },
    338: { time: "O(n)", space: "O(n) for the required answer" },
    136: { time: "O(n)", space: "O(1)" },
    1318: { time: "O(1) for 32-bit integers", space: "O(1)" },
    208: { time: "O(L) per operation", space: "O(total characters stored)" },
    1268: { time: "O(P log P + W log P)", space: "O(P + output)" },
    435: { time: "O(n log n)", space: "O(log n) for sorting" },
    452: { time: "O(n log n)", space: "O(log n) for sorting" },
    739: { time: "O(n)", space: "O(n)" },
    901: { time: "O(1) amortized per next call", space: "O(n) for unresolved prices" }
  };
  const teluguGuides = {
    1768: "రెండు పదాల్లోని అక్షరాలను ఒక్కొక్కటిగా మారుస్తూ కలపాలి. ఒక పదం ముందే అయిపోతే, మరో పదంలోని మిగిలిన అక్షరాలను చివర చేర్చాలి.",
    1071: "రెండు పదాలూ ఒకే చిన్న భాగాన్ని మళ్లీ మళ్లీ రాసి తయారయ్యాయా అని చూడాలి. కలిపిన క్రమం రెండువైపులా ఒకేలా ఉంటే, పొడవుల గరిష్ఠ సామాన్య భాగహారం సమాధానం పొడవును ఇస్తుంది.",
    1431: "ముందుగా ఎక్కువ క్యాండీలు ఉన్న పిల్లవాడిని కనుక్కోండి. ప్రతి పిల్లవాడికి అదనపు క్యాండీలు కలిపి, ఆ గరిష్ఠ సంఖ్యను చేరుతాడా అని చూడండి.",
    605: "పువ్వు పెట్టే చోటు ఖాళీగా ఉండాలి; దాని పక్కనున్న చోట్లలో కూడా పువ్వు ఉండకూడదు. సురక్షితమైన చోటు కనిపిస్తే అక్కడ పెట్టి, ఇంకా ఎన్ని కావాలో తగ్గించండి.",
    345: "అచ్చులను మాత్రమే తిప్పాలి; మిగతా అక్షరాలు తమ చోటే ఉండాలి. రెండు చివరల నుంచి అచ్చుల కోసం వెతికి, దొరికినప్పుడు వాటిని మార్చండి.",
    151: "వాక్యాన్ని పదాలుగా విడగొట్టి, పదాల క్రమాన్ని తిప్పాలి. చివరలో ప్రతి పదం మధ్య ఒక్క ఖాళీ మాత్రమే పెట్టాలి.",
    238: "ప్రతి స్థానానికి తన స్థానాన్ని మినహాయించి మిగతా సంఖ్యల గుణితం కావాలి. ఎడమవైపు గుణితాన్ని, కుడివైపు గుణితంతో కలపండి; భాగహారం అవసరం లేదు.",
    334: "పెరుగుతున్న క్రమంలో మూడు సంఖ్యలు ఉన్నాయా చూడాలి. ఇప్పటివరకు వచ్చిన చిన్న మొదటి సంఖ్య, దాని కంటే పెద్ద చిన్న రెండో సంఖ్య గుర్తుంచుకోండి; వాటికంటే పెద్ద సంఖ్య దొరికితే సమాధానం అవును.",
    443: "ఒకే అక్షరం వరుసగా ఎన్ని సార్లు వచ్చిందో లెక్కించాలి. ఆ అక్షరాన్ని, అవసరమైతే దాని సంఖ్యను, అదే జాబితాలో రాయాలి."
  };
  const teluguDryRuns = {
    1768: "మొదట a, తర్వాత p; తర్వాత b, తర్వాత q; చివరగా c, తర్వాత r. అందుకే సమాధానం 'apbqcr'.",
    1071: "'ABCABC'లో 'ABC' రెండు సార్లు, 'ABC'లో అదే భాగం ఒకసారి ఉంది. కాబట్టి పెద్దగా సరిపడే సాధారణ భాగం 'ABC'.",
    1431: "గరిష్ఠం 5. మొదటి పిల్లవాడికి 2 + 3 = 5 కాబట్టి true. మిగతా పిల్లలకు కూడా ఇదే పోలిక చేయాలి.",
    605: "మధ్యలోని ఖాళీ చోటుకు ఎడమ, కుడి రెండువైపులా ఖాళీ ఉంది. అక్కడ ఒక పువ్వు పెట్టవచ్చు; కావాల్సిన సంఖ్య 0 అవుతుంది.",
    345: "'hello'లో అచ్చులు e, o. వాటి స్థానాలు మార్చితే 'holle' వస్తుంది; మిగతా అక్షరాలు అలాగే ఉంటాయి.",
    151: "'the sky is blue'ను [the, sky, is, blue]గా విడగొట్టి, వెనుక నుంచి కలిపితే 'blue is sky the'.",
    238: "[1,2,3,4]లో index 1 కోసం ఎడమ గుణితం 1, కుడి గుణితం 3×4=12. కాబట్టి ఆ స్థానపు సమాధానం 12.",
    334: "[2,1,5,0,4,6]లో 0 చిన్న మొదటి విలువ, 4 రెండో విలువ, 6 వాటికంటే పెద్దది. అందువల్ల true.",
    443: "'a,a,b,b,c,c,c'లో వరుసలు aa, bb, ccc. వాటిని a2, b2, c3గా రాస్తే పొడవు 6."
  };
  const teluguExtraDryRuns = {
    1768: "మొదట a,p; తర్వాత b,q చేర్చండి. మొదటి పదం అయిపోయిన తర్వాత మిగిలిన rsను చివర చేర్చండి.",
    1071: "'ABABAB' మరియు 'ABAB' రెండూ 'AB'తో తయారవుతాయి. పొడవుల gcd 2 కాబట్టి సమాధానం 'AB'.",
    1431: "గరిష్ఠం 4. మొదటి పిల్లవాడు 4+1=5తో గరిష్ఠాన్ని చేరుతాడు. మిగతావారికి 1 కలిపినా 4 రాదు.",
    605: "index 2లో పువ్వు పెట్టడానికి రెండు పొరుగుచోట్లూ ఖాళీగా ఉన్నాయి. ఒక పువ్వు పెట్టగానే కావాల్సిన సంఖ్య పూర్తవుతుంది.",
    345: "'leetcode'లో అచ్చుల స్థానాలను రెండు చివరల నుంచి జతగా మార్చండి. హల్లులు తమ స్థానాల్లోనే ఉంటాయి.",
    151: "'a', 'good', 'example' అనే మూడు పదాలను వెనుక నుంచి కలిపి, మధ్యలో ఒక్క ఖాళీ మాత్రమే పెట్టండి.",
    238: "జాబితాలో 0 ఉన్నందున, ఇతర స్థానాల గుణితాలు 0. 0 ఉన్న స్థానానికి మిగతావి (-1)×1×(-3)×3 = 9.",
    334: "సంఖ్యలు తగ్గుతూనే ఉన్నాయి. అందువల్ల ముందున్న చిన్న సంఖ్య, మధ్య సంఖ్య, తర్వాతి పెద్ద సంఖ్యల క్రమం ఏర్పడదు.",
    443: "మూడు వరుస అక్షరాలు a3, తర్వాత b2, తర్వాత a2గా కుదుస్తాయి. మొత్తం రాసే అక్షరాలు 6."
  };
  const teluguLogic = {
    1768: "i అనే indexతో రెండు పదాలనూ చూడండి. ఆ index ఒక పదంలో ఉంటే దాని అక్షరాన్ని చేర్చండి; తర్వాత రెండో పదంలో ఉంటే దానిదీ చేర్చండి.",
    1071: "ముందుగా str1+str2 మరియు str2+str1 సమానమా చూడండి. సమానమైతే రెండు పొడవుల gcd తీసుకుని, అంత పొడవున్న prefixని సమాధానంగా ఇవ్వండి.",
    1431: "మొదట గరిష్ఠ క్యాండీల సంఖ్యను కనుక్కోండి. తర్వాత ప్రతి countకి extraCandies కలిపి, గరిష్ఠంతో పోల్చండి.",
    605: "ప్రతి ఖాళీ స్థానంలో ఎడమ, కుడి పొరుగువారిని చూడండి. రెండూ ఖాళీ అయితే అక్కడ నాటండి; ఇంకా కావాల్సిన సంఖ్యను తగ్గించండి.",
    345: "ఎడమ, కుడి pointersను string చివరల్లో పెట్టండి. అచ్చు దొరికే వరకు కదిలించి, రెండు అచ్చులు దొరికినప్పుడు మార్చండి.",
    151: "ఖాళీలను తొలగించి పదాలుగా విడగొట్టండి. పదాలను వెనుక నుంచి ముందుకు ఒక్క ఖాళీతో కలపండి.",
    238: "ఎడమ నుంచి వచ్చే productను answerలో రాయండి. తర్వాత కుడి నుంచి వచ్చే productతో దాన్ని గుణించండి.",
    334: "first, second అనే రెండు చిన్న విలువలను ఉంచండి. వాటికంటే పెద్ద సంఖ్య దొరికితే పెరుగుతున్న మూడు సంఖ్యలు ఉన్నాయి.",
    443: "read pointer ఒకే అక్షరాల వరుసను లెక్కిస్తుంది. write pointer ఆ అక్షరాన్ని, అవసరమైతే count అంకెలను, ముందుభాగంలో రాస్తుంది."
  };
  const teluguComplexityWhy = {
    1768: ["ప్రతి అక్షరాన్ని ఒక్కసారి చూస్తాం.", "ఫలిత అక్షరాలను కొత్తగా నిల్వ చేయాలి."],
    1071: ["రెండు strings ను ఒకసారి పోల్చి, gcd లెక్కిస్తాం.", "కలిపిన strings కోసం తాత్కాలిక స్థలం అవసరం."],
    1431: ["గరిష్ఠం కనుక్కోవడానికి, పిల్లలను పోల్చడానికి ఒక్కోసారి జాబితా చూస్తాం.", "ప్రతి పిల్లవాడికి true/false ఫలితం నిల్వ చేయాలి."],
    605: ["ప్రతి flowerbed స్థానాన్ని గరిష్ఠంగా ఒక్కసారి చూస్తాం.", "కొన్ని counters తప్ప అదనపు జాబితా అవసరం లేదు."],
    345: ["రెండు pointers అక్షరాల మీదుగా లోపలికి కదులుతాయి.", "మార్చగలిగే అక్షరాల array అవసరం."],
    151: ["అక్షరాలను పదాలుగా విడదీసి, ఒక్కసారి క్రమపరుస్తాం.", "పదాలు మరియు తిరిగిన ఫలితం నిల్వ అవుతాయి."],
    238: ["ఎడమ నుంచి, కుడి నుంచి ఒక్కోసారి scan చేస్తాం.", "Output array తప్ప helper arrays అవసరం లేదు."],
    334: ["ప్రతి సంఖ్యకు ఒక చిన్న update మాత్రమే చేస్తాం.", "రెండు విలువలే గుర్తుంచుకుంటాం."],
    443: ["ప్రతి అక్షరాన్ని read/write pointers తో పరిశీలిస్తాం.", "అదే arrayలో రాస్తాం; కొన్ని counters మాత్రమే వాడతాం."]
  };
  const patternTelugu = {
    "2D DP": "రెండు strings లేదా స్థానాల జంటల కోసం పట్టికలో చిన్న సమాధానాలను నిల్వ చేసి, వాటితో పెద్ద సమాధానాన్ని కనుగొనండి.",
    "Two pointers": "రెండు సూచికలను వాడి, ప్రతి దశలో కొంచెం ముందుకు కదిలించండి.",
    "String math": "పదాల పొడవులు, పునరావృతమయ్యే భాగాలను గణితంతో పోల్చండి.",
    "Array scan": "జాబితాను ఒకసారి పరిశీలించి, అవసరమైన గరిష్ఠం లేదా సమాచారాన్ని గుర్తుంచుకోండి.",
    "Greedy": "తర్వాతి దశను చెడగొట్టని సురక్షితమైన ఎంపికను తీసుకోండి.",
    "String processing": "మొదట వాక్యాన్ని పదాలుగా విడగొట్టి, తర్వాత వాటిని క్రమపరచండి.",
    "Prefix/suffix": "ప్రతి స్థానానికి ఎడమవైపు, కుడివైపు ఉన్న సమాచారాన్ని కలపండి.",
    "Fixed window": "నిర్దిష్ట పరిమాణం గల పరిధిని కదుపుతూ పాత లెక్కను సరిచేయండి.",
    "Variable window": "పరిధిని పెంచండి; నియమం తప్పితే ఎడమ వైపు నుంచి తగ్గించండి.",
    "Prefix sum": "ఇప్పటివరకు వచ్చిన మొత్తం మొత్తాన్ని గుర్తుంచుకోండి.",
    "Set": "ఇప్పటికే చూసిన ప్రత్యేక విలువలను ఒక సెట్‌లో ఉంచండి.",
    "Frequency map": "ప్రతి విలువ ఎన్నిసార్లు వచ్చిందో లెక్కించండి.",
    "Hashing": "విలువను mapలో ఉంచి, తర్వాత దాన్ని వేగంగా వెతకండి.",
    "Stack": "చివరగా వచ్చిన కానీ ఇంకా పరిష్కరించని అంశాన్ని ముందుగా చూడండి.",
    "Queue": "ముందుగా వచ్చిన అంశాన్ని ముందుగా పరిశీలించండి.",
    "Queue simulation": "వచ్చిన క్రమంలో అంశాలను queueలో ఉంచి, నియమం ప్రకారం ముందున్నదాన్ని తీసుకోండి.",
    "Slow/fast + reversal": "మధ్యను కనుగొని, రెండో భాగాన్ని తిప్పి, జతలుగా పోల్చండి.",
    "Slow/fast pointers": "ఒక pointerను వేగంగా, మరొకదాన్ని నెమ్మదిగా కదిపి మధ్య లేదా చక్రాన్ని కనుగొనండి.",
    "Pointer rearrangement": "కొత్త జాబితా చేయకుండా, nodes యొక్క linksను మార్చండి.",
    "Pointer reversal": "ప్రతి node యొక్క linkను వెనుక node వైపు మార్చండి.",
    "DFS recursion": "ఒక branchను పూర్తిగా చూసి, recursion ద్వారా తిరిగి వచ్చే సమాధానాలను కలపండి.",
    "DFS": "ఒక మార్గాన్ని పూర్తిగా చూసి, తర్వాత వెనక్కి వచ్చి మరో మార్గాన్ని చూడండి.",
    "DFS + graph": "ప్రతి node నుంచి దాని పొరుగువారిని DFSతో సందర్శించి అవసరమైన సమాచారాన్ని సేకరించండి.",
    "DFS + prefix sum": "మార్గంలో prefix sumను ఉంచి, అవసరమైన path sumలను లెక్కించండి.",
    "DFS components": "ప్రతి సందర్శించని node నుంచి DFS మొదలుపెట్టి, వేర్వేరు groupsను లెక్కించండి.",
    "DFS path state": "ప్రస్తుత nodeకి వచ్చే మార్గం నుంచి అవసరమైన stateను వెంట తీసుకెళ్లండి.",
    "DFS state": "ప్రతి childకి చిన్న stateను పంపి, తిరిగి వచ్చినప్పుడు సమాధానాన్ని నవీకరించండి.",
    "BFS": "ముందుగా దగ్గరలో ఉన్న స్థానాలను పరిశీలించండి.",
    "BFS shortest path": "ప్రారంభ స్థానం నుంచి level by levelగా వెతకండి; మొదట చేరిన మార్గమే అతి తక్కువ దూరం.",
    "Multi-source BFS": "అన్ని ప్రారంభ స్థానాలను ఒకేసారి queueలో పెట్టి, ఒకేసారి వ్యాప్తి చెందే ప్రక్రియను అనుకరించండి.",
    "Binary search": "సమాధానం ఎడమా కుడినా అని చూసి, వెతుకుతున్న పరిధిని సగం చేయండి.",
    "Binary search on answer": "ఒక సమాధానం సాధ్యమా అని పరీక్షించండి; సాధ్యమైతే చిన్నదాన్ని, కాకపోతే పెద్దదాన్ని వెతకండి.",
    "Backtracking": "ఒక ఎంపిక చేసి ముందుకు వెళ్లండి; అది సరిపోకపోతే వెనక్కి వచ్చి మరోదాన్ని ప్రయత్నించండి.",
    "DP": "చిన్న ప్రశ్నల సమాధానాలను దాచుకుని, వాటితో పెద్ద సమాధానాన్ని కట్టండి.",
    "DP / iteration": "ప్రతి దశలో ముందరి సమాధానాలను ఉపయోగించి, అదే లెక్కను మళ్లీ చేయకుండా ముందుకు వెళ్లండి.",
    "DP state recurrence": "ప్రస్తుత స్థితి విలువను కొన్ని ముందరి states నుంచి లెక్కించండి.",
    "DP states": "వేర్వేరు నిర్ణయాలకు అవసరమైన కొద్ది statesను మాత్రమే నిల్వ చేయండి.",
    "Bit DP": "ముందరి సంఖ్యలోని bitల లెక్కను ఉపయోగించి తర్వాతి సంఖ్యకు సమాధానం కనుగొనండి.",
    "Bitwise": "ప్రతి bit స్థానాన్ని విడిగా చూసి, సరిపోని bitలను సరిచేయండి.",
    "BST": "చిన్నవి ఎడమవైపు, పెద్దవి కుడివైపు ఉంటాయనే నియమంతో అవసరం లేని branchలను వదలండి.",
    "BST traversal": "ప్రస్తుత విలువతో పోల్చి, ఎడమ లేదా కుడి branchలో మాత్రమే వెతకండి.",
    "Graph traversal": "ప్రతి nodeను సందర్శించినట్టు గుర్తించి, దాని connectionsను అన్వేషించండి.",
    "Weighted graph": "ప్రతి connectionపై ఉన్న ratio లేదా weightను గుర్తుంచుకుని, మార్గంలో వాటిని కలపండి.",
    "Heap / selection": "heapలో అవసరమైన పెద్ద లేదా చిన్న candidateను వెంటనే తీసుకోండి.",
    "Heap + set": "తదుపరి చిన్న సంఖ్య కోసం heap, తిరిగి చేర్చిన సంఖ్యల కోసం set వాడండి.",
    "Heap + greedy": "ప్రతి దశలో ఉత్తమ candidateను heap నుంచి తీసుకుని greedy నిర్ణయం చేయండి.",
    "Two heaps": "రెండు వేర్వేరు సమూహాల ఉత్తమ candidateలను రెండు heapsలో నిర్వహించండి.",
    "Greedy intervals": "intervalలను ముగింపు సమయంతో క్రమపరచి, ఎక్కువ స్థలం మిగిలే ఎంపిక చేయండి.",
    "XOR": "ఒకే విలువల జంటలు తొలగిపోయేలా XOR లక్షణాన్ని వాడండి.",
    "Trie": "ఒకే మొదటి అక్షరాలు ఉన్న పదాలను కలిపి, అక్షరం అక్షరంగా వెతకండి.",
    "Trie / sorted search": "పదాలను క్రమపరచి లేదా trieలో ఉంచి, ఇచ్చిన prefixకి సరిపోయేవాటిని కనుగొనండి.",
    "Monotonic stack": "స్టాక్‌లో విలువలను క్రమంలో ఉంచి, తదుపరి పెద్ద లేదా చిన్న విలువను కనుగొనండి."
  };
  // ---- Complete Telugu explanations for every remaining problem ----
  // g = సమస్య అర్థం, d = dry run (దశలు), l = logic, t/s = complexity కారణం, m = గుర్తుంచుకునే చిట్కా
  const teluguMemory = {
    1768: "రెండు పదాల నుంచి ఒక్కొక్క అక్షరం → మిగిలినది చివర.",
    1071: "str1+str2 === str2+str1 అయితేనే సమాధానం; పొడవు = gcd.",
    1431: "ఒకసారి max, తర్వాత ప్రతి child: candies + extra >= max.",
    605: "ఖాళీ + ఎడమ ఖాళీ + కుడి ఖాళీ → నాటు, n తగ్గించు.",
    345: "రెండు చివరల pointers; రెండూ అచ్చులైతేనే swap.",
    151: "split → reverse → ఒక్క space తో join.",
    238: "ఎడమ product × కుడి product; division వద్దు.",
    334: "first, second చిన్నవిగా ఉంచు; వాటికంటే పెద్దది వస్తే true.",
    443: "read pointer group లెక్కిస్తుంది, write pointer అక్షరం + count రాస్తుంది."
  };
  const teluguMore = {
    283: {
      g: "Array లోని అన్ని 0 లను చివరకు పంపాలి. కానీ 0 కాని సంఖ్యలు తమ అసలు క్రమం (order) మార్చకూడదు. కొత్త array వాడకుండా అదే array లో మార్చాలి (in-place).",
      d: "write = 0 తో మొదలు.\n1) 0 → skip.\n2) 1 → nums[0] = 1, write = 1.\n3) 0 → skip.\n4) 3 → nums[1] = 3, write = 2.\n5) 12 → nums[2] = 12, write = 3.\nఇప్పుడు index 3, 4 ను 0 తో నింపండి → [1,3,12,0,0].",
      l: "1) write అనే pointer, తర్వాతి 0-కాని సంఖ్య ఎక్కడ రాయాలో చూపిస్తుంది.\n2) Array ని ఎడమ నుంచి కుడికి చదవండి; 0 కాని విలువ వస్తే nums[write] లో రాసి write++ చేయండి.\n3) చివరికి write నుంచి array చివరి వరకు 0 లు నింపండి.",
      t: "Array ని ఒకసారి చదివి, మిగిలిన భాగాన్ని ఒకసారి నింపుతాం.",
      s: "write అనే ఒక్క variable తప్ప అదనపు స్థలం లేదు.",
      m: "0 కానివి ముందుకు రాయి, మిగిలిన చోట్ల 0 నింపు."
    },
    392: {
      g: "s లోని అక్షరాలు అదే క్రమంలో t లో (మధ్యలో వేరే అక్షరాలు ఉన్నా సరే) కనిపిస్తాయా చూడాలి. అక్షరాలను తొలగించవచ్చు కానీ క్రమం మార్చకూడదు.",
      d: "i = 0 (s లో స్థానం). t = 'ahbgdc' ను చదువుదాం:\n1) 'a' = s[0] → i = 1.\n2) 'h' ≠ 'b' → ముందుకు.\n3) 'b' = s[1] → i = 2.\n4) 'g', 'd' ≠ 'c' → ముందుకు.\n5) 'c' = s[2] → i = 3.\ni = s.length అయింది → true.",
      l: "1) i ను s కోసం, j ను t కోసం పెట్టండి.\n2) t[j] === s[i] అయితే i++ (ఒక అక్షరం దొరికింది).\n3) ప్రతిసారి j++.\n4) చివరలో i === s.length అయితే true.",
      t: "t లోని ప్రతి అక్షరాన్ని ఒకసారి మాత్రమే చూస్తాం (m + n).",
      s: "రెండు pointers మాత్రమే వాడతాం.",
      m: "t ని scan చేస్తూ, match అయినప్పుడే s pointer కదుపు."
    },
    11: {
      g: "ప్రతి సంఖ్య ఒక గోడ ఎత్తు. రెండు గోడలను ఎంచుకుంటే వాటి మధ్య నీరు నిలుస్తుంది: area = (కుడి index − ఎడమ index) × రెండింటిలో చిన్న ఎత్తు. గరిష్ఠ area కనుక్కోవాలి.",
      d: "left = 0 (1), right = 8 (7): 8 × 1 = 8. ఎడమది చిన్నది → left++.\nleft = 1 (8), right = 8 (7): 7 × 7 = 49 ← best. కుడిది చిన్నది → right--.\nleft = 1 (8), right = 7 (3): 6 × 3 = 18. right--.\nleft = 1 (8), right = 6 (8): 5 × 8 = 40. ...\nఇలా pointers కలిసే వరకు కొనసాగిస్తే గరిష్ఠం 49.",
      l: "1) రెండు చివరల నుంచి మొదలుపెట్టండి (వెడల్పు గరిష్ఠం).\n2) ప్రస్తుత area లెక్కించి best ను update చేయండి.\n3) చిన్న గోడను లోపలికి కదపండి — ఎందుకంటే area ను పరిమితం చేసేది చిన్న గోడే; పెద్ద గోడను కదిపితే వెడల్పు తగ్గుతుంది కానీ ఎత్తు పెరగదు.\n4) left < right ఉన్నంత వరకు repeat.",
      t: "ప్రతి దశలో ఒక pointer లోపలికి కదులుతుంది, మొత్తం n దశలు.",
      s: "left, right, best మాత్రమే నిల్వ.",
      m: "వెడల్పు నుంచి మొదలు; చిన్న గోడను కదుపు."
    },
    1679: {
      g: "ఒక operation లో, మొత్తం k అయ్యే రెండు సంఖ్యలను array నుంచి తీసేయవచ్చు. ఒక్కో సంఖ్యను ఒక్కసారే వాడాలి. గరిష్ఠంగా ఎన్ని operations చేయవచ్చు?",
      d: "Sort: [1,2,3,4], k = 5.\n1) 1 + 4 = 5 → జత! count = 1, రెండు pointers లోపలికి.\n2) 2 + 3 = 5 → జత! count = 2.\nPointers కలిశాయి → సమాధానం 2.",
      l: "1) Array ని sort చేయండి.\n2) left = మొదట, right = చివర.\n3) sum === k → count++, రెండూ లోపలికి.\n4) sum < k → పెద్ద sum కావాలి → left++.\n5) sum > k → చిన్న sum కావాలి → right--.",
      t: "Sorting కు O(n log n); తర్వాత two-pointer scan O(n).",
      s: "Sorting కోసం O(log n) recursion stack; వేరే array లేదు.",
      m: "Sort చేసి, రెండు చివరల నుంచి k కోసం జతలు వెతుకు."
    },
    643: {
      g: "సరిగ్గా k వరుస సంఖ్యల (contiguous subarray) సగటు (average) గరిష్ఠంగా ఎంత? ప్రతి window ను మళ్లీ మొదటి నుంచి కూడకుండా, sliding window తో వేగంగా లెక్కించాలి.",
      d: "k = 4.\nమొదటి window [1,12,-5,-6] sum = 2.\nస్లైడ్ 1: 1 బయటకు, 50 లోపలికి → 2 − 1 + 50 = 51.\nస్లైడ్ 2: 12 బయటకు, 3 లోపలికి → 51 − 12 + 3 = 42.\nగరిష్ఠ sum = 51 → average = 51 / 4 = 12.75.",
      l: "1) మొదటి k సంఖ్యల sum లెక్కించండి.\n2) తర్వాత ప్రతి కొత్త సంఖ్యకు: sum += కొత్తది − window నుంచి బయటకు వెళ్లేది (nums[i − k]).\n3) గరిష్ఠ sum ను గుర్తుంచుకోండి.\n4) చివరలో maxSum / k ఇవ్వండి.",
      t: "ప్రతి సంఖ్య window లోకి ఒకసారి, బయటకు ఒకసారి మాత్రమే.",
      s: "sum, best అనే రెండు variables మాత్రమే.",
      m: "కొత్తది కలుపు, పాతది తీసేయి — మళ్లీ మొత్తం కూడవద్దు."
    },
    1456: {
      g: "String లో పొడవు k ఉన్న ఏ substring లో ఎక్కువ అచ్చులు (a, e, i, o, u) ఉన్నాయి? ఆ గరిష్ఠ అచ్చుల సంఖ్య ఇవ్వాలి.",
      d: "k = 3, s = 'abciiidef':\n'abc' → 1 (a)\n'bci' → 1\n'cii' → 2\n'iii' → 3 ← గరిష్ఠం\n'iid' → 2\n'ide' → 2\n'def' → 1\nసమాధానం 3.",
      l: "1) మొదటి k అక్షరాల్లో అచ్చుల count లెక్కించండి.\n2) Window ఒక స్థానం కదిలినప్పుడు: లోపలికి వచ్చే అక్షరం అచ్చు అయితే count++; బయటకు వెళ్లేది అచ్చు అయితే count--.\n3) best = max(best, count). count === k అయితే ముందే ఆపవచ్చు.",
      t: "String ని ఒకసారి స్లైడ్ చేస్తాం.",
      s: "ఒక counter, అచ్చుల చిన్న set మాత్రమే.",
      m: "Fixed window: లోపలికి వచ్చే అచ్చు +1, బయటకు వెళ్లే అచ్చు −1."
    },
    1004: {
      g: "Array లో 0 లు, 1 లు ఉన్నాయి. గరిష్ఠంగా k సున్నాలను 1 గా మార్చవచ్చు. అప్పుడు వరుసగా వచ్చే 1 ల గరిష్ఠ పొడవు ఎంత? అంటే — గరిష్ఠంగా k సున్నాలు ఉండే అతి పొడవైన window.",
      d: "k = 2, nums = [1,1,0,0,1,1,1,0]:\nright = 0..1 → zeros = 0, పొడవు 2.\nright = 2, 3 → zeros = 2 (ఇంకా సరే), పొడవు 4.\nright = 4, 5, 6 → zeros = 2, పొడవు 7 (index 0..6) ← best.\nright = 7 → zeros = 3 > 2 → ఎడమ నుంచి కుదించాలి: index 0, 1 (1 లు), index 2 (0) తీసేస్తే zeros = 2; window 3..7 పొడవు 5.\nసమాధానం 7.",
      l: "1) right తో window ని పెంచండి; 0 వస్తే zeros++.\n2) zeros > k అయితే, zeros ≤ k అయ్యే వరకు left ను కదపండి (బయటకు వెళ్లేది 0 అయితే zeros--).\n3) ప్రతి దశలో best = max(best, right − left + 1).",
      t: "left, right రెండూ array మీదుగా ఒక్కసారే ముందుకు కదులుతాయి.",
      s: "left, zeros, best మాత్రమే.",
      m: "Window లో zeros ≤ k ఉంచు; ఎక్కువైతే ఎడమ నుంచి కుదించు."
    },
    1493: {
      g: "ఒక element ను తప్పనిసరిగా తొలగించాలి. తొలగించిన తర్వాత వరుసగా ఉండే 1 ల గరిష్ఠ పొడవు ఎంత? అంటే గరిష్ఠంగా ఒక్క 0 ఉండే పొడవైన window, దాని పొడవు నుంచి 1 తీసివేయాలి.",
      d: "nums = [1,1,0,1]:\nright = 0, 1 → zeros 0, window − 1 = 1.\nright = 2 (0) → zeros 1, window [1,1,0] → 3 − 1 = 2.\nright = 3 (1) → zeros 1, window [1,1,0,1] → 4 − 1 = 3 ← best.\n0 ను తొలగిస్తే [1,1,1] → సమాధానం 3.",
      l: "1) 1004 లాగే sliding window, కానీ k = 1.\n2) zeros > 1 అయితే left ను కదపండి.\n3) best = max(best, right − left) — ఇక్కడ +1 లేదు, ఎందుకంటే ఒక element తప్పనిసరిగా తొలగించాలి.\nఅన్నీ 1 లు ఉన్నా ఒకటి తొలగించాలి కాబట్టి n − 1 వస్తుంది.",
      t: "ప్రతి index ఒకసారి లోపలికి, ఒకసారి బయటకు.",
      s: "కొన్ని counters మాత్రమే.",
      m: "ఒక్క 0 మాత్రమే ఉండే window; పొడవు − 1."
    },
    1732: {
      g: "సైకిల్ ప్రయాణం ఎత్తు 0 వద్ద మొదలవుతుంది. gain[i] అంటే తర్వాతి పాయింట్ కు ఎత్తు ఎంత మారిందో. ప్రయాణంలో చేరిన అత్యధిక ఎత్తు ఎంత?",
      d: "మొదలు ఎత్తు 0, best = 0.\n−5 → 0 − 5 = −5.\n+1 → −4.\n+5 → 1 ← best = 1.\n+0 → 1.\n−7 → −6.\nసమాధానం 1.",
      l: "1) altitude = 0, best = 0 తో మొదలుపెట్టండి (మొదటి పాయింట్ కూడా లెక్కలోకి వస్తుంది).\n2) ప్రతి gain ను altitude కు కలపండి (running/prefix sum).\n3) best = max(best, altitude).",
      t: "gain array ని ఒకసారి చూస్తాం.",
      s: "altitude, best మాత్రమే.",
      m: "Running sum, 0 నుంచి మొదలు, max గుర్తుంచుకో."
    },
    724: {
      g: "ఒక index ను pivot అంటారు — దాని ఎడమవైపు సంఖ్యల మొత్తం = కుడివైపు సంఖ్యల మొత్తం అయితే (ఆ index విలువ రెండింటిలోనూ కలపరు). అతి ఎడమ pivot index ఇవ్వాలి; లేకపోతే −1.",
      d: "total = 1+7+3+6+5+6 = 28.\ni = 0: left = 0, right = 28 − 0 − 1 = 27 ✗\ni = 1: left = 1, right = 28 − 1 − 7 = 20 ✗\ni = 2: left = 8, right = 28 − 8 − 3 = 17 ✗\ni = 3: left = 11, right = 28 − 11 − 6 = 11 ✓\nసమాధానం 3.",
      l: "1) మొత్తం sum (total) ముందే లెక్కించండి.\n2) leftSum = 0 తో ప్రతి index i కు: right = total − leftSum − nums[i].\n3) leftSum === right అయితే i ఇవ్వండి.\n4) లేకపోతే leftSum += nums[i].",
      t: "total కోసం ఒక pass, pivot కోసం మరో pass.",
      s: "total, leftSum మాత్రమే.",
      m: "right = total − left − current; left === right అయితే pivot."
    },
    2215: {
      g: "రెండు arrays ఇచ్చారు. [nums1 లో ఉండి nums2 లో లేని ప్రత్యేక సంఖ్యలు, nums2 లో ఉండి nums1 లో లేని ప్రత్యేక సంఖ్యలు] అనే రెండు జాబితాలు ఇవ్వాలి. పునరావృతం (duplicates) ఉండకూడదు.",
      d: "set1 = {1,2,3}, set2 = {2,4,6}.\nset1 లో: 1 → set2 లో లేదు ✓, 2 → ఉంది ✗, 3 → లేదు ✓ → [1,3].\nset2 లో: 2 → set1 లో ఉంది ✗, 4 ✓, 6 ✓ → [4,6].\nసమాధానం [[1,3],[4,6]].",
      l: "1) రెండు arrays ను Sets గా మార్చండి (duplicates పోతాయి).\n2) set1 లోని ప్రతి విలువకు set2.has() తో O(1) లో చూడండి.\n3) set2 కు కూడా అదే చేయండి.",
      t: "Sets తయారీ, membership checks అన్నీ సగటున O(1) ప్రతి element కు.",
      s: "రెండు sets మరియు output.",
      m: "Set గా మార్చి, 'అవతలి set లో లేనివి' తీసుకో."
    },
    1207: {
      g: "ప్రతి సంఖ్య array లో ఎన్నిసార్లు వచ్చిందో (frequency) లెక్కించాలి. ఆ frequencies అన్నీ వేర్వేరుగా ఉంటే true, ఏ రెండు సంఖ్యలకైనా ఒకే count ఉంటే false.",
      d: "arr = [1,2,2,1,1,3]:\nCount: 1 → 3 సార్లు, 2 → 2 సార్లు, 3 → 1 సారి.\nCounts = {3, 2, 1} — అన్నీ వేర్వేరు → true.",
      l: "1) Map లో ప్రతి విలువ count లెక్కించండి.\n2) Counts ను ఒక Set లో పెట్టండి.\n3) Set size === Map size అయితే counts అన్నీ unique → true.",
      t: "Array ని ఒకసారి లెక్కిస్తాం, counts ని ఒకసారి చూస్తాం.",
      s: "Frequency map, counts set.",
      m: "Count map → counts ని set లో పెట్టు → sizes సమానమా?"
    },
    1657: {
      g: "రెండు operations అనుమతి: (1) ఏ రెండు అక్షరాల స్థానాలైనా మార్చవచ్చు, (2) రెండు ఉన్న అక్షరాలను పూర్తిగా ఒకదానితో ఒకటి మార్చవచ్చు (అన్ని a లు b గా, అన్ని b లు a గా). word1 ను word2 గా మార్చగలిగితే అవి 'close'.",
      d: "word1 = 'abc', word2 = 'bca'.\nపొడవులు సమానం (3).\nఅక్షరాల set: {a,b,c} = {a,b,c} ✓.\nFrequencies: word1 → [1,1,1], word2 → [1,1,1]; sort చేసి పోల్చితే సమానం ✓.\nసమాధానం true (స్థానాలు మారిస్తే చాలు).",
      l: "1) పొడవులు వేరైతే false.\n2) రెండు పదాల్లో ఒకే అక్షరాల set ఉండాలి — operation 2 కొత్త అక్షరాన్ని సృష్టించలేదు.\n3) Frequency విలువలను sort చేసి పోల్చండి — operation 2 counts ని అక్షరాల మధ్య మార్చగలదు, కానీ counts యొక్క multiset మారదు.\n4) రెండూ సరిపోతే true.",
      t: "రెండు పదాలను ఒకసారి లెక్కిస్తాం; 26 counts sort చేయడం స్థిరం.",
      s: "గరిష్ఠంగా 26 అక్షరాల maps — స్థిర స్థలం.",
      m: "ఒకే అక్షరాలు + ఒకే count-multiset = close."
    },
    2352: {
      g: "n × n grid లో, ఒక row మరియు ఒక column సరిగ్గా ఒకే విలువలు ఒకే క్రమంలో కలిగి ఉంటే అది ఒక జత. అలాంటి (row, column) జతలు ఎన్ని?",
      d: "Rows: [3,2,1], [1,7,6], [2,7,7].\nColumns: col0 = [3,1,2], col1 = [2,7,7], col2 = [1,6,7].\ncol1 = [2,7,7] అనేది row2 తో సరిపోతుంది → 1 జత.\nమిగతా columns ఏ row తోనూ సరిపోవు → సమాధానం 1.",
      l: "1) ప్రతి row ను ఒక string key గా మార్చి (ఉదా. \"2,7,7\") map లో count పెంచండి.\n2) ప్రతి column ను అదే విధంగా key గా మార్చండి.\n3) map లో ఆ key ఎన్నిసార్లు ఉందో అది pairs కు కలపండి (ఒకే row రెండుసార్లు ఉంటే రెండు జతలు).",
      t: "n rows + n columns, ప్రతి key తయారీకి n → O(n²).",
      s: "n row keys, ప్రతిదీ n పొడవు → O(n²).",
      m: "Rows ను hash చేసి లెక్కించు; columns తో lookup."
    },
    2390: {
      g: "String లో ప్రతి '*' తన ఎడమవైపు ఉన్న దగ్గరి (ఇంకా తొలగించని) అక్షరాన్ని మరియు తనను తాను తొలగిస్తుంది. అన్ని stars తొలగించిన తర్వాత మిగిలిన string ఇవ్వాలి.",
      d: "s = 'leet**cod*e', stack:\nl → [l]\ne → [l,e]\ne → [l,e,e]\nt → [l,e,e,t]\n* → t తొలగింపు → [l,e,e]\n* → e తొలగింపు → [l,e]\nc,o,d → [l,e,c,o,d]\n* → d తొలగింపు → [l,e,c,o]\ne → [l,e,c,o,e]\nసమాధానం 'lecoe'.",
      l: "1) ఖాళీ stack తీసుకోండి.\n2) అక్షరం వస్తే push.\n3) '*' వస్తే pop (చివరగా చేర్చిన అక్షరం పోతుంది — అదే దగ్గరి ఎడమ అక్షరం).\n4) చివరలో stack ను join చేయండి.",
      t: "ప్రతి అక్షరం గరిష్ఠంగా ఒకసారి push, ఒకసారి pop.",
      s: "Stack గరిష్ఠంగా n అక్షరాలు.",
      m: "అక్షరం → push, '*' → pop."
    },
    735: {
      g: "ప్రతి సంఖ్య ఒక గ్రహశకలం (asteroid): పరిమాణం = absolute value, గుర్తు దిశ (+ కుడి, − ఎడమ). కుడికి వెళ్లేది తర్వాత ఎడమకు వచ్చేదాన్ని ఢీకొంటుంది. చిన్నది నాశనమవుతుంది; సమానమైతే రెండూ నాశనం. చివరకు మిగిలేవి ఏవి?",
      d: "asteroids = [5,10,−5]:\n5 → stack [5].\n10 → stack [5,10] (రెండూ కుడికి, ఢీ లేదు).\n−5 → ఎడమకు వస్తుంది; top 10 కుడికి → ఢీ! 10 > 5 కాబట్టి −5 నాశనం.\nసమాధానం [5,10].",
      l: "1) Stack లో బతికి ఉన్న asteroids ఉంచండి.\n2) ప్రస్తుతది negative మరియు top positive అయితేనే ఢీ.\n3) top చిన్నది → pop చేసి మళ్లీ పోల్చండి; సమానం → pop, ప్రస్తుతది కూడా నాశనం; top పెద్దది → ప్రస్తుతది నాశనం.\n4) ప్రస్తుతది బతికి ఉంటే push.",
      t: "ప్రతి asteroid ఒకసారి push, గరిష్ఠంగా ఒకసారి pop.",
      s: "Stack లో గరిష్ఠంగా n asteroids.",
      m: "→ ←  మాత్రమే ఢీ; stack top తో పోల్చు."
    },
    394: {
      g: "k[encoded] అంటే brackets లోపలి string ను k సార్లు పునరావృతం చేయాలి. Brackets లోపల మళ్లీ brackets (nested) ఉండవచ్చు. పూర్తిగా decode చేసిన string ఇవ్వాలి.",
      d: "s = '3[a2[c]]':\n'3' → number = 3.\n'[' → counts = [3], prefixes = [''], current = ''.\n'a' → current = 'a'.\n'2' → number = 2.\n'[' → counts = [3,2], prefixes = ['','a'], current = ''.\n'c' → current = 'c'.\n']' → current = 'a' + 'c'×2 = 'acc'.\n']' → current = '' + 'acc'×3 = 'accaccacc'.\nసమాధానం 'accaccacc'.",
      l: "1) రెండు stacks: counts (పునరావృత సంఖ్యలు), prefixes ('[' కు ముందున్న string).\n2) అంకె → number = number × 10 + అంకె (రెండు అంకెల సంఖ్యలు కూడా పని చేస్తాయి).\n3) '[' → number, current ను push చేసి రెండింటినీ reset.\n4) ']' → current = prefixes.pop() + current.repeat(counts.pop()).\n5) అక్షరం → current కు కలపండి.",
      t: "Input ఒకసారి చదువుతాం; output పొడవు k కూడా తయారు చేయాలి → O(n + k).",
      s: "Stacks మరియు decode అయిన output.",
      m: "'[' వద్ద save, ']' వద్ద repeat చేసి ముందుదానికి అతికించు."
    },
    933: {
      g: "ping(t) వచ్చినప్పుడు, [t − 3000, t] సమయ పరిధిలో వచ్చిన requests ఎన్ని (ఇప్పటిదానితో కలిపి) అని చెప్పాలి. t ఎప్పుడూ పెరుగుతూనే ఉంటుంది.",
      d: "ping(1) → queue [1] → 1.\nping(100) → [1,100] → 2.\nping(3001) → పరిధి [1,3001]; అన్నీ లోపలే → [1,100,3001] → 3.\nping(3002) → పరిధి [2,3002]; 1 పాతది, తొలగించు → [100,3001,3002] → 3.",
      l: "1) Times ను queue లో చేర్చండి.\n2) ముందున్నది t − 3000 కంటే చిన్నదైతే తొలగించండి (head++).\n3) Queue లో మిగిలినవాటి సంఖ్యే సమాధానం.\nt పెరుగుతూనే ఉంటుంది కాబట్టి పాతవి ఎప్పుడూ ముందే ఉంటాయి — queue సరిపోతుంది.",
      t: "ప్రతి time ఒకసారి చేరుతుంది, ఒకసారి తొలగుతుంది → amortized O(1).",
      s: "3000 ms window లోని calls మాత్రమే.",
      m: "వెనుక చేర్చు, ముందు నుంచి పాతవి తీసేయి."
    },
    649: {
      g: "Senate లో R (Radiant), D (Dire) సభ్యులు వరుసలో ఉంటారు. ప్రతి round లో ప్రతి సభ్యుడు ఒక ప్రత్యర్థిని ban చేయవచ్చు. ఒకే పార్టీ మాత్రమే మిగిలితే ఆ పార్టీ గెలుస్తుంది. అందరూ తెలివిగా ఆడితే ఎవరు గెలుస్తారు?",
      d: "senate = 'RDD', n = 3. radiant = [0], dire = [1,2].\nRound: R(0) vs D(1) → 0 < 1, R ముందు వస్తాడు → D(1) ban; R తర్వాతి round కు 0 + 3 = 3 తో చేరుతాడు.\nతర్వాత: R(3) vs D(2) → 2 < 3, D ముందు → R ban; D 2 + 3 = 5 తో చేరుతాడు.\nRadiant queue ఖాళీ → సమాధానం 'Dire'.",
      l: "1) R indices ఒక queue లో, D indices మరో queue లో.\n2) రెండింటి ముందున్నవాటిని తీయండి; చిన్న index ఉన్నవాడు ముందు ఓటు వేసి ప్రత్యర్థిని ban చేస్తాడు.\n3) గెలిచినవాడు index + n తో తన queue చివర చేరుతాడు (తర్వాతి round).\n4) ఒక queue ఖాళీ అయితే మరో పార్టీ గెలుస్తుంది.\nGreedy: తర్వాత ఓటు వేయబోయే దగ్గరి ప్రత్యర్థిని ban చేయడం ఉత్తమం.",
      t: "ప్రతి పోలికలో ఒక senator శాశ్వతంగా పోతాడు.",
      s: "రెండు queues.",
      m: "చిన్న index గెలుస్తాడు, +n తో మళ్లీ queue లోకి."
    },
    2095: {
      g: "Linked list యొక్క మధ్య node ను (index ⌊n/2⌋, 0 నుంచి లెక్క) తొలగించాలి. ఒక్క node మాత్రమే ఉంటే ఖాళీ list ఇవ్వాలి.",
      d: "1 → 3 → 4 → 7 → 1 → 2, n = 6, మధ్య index = 3 (విలువ 7).\nslow, fast రెండూ head వద్ద:\nదశ 1: slow = 3, fast = 4.\nదశ 2: slow = 4, fast = 1.\nదశ 3: previous = 4, slow = 7, fast = null → ఆగు.\nprevious.next = slow.next → 4 ను నేరుగా 1 కు కలుపు.\nసమాధానం 1 → 3 → 4 → 1 → 2.",
      l: "1) slow ఒక అడుగు, fast రెండు అడుగులు కదులుతాయి.\n2) fast చివరకు చేరినప్పుడు slow మధ్యలో ఉంటుంది.\n3) slow కు ముందున్న previous ను గుర్తుంచుకోండి.\n4) previous.next = slow.next — మధ్య node ను దాటించేస్తాం.",
      t: "List ను ఒకసారి నడుస్తాం.",
      s: "మూడు pointers మాత్రమే.",
      m: "Fast రెండింతలు; slow మధ్యలో; ముందున్నదాన్ని దాటించు."
    },
    328: {
      g: "Linked list లో బేసి స్థానాల (1వ, 3వ, 5వ...) nodes అన్నీ ముందు, తర్వాత సరి స్థానాల nodes రావాలి. ఇక్కడ విలువలు కాదు, స్థానాలు ముఖ్యం. ప్రతి గుంపులో అసలు క్రమం అలాగే ఉండాలి.",
      d: "1 → 2 → 3 → 4 → 5:\nodd = 1, even = 2, evenHead = 2.\nodd.next = 3, odd = 3; even.next = 4, even = 4.\nodd.next = 5, odd = 5; even.next = null.\nOdd గొలుసు: 1 → 3 → 5, Even గొలుసు: 2 → 4.\nodd.next = evenHead → 1 → 3 → 5 → 2 → 4.",
      l: "1) odd = head, even = head.next, evenHead = even (తర్వాత అతికించడానికి).\n2) even && even.next ఉన్నంత వరకు: odd.next = even.next; odd ముందుకు; even.next = odd.next; even ముందుకు.\n3) చివరలో odd.next = evenHead.",
      t: "ప్రతి node ఒకసారి మాత్రమే.",
      s: "కొత్త nodes లేవు; links మాత్రమే మారుస్తాం.",
      m: "రెండు గొలుసులు అల్లు, చివర odd → evenHead."
    },
    206: {
      g: "Singly linked list ని తిప్పాలి: ప్రతి node యొక్క next pointer వెనుక node వైపు చూపాలి. కొత్త head = పాత చివరి node.",
      d: "1 → 2 → 3 → 4 → 5, prev = null, curr = 1:\ncurr 1: next = 2, 1.next = null, prev = 1.\ncurr 2: 2.next = 1, prev = 2.\ncurr 3: 3.next = 2, prev = 3.\ncurr 4, 5: అలాగే.\ncurr = null → prev = 5 కొత్త head: 5 → 4 → 3 → 2 → 1.",
      l: "1) prev = null, curr = head.\n2) ప్రతి దశ: next = curr.next (save) → curr.next = prev (తిప్పు) → prev = curr → curr = next.\n3) curr null అయినప్పుడు prev ఇవ్వండి.\nnext ను ముందే save చేయకపోతే మిగతా list పోతుంది — ఇదే ముఖ్యమైన జాగ్రత్త.",
      t: "ప్రతి node ఒకసారి.",
      s: "prev, curr, next అనే మూడు pointers.",
      m: "Save next → reverse → move prev → move curr."
    },
    2130: {
      g: "సరి పొడవు n ఉన్న list లో, i వ node యొక్క twin = (n − 1 − i) వ node. Twin sum = రెండింటి విలువల మొత్తం. గరిష్ఠ twin sum ఇవ్వాలి.",
      d: "1 → 2 → 3 → 4:\nslow/fast తో మధ్య కనుక్కోండి → slow = 3.\nరెండో సగం 3 → 4 ను తిప్పండి → 4 → 3.\nజతలు: (1, 4) = 5, (2, 3) = 5.\nసమాధానం 5.",
      l: "1) slow/fast తో రెండో సగం మొదలు కనుక్కోండి.\n2) రెండో సగాన్ని reverse చేయండి.\n3) ఒక pointer head నుంచి, మరొకటి reverse చేసిన సగం నుంచి కలిసి నడుస్తూ sums పోల్చండి.\nArray లోకి copy చేస్తే O(n) స్థలం; ఈ విధానంలో O(1).",
      t: "మధ్య కనుక్కోవడం, reverse, పోలిక — మూడు linear passes.",
      s: "List లోనే links మారుస్తాం; కొన్ని pointers మాత్రమే.",
      m: "మధ్య → రెండో సగం reverse → జతలుగా కూడు."
    },
    104: {
      g: "Binary tree యొక్క గరిష్ఠ లోతు (depth) = root నుంచి అతి దూరపు leaf వరకు ఉన్న nodes సంఖ్య.",
      d: "Tree: 3 → (9, 20), 20 → (15, 7).\ndepth(9) = 1 (children లేవు).\ndepth(15) = 1, depth(7) = 1 → depth(20) = 1 + max(1,1) = 2.\ndepth(3) = 1 + max(1, 2) = 3.\nసమాధానం 3.",
      l: "1) Base case: node null అయితే 0.\n2) ఎడమ subtree లోతు, కుడి subtree లోతు recursion తో తెచ్చుకోండి.\n3) 1 + max(left, right) ఇవ్వండి.\nBFS తో levels లెక్కించినా ఇదే సమాధానం వస్తుంది.",
      t: "ప్రతి node ను ఒకసారి సందర్శిస్తాం.",
      s: "Recursion stack లోతు = tree ఎత్తు h.",
      m: "Depth = 1 + max(left depth, right depth)."
    },
    872: {
      g: "రెండు binary trees యొక్క leaves (children లేని nodes) ను ఎడమ నుంచి కుడికి క్రమంలో రాస్తే వచ్చే sequence ఒకేలా ఉంటే, అవి leaf-similar trees.",
      d: "Tree1 leaves ను DFS (ఎడమ ముందు) తో సేకరిస్తే [6,7,4,9,8].\nTree2 leaves కూడా [6,7,4,9,8].\nరెండు arrays ఒకే పొడవు, ఒకే విలువలు ఒకే క్రమంలో → true.\nఒక్క విలువ మారినా లేదా క్రమం మారినా false.",
      l: "1) DFS helper: node null అయితే return; leaf అయితే దాని విలువను list లో చేర్చండి.\n2) ముందు ఎడమ, తర్వాత కుడి — అప్పుడే ఎడమ నుంచి కుడి క్రమం వస్తుంది.\n3) రెండు trees కు leaves సేకరించి, arrays ను పోల్చండి.",
      t: "రెండు trees లోని ప్రతి node ఒకసారి (n + m).",
      s: "Leaf sequences మరియు recursion stack.",
      m: "ఎడమ-మొదట DFS తో leaves సేకరించి పోల్చు."
    },
    1448: {
      g: "Root నుంచి ఒక node X వరకు ఉన్న మార్గంలో, X కంటే పెద్ద విలువ ఏదీ లేకపోతే X 'good' node. అంటే X విలువ ≥ ఆ మార్గంలోని గరిష్ఠం. ఎన్ని good nodes ఉన్నాయి?",
      d: "Tree: root 3, children 1 మరియు 4.\n3: మార్గంలో max = −∞ → 3 ≥ −∞ → good (1). కొత్త max = 3.\n1: max 3, 1 < 3 → good కాదు.\n4: max 3, 4 ≥ 3 → good (2).\nసమాధానం 2.",
      l: "1) DFS లో ప్రతి node కు 'ఇప్పటివరకు మార్గంలో గరిష్ఠం' పంపండి.\n2) node.val ≥ maxOnPath అయితే count + 1.\n3) children కు max(maxOnPath, node.val) పంపండి.\n4) ఎడమ + కుడి counts కలిపి ఇవ్వండి.",
      t: "ప్రతి node ఒకసారి.",
      s: "Recursion stack లోతు h.",
      m: "Path max ను కిందకు తీసుకెళ్లు; val ≥ max అయితే good."
    },
    437: {
      g: "Tree లో, పై నుంచి కిందకు (parent → child దిశలో) వెళ్లే ఏ మార్గంలోనైనా విలువల మొత్తం targetSum అయితే దాన్ని లెక్కించాలి. మార్గం root వద్ద మొదలవ్వాల్సిన అవసరం లేదు, leaf వద్ద ముగియాల్సిన అవసరం లేదు.",
      d: "Tree [10,5,−3,3,2,null,11,3,−2,null,1], target 8.\nPrefix sums (root నుంచి): 10 → 15 (5) → 18 (3): 18 − 8 = 10 map లో ఉంది → మార్గం 5→3 ✓.\n10 → 15 → 17 (2) → 18 (1): 18 − 8 = 10 ఉంది → మార్గం 5→2→1 ✓.\n10 → 7 (−3) → 18 (11): 18 − 8 = 10 ఉంది → మార్గం −3→11 ✓.\nసమాధానం 3.",
      l: "1) Map లో 'ఇప్పటివరకు వచ్చిన prefix sums ఎన్నిసార్లు' ఉంచండి; మొదట {0: 1}.\n2) ప్రతి node వద్ద sum += node.val.\n3) map[sum − target] ఎన్ని ఉంటే, అన్ని మార్గాలు ఇక్కడ ముగుస్తాయి.\n4) sum ను map లో చేర్చి children కు వెళ్లండి.\n5) తిరిగి వచ్చేటప్పుడు sum count ను తగ్గించండి (backtrack) — వేరే branch కు ఈ మార్గం చెందదు.",
      t: "ప్రతి node వద్ద O(1) map పని.",
      s: "ప్రస్తుత మార్గంలోని prefix sums మాత్రమే map లో → O(h).",
      m: "Subarray sum = k లాగే: curr − target ఎన్నిసార్లు చూశాం?"
    },
    1372: {
      g: "ZigZag మార్గం: ఒక node నుంచి మొదలుపెట్టి ఎడమ, కుడి, ఎడమ... అని దిశ మారుస్తూ కిందకు వెళ్లాలి. మార్గం పొడవు = edges సంఖ్య. Tree లో అతి పొడవైన zigzag ఎంత?",
      d: "Tree: 1 యొక్క ఎడమ child 2, 2 యొక్క కుడి child 3.\n3 వద్ద: goLeft = 0, goRight = 0.\n2 వద్ద: కుడికి వెళ్తే, 3 నుంచి ఎడమకు కొనసాగాలి → goRight = 0 + 1 = 1.\n1 వద్ద: ఎడమకు వెళ్తే, 2 నుంచి కుడికి కొనసాగాలి → goLeft = 1 + 1 = 2.\nసమాధానం 2 (1 → 2 → 3).",
      l: "1) ప్రతి node కు రెండు విలువలు: [ఎడమకు మొదలయ్యే zigzag పొడవు, కుడికి మొదలయ్యే పొడవు].\n2) goLeft = (ఎడమ child యొక్క goRight) + 1 — ఎడమకు వెళ్లాక తర్వాత కుడికి వెళ్లాలి.\n3) goRight = (కుడి child యొక్క goLeft) + 1.\n4) null child కు −1 ఇస్తే, +1 తర్వాత 0 అవుతుంది.\n5) ప్రతి node వద్ద best ను update చేయండి.",
      t: "ప్రతి node ఒకసారి.",
      s: "Recursion stack లోతు h.",
      m: "ఎడమకు వెళ్తే child నుంచి కుడి పొడవు + 1, వ్యతిరేకంగా కూడా."
    },
    236: {
      g: "Binary tree లో p, q అనే రెండు nodes ఇచ్చారు. రెండింటికీ ancestor అయ్యే అతి లోతైన (కిందున్న) node — Lowest Common Ancestor (LCA). ఒక node తనకు తానే ancestor కావచ్చు.",
      d: "Tree: 3 యొక్క ఎడమ 5, కుడి 1. p = 5, q = 1.\n3 వద్ద: ఎడమ వైపు వెతికితే 5 దొరుకుతుంది → left = 5.\nకుడి వైపు వెతికితే 1 దొరుకుతుంది → right = 1.\nరెండు వైపులా దొరికాయి → 3 నే LCA.\nసమాధానం 3.",
      l: "1) root null, p లేదా q అయితే root ను return చేయండి.\n2) ఎడమ, కుడి subtrees లో recursion.\n3) రెండు వైపులా non-null వస్తే — p ఒక వైపు, q మరో వైపు → ప్రస్తుత node LCA.\n4) లేకపోతే non-null వచ్చిన వైపునే పైకి పంపండి.",
      t: "గరిష్ఠంగా ప్రతి node ను ఒకసారి.",
      s: "Recursion stack లోతు h.",
      m: "రెండు వైపులా దొరికితే నేనే LCA; లేకపోతే దొరికినదాన్ని పైకి పంపు."
    },
    199: {
      g: "Tree కు కుడివైపున నిలబడి చూస్తే, ప్రతి level లో కనిపించే (అత్యంత కుడి) node విలువలను పై నుంచి కిందకు ఇవ్వాలి.",
      d: "Tree [1,2,3,null,5,null,4]:\nLevel 0: [1] → చివరిది 1.\nLevel 1: [2,3] → చివరిది 3.\nLevel 2: [5,4] → చివరిది 4.\nసమాధానం [1,3,4]. (ఎడమ branch లోని 5 కుడి నుంచి కనిపించదు, ఎందుకంటే అదే level లో 4 ఉంది.)",
      l: "1) BFS (level order) queue తో.\n2) ప్రతి level మొదట queue size చూసి, అన్ని nodes ను process చేయండి.\n3) ఆ level లో చివరి node విలువను answer లో చేర్చండి.\n4) children ను ఎడమ, తర్వాత కుడి క్రమంలో queue లో పెట్టండి.",
      t: "ప్రతి node ఒకసారి queue లోకి, బయటకు.",
      s: "Queue లో గరిష్ఠంగా ఒక level వెడల్పు w.",
      m: "ప్రతి level లో చివరి node."
    },
    1161: {
      g: "Root level 1, దాని children level 2... ఇలా. ప్రతి level లోని విలువల మొత్తం లెక్కించి, గరిష్ఠ మొత్తం ఉన్న అతి చిన్న level సంఖ్య ఇవ్వాలి.",
      d: "Tree [1,7,0,7,−8]:\nLevel 1: 1 → sum 1.\nLevel 2: 7 + 0 = 7.\nLevel 3: 7 + (−8) = −1.\nగరిష్ఠం 7, level 2 వద్ద → సమాధానం 2.",
      l: "1) BFS తో level by level వెళ్లండి.\n2) ప్రతి level sum లెక్కించండి.\n3) sum > best అయితే మాత్రమే (సమానమైతే కాదు) best, bestLevel update — అప్పుడే అతి చిన్న level వస్తుంది.\n4) Values negative కావచ్చు కాబట్టి best = −∞ తో మొదలుపెట్టండి.",
      t: "ప్రతి node ఒకసారి.",
      s: "Queue లో ఒక level వెడల్పు.",
      m: "Level sum, strictly పెద్దదైతేనే update."
    },
    700: {
      g: "Binary Search Tree (BST) లో val విలువ గల node ను కనుక్కొని, ఆ node నుంచి మొదలయ్యే subtree ఇవ్వాలి. లేకపోతే null.",
      d: "Root 4, BST [4,2,7,1,3], వెతకాల్సింది 2:\n4 వద్ద: 2 < 4 → ఎడమకు.\n2 వద్ద: సమానం → దొరికింది!\nసమాధానం 2 → (1, 3) subtree.",
      l: "1) BST నియమం: ఎడమ subtree లో చిన్నవి, కుడిలో పెద్దవి.\n2) node.val === val → return node.\n3) val < node.val → ఎడమకు, లేకపోతే కుడికి.\n4) null చేరితే దొరకలేదు.\nప్రతి దశలో ఒక subtree ను పూర్తిగా వదిలేస్తాం.",
      t: "ఒకే మార్గంలో కిందకు వెళ్తాం — tree ఎత్తు h.",
      s: "Loop తో రాస్తే అదనపు స్థలం లేదు.",
      m: "చిన్నదైతే ఎడమ, పెద్దదైతే కుడి."
    },
    450: {
      g: "BST నుంచి key విలువ ఉన్న node ను తొలగించాలి, తొలగించిన తర్వాత కూడా అది సరైన BST గా ఉండాలి. Updated root ఇవ్వాలి.",
      d: "BST [5,3,6,2,4,null,7], key = 3:\n5 వద్ద: 3 < 5 → ఎడమకు.\n3 దొరికింది; దానికి రెండు children (2, 4) ఉన్నాయి.\nSuccessor = కుడి subtree లో అతి చిన్నది = 4.\n3 స్థానంలో 4 రాసి, కుడి subtree నుంచి 4 ను తొలగించండి.\nఫలితం [5,4,6,2,null,null,7].",
      l: "1) BST నియమంతో key ను వెతకండి.\n2) Child లేకపోతే లేదా ఒక్క child అయితే: ఆ child (లేదా null) ను parent కు ఇవ్వండి.\n3) రెండు children అయితే: కుడి subtree లో అతి ఎడమ node (successor) విలువను ఇక్కడ copy చేసి, ఆ successor ను కుడి subtree నుంచి recursion తో తొలగించండి.\nSuccessor ఎడమ subtree అంతటికంటే పెద్దది, కుడి మిగతావాటికంటే చిన్నది — కాబట్టి BST నియమం నిలుస్తుంది.",
      t: "వెతకడం + successor కనుక్కోవడం రెండూ ఒక మార్గంలో → O(h).",
      s: "Recursion stack లోతు h.",
      m: "0/1 child → child తో మార్చు; 2 children → successor తో మార్చు."
    },
    841: {
      g: "Room 0 మాత్రమే తెరిచి ఉంది. ప్రతి room లో ఇతర rooms తాళాలు (keys) ఉంటాయి. అన్ని rooms ను సందర్శించగలమా?",
      d: "rooms = [[1],[2],[3],[]]:\nRoom 0 → key 1 దొరికింది.\nRoom 1 → key 2.\nRoom 2 → key 3.\nRoom 3 → keys లేవు.\nసందర్శించినవి {0,1,2,3} = అన్నీ 4 → true.",
      l: "1) Rooms = graph nodes, keys = edges.\n2) Room 0 నుంచి DFS/BFS: stack లో room పెట్టి, దాని keys లోని సందర్శించని rooms ను stack లో చేర్చండి.\n3) visited set ఉంచండి.\n4) చివరలో visited size === rooms.length అయితే true.",
      t: "ప్రతి room (V) మరియు ప్రతి key (E) ఒకసారి.",
      s: "visited మరియు stack → O(V).",
      m: "Room 0 నుంచి graph traversal; అన్నీ visited అయ్యాయా?"
    },
    547: {
      g: "isConnected[i][j] = 1 అంటే city i, city j నేరుగా కలిసి ఉన్నాయి. పరోక్షంగా కలిసిన cities కూడా ఒకే province. మొత్తం ఎన్ని provinces (విడివిడి గుంపులు)?",
      d: "[[1,1,0],[1,1,0],[0,0,1]]:\nCity 0 సందర్శించలేదు → DFS: 0, 1 సందర్శన → province 1.\nCity 1 ఇప్పటికే సందర్శించాం → skip.\nCity 2 సందర్శించలేదు → DFS: 2 → province 2.\nసమాధానం 2.",
      l: "1) visited array.\n2) ప్రతి city i కు: సందర్శించకపోతే provinces++ చేసి, DFS తో దానికి కలిసిన అన్ని cities ను visited చేయండి.\n3) DFS లో: matrix row మొత్తం చూసి, isConnected[i][j] === 1 మరియు సందర్శించని j కు వెళ్లండి.\nUnion-Find తో కూడా చేయవచ్చు.",
      t: "Adjacency matrix అంతా చూస్తాం → n².",
      s: "visited array మరియు recursion → O(n).",
      m: "కొత్త DFS మొదలైన ప్రతిసారీ ఒక province."
    },
    1466: {
      g: "n cities, n − 1 ఒక-దిశ (one-way) రోడ్లు — ఇది tree. ప్రతి city నుంచి city 0 కు చేరాలి. కనీసం ఎన్ని రోడ్ల దిశ మార్చాలి?",
      d: "n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]].\nCity 0 నుంచి బయటకు వెళ్దాం (దిశలు పట్టించుకోకుండా):\n0 → 1: రోడ్డు 0→1, 0 నుంచి దూరంగా వెళ్తోంది → మార్చాలి (1).\n0 → 4: రోడ్డు 4→0, 0 వైపు వస్తోంది → సరే.\n1 → 3: రోడ్డు 1→3, దూరంగా → మార్చాలి (2).\n3 → 2: రోడ్డు 2→3, సరే.\n4 → 5: రోడ్డు 4→5, దూరంగా → మార్చాలి (3).\nసమాధానం 3.",
      l: "1) ప్రతి రోడ్డు a→b కు రెండు edges: a → b (cost 1, అసలు దిశ) మరియు b → a (cost 0, నకిలీ).\n2) City 0 నుంచి DFS/BFS చేయండి.\n3) 0 నుంచి బయటకు వెళ్తూ అసలు దిశలోని edge (cost 1) వాడితే, అది 0 నుంచి దూరంగా చూపుతోంది → దిశ మార్చాలి.\n4) అన్ని costs కూడితే సమాధానం.",
      t: "ప్రతి city, ప్రతి రోడ్డు ఒకసారి.",
      s: "Adjacency list (2E) మరియు stack.",
      m: "0 నుంచి బయటకు వెళ్తూ, అసలు-దిశ edges లెక్కించు."
    },
    399: {
      g: "a / b = 2.0 లాంటి సమీకరణాలు ఇచ్చారు. x / y లాంటి queries కు సమాధానం ఇవ్వాలి; తెలియని variable ఉంటే −1.0.",
      d: "a / b = 2, b / c = 3. Query a / c:\nGraph: a → b (2), b → a (1/2), b → c (3), c → b (1/3).\na నుంచి c కు మార్గం: a → b → c.\nగుణితం: 2 × 3 = 6.\nసమాధానం 6.0. (a / c = (a / b) × (b / c))",
      l: "1) ప్రతి సమీకరణం a / b = v కు రెండు edges: a → b weight v, b → a weight 1/v.\n2) Query x / y కు: రెండూ graph లో లేకపోతే −1.\n3) x నుంచి DFS తో y ను వెతకండి, మార్గంలో weights గుణిస్తూ.\n4) y చేరితే ఆ గుణితం; చేరలేకపోతే −1.",
      t: "Graph తయారీ O(E); ప్రతి query ఒక DFS O(V + E).",
      s: "Graph మరియు visited set.",
      m: "భాగహారం = weighted edge; మార్గంలో weights గుణించు."
    },
    1926: {
      g: "Maze లో '.' ఖాళీ, '+' గోడ. Entrance నుంచి దగ్గరి exit (maze అంచున ఉన్న ఖాళీ cell, entrance కాకుండా) కు కనీస అడుగులు ఎన్ని? లేకపోతే −1.",
      d: "maze = [[+,+,.,+],[.,.,.,+],[+,+,+,.]], entrance = [1,2].\nదూరం 0: (1,2) — ఇది entrance, exit గా లెక్కించకూడదు.\nదూరం 1: పొరుగు cells (0,2) మరియు (1,1).\n(0,2) మొదటి row లో ఉంది → అంచు → exit!\nసమాధానం 1.",
      l: "1) BFS: entrance ను queue లో దూరం 0 తో పెట్టి, '+' గా mark చేయండి (visited).\n2) Queue నుంచి తీసిన cell అంచున ఉండి, దూరం > 0 అయితే ఆ దూరం ఇవ్వండి.\n3) లేకపోతే 4 దిశల్లో ఖాళీ పొరుగు cells ను దూరం + 1 తో చేర్చి mark చేయండి.\nBFS దూరం పెరిగే క్రమంలో వెతుకుతుంది కాబట్టి మొదట దొరికిన exit నే దగ్గరిది.",
      t: "ప్రతి cell గరిష్ఠంగా ఒకసారి → R × C.",
      s: "Queue లో worst case అన్ని cells.",
      m: "Shortest path in grid = BFS; entrance ని exit గా లెక్కించకు."
    },
    994: {
      g: "Grid లో 0 = ఖాళీ, 1 = మంచి పండు, 2 = కుళ్ళిన పండు. ప్రతి నిమిషం కుళ్ళిన పండు పక్కన (పైన, కింద, ఎడమ, కుడి) ఉన్న మంచి పండ్లు కుళ్ళిపోతాయి. అన్నీ కుళ్ళడానికి కనీస నిమిషాలు? ఎప్పటికీ కుళ్ళని పండు ఉంటే −1.",
      d: "[[2,1,1],[1,1,0],[0,1,1]]:\nనిమిషం 0: (0,0) కుళ్ళింది.\nనిమిషం 1: (0,1), (1,0).\nనిమిషం 2: (0,2), (1,1).\nనిమిషం 3: (2,1).\nనిమిషం 4: (2,2).\nమంచి పండ్లు మిగలలేదు → సమాధానం 4.",
      l: "1) మొదట అన్ని కుళ్ళిన పండ్లను queue లో పెట్టండి (multi-source), మంచి పండ్లను లెక్కించండి.\n2) BFS ను level by level: ప్రతి level = ఒక నిమిషం.\n3) పొరుగున ఉన్న మంచి పండును 2 గా మార్చి, fresh-- చేసి queue లో చేర్చండి.\n4) చివరలో fresh > 0 అయితే −1, లేకపోతే నిమిషాలు.",
      t: "ప్రతి cell గరిష్ఠంగా ఒకసారి queue లోకి.",
      s: "Queue లో worst case అన్ని cells.",
      m: "అన్ని rotten ఒకేసారి queue లో; ఒక level = ఒక నిమిషం."
    },
    215: {
      g: "Array లో k వ అతి పెద్ద element కావాలి (sort చేసిన క్రమంలో, ప్రత్యేక విలువలు కాదు). పూర్తిగా sort చేయకుండా చేయగలమా?",
      d: "nums = [3,2,1,5,6,4], k = 2.\nSort చేస్తే [1,2,3,4,5,6]; 2వ పెద్దది = index n − k = 4 → 5.\nQuickselect: pivot ఎంచుకుని చిన్నవి ఎడమకు, పెద్దవి కుడికి పంపుతాం. Index 4 ఏ భాగంలో ఉందో ఆ భాగంలో మాత్రమే కొనసాగుతాం.\nసమాధానం 5.",
      l: "1) k వ పెద్దది = sort అయిన array లో index n − k.\n2) Quickselect: random pivot; < pivot, = pivot, > pivot అనే మూడు భాగాలు చేయండి.\n3) target index '= pivot' భాగంలో ఉంటే అదే సమాధానం; లేకపోతే ఆ index ఉన్న ఒక్క భాగంలోనే కొనసాగండి.\nమరో మార్గం: size k min-heap — heap top ఎప్పుడూ k వ పెద్దది (O(n log k)).",
      t: "ప్రతి దశలో సగటున సగం వదిలేస్తాం → expected O(n); దురదృష్ట pivot లతో O(n²).",
      s: "అదే array లో మారుస్తాం.",
      m: "Index n − k కోసం quickselect, లేదా size-k min-heap."
    },
    2336: {
      g: "మొదట set లో అన్ని ధన పూర్ణాంకాలు [1, 2, 3, ...] ఉన్నాయి. popSmallest() అతి చిన్నదాన్ని తీసి ఇస్తుంది. addBack(num) ఒక సంఖ్యను తిరిగి చేరుస్తుంది (అది set లో లేకపోతేనే).",
      d: "next = 1, heap = [].\naddBack(2): 2 ≥ next (1) — 2 ఇంకా set లోనే ఉంది → ఏమీ చేయం.\npopSmallest(): heap ఖాళీ → next ఇవ్వు = 1, next = 2.\npopSmallest(): heap ఖాళీ → 2 ఇవ్వు, next = 3.\nఫలితాలు: 1, తర్వాత 2.",
      l: "1) next = ఇంకా ఎప్పుడూ తీయని అతి చిన్న సంఖ్య.\n2) తీసిన తర్వాత తిరిగి చేర్చినవి (next కంటే చిన్నవి) min-heap లో, duplicate రాకుండా set లో.\n3) popSmallest: heap ఖాళీ కాకపోతే heap నుంచి (అవి next కంటే చిన్నవి); లేకపోతే next++.\n4) addBack(num): num < next మరియు set లో లేకపోతేనే heap + set లో చేర్చండి.",
      t: "Heap push/pop కు O(log r), r = తిరిగి చేర్చిన సంఖ్యలు.",
      s: "తిరిగి చేర్చిన విలువలు మాత్రమే నిల్వ.",
      m: "next counter + తిరిగి వచ్చినవాటికి heap/set."
    },
    2542: {
      g: "nums1, nums2 నుంచి ఒకే k indices ఎంచుకోవాలి. Score = (ఎంచుకున్న nums1 విలువల మొత్తం) × (ఎంచుకున్న nums2 విలువల్లో కనిష్ఠం). గరిష్ఠ score ఎంత?",
      d: "nums1 = [1,3,3,2], nums2 = [2,1,3,4], k = 3.\nnums2 తగ్గే క్రమంలో జతలు: (4,2), (3,3), (2,1), (1,3).\n(4,2): heap [2], sum 2.\n(3,3): heap [2,3], sum 5.\n(2,1): heap [1,2,3], sum 6 → size 3 → 6 × 2 = 12 ← best.\n(1,3): 3 చేర్చి sum 9, చిన్నది 1 తొలగించి sum 8 → 8 × 1 = 8.\nసమాధానం 12.",
      l: "1) (nums2, nums1) జతలను nums2 తగ్గే క్రమంలో sort చేయండి.\n2) ప్రస్తుత జత యొక్క nums2 నే కనిష్ఠంగా అనుకుంటాం — ముందున్నవన్నీ దానికంటే పెద్దవి.\n3) ఇప్పటివరకు చూసిన nums1 లో పెద్ద k విలువలు ఉంచడానికి size-k min-heap; sum ను update చేయండి.\n4) heap size k అయినప్పుడు best = max(best, sum × ప్రస్తుత nums2).",
      t: "Sort O(n log n) + heap operations O(n log k).",
      s: "జతల array, size-k heap.",
      m: "nums2 తో sort (కనిష్ఠం ఫిక్స్), nums1 కోసం top-k heap."
    },
    2462: {
      g: "k మంది workers ను hire చేయాలి, ఒక్కో round లో ఒకరు. ప్రతి round లో, మొదటి candidates మంది మరియు చివరి candidates మంది నుంచి తక్కువ cost ఉన్నవారిని ఎంచుకోవాలి (సమానమైతే చిన్న index). మొత్తం cost ఎంత?",
      d: "costs = [17,12,10,2,7,2,11,20,8], k = 3, candidates = 4.\nఎడమ heap: [17,12,10,2], కుడి heap: [2,11,20,8].\nRound 1: రెండింటిలో 2 — సమానం, ఎడమది (index 3) చిన్న index → 2 తీసుకో, ఎడమ heap కు 7 చేర్చు. total = 2.\nRound 2: ఎడమ min 7, కుడి min 2 → 2 (index 5). total = 4. కుడి heap కు ఇంకా ఎవరూ మిగలలేదు.\nRound 3: ఎడమ min 7, కుడి min 8 → 7. total = 11.\nసమాధానం 11.",
      l: "1) రెండు min-heaps: ఎడమ చివర candidates మంది, కుడి చివర candidates మంది. (cost, index) నిల్వ.\n2) left, right pointers మధ్యలో ఇంకా ఎవరూ heap లో లేనివారిని చూపుతాయి — ఒకరిని రెండు heaps లో పెట్టకూడదు.\n3) ప్రతి round: రెండు tops లో చిన్నది (tie అయితే చిన్న index) తీసుకుని total కు కలపండి.\n4) ఏ వైపు నుంచి తీసుకున్నామో, మధ్య నుంచి ఆ వైపు heap కు ఒకరిని చేర్చండి.",
      t: "మొదటి నింపడం + k rounds, ప్రతిదీ O(log c).",
      s: "రెండు heaps, ఒక్కోదాంట్లో గరిష్ఠంగా c.",
      m: "రెండు చివర్ల heaps; చిన్నది తీసి, అదే వైపు నింపు."
    },
    374: {
      g: "1 నుంచి n లో ఒక సంఖ్య దాచబడింది. guess(num) అనే API: −1 = నువ్వు ఎక్కువ చెప్పావు, 1 = తక్కువ చెప్పావు, 0 = సరైనది. దాచిన సంఖ్య కనుక్కోవాలి.",
      d: "n = 10, దాచింది 6.\nlow 1, high 10 → mid 5: guess = 1 (తక్కువ) → low = 6.\nlow 6, high 10 → mid 8: guess = −1 (ఎక్కువ) → high = 7.\nlow 6, high 7 → mid 6: guess = 0 → దొరికింది!\nసమాధానం 6.",
      l: "1) low = 1, high = n.\n2) mid = low + (high − low) / 2 (overflow రాకుండా).\n3) 0 → mid ఇవ్వండి; −1 → high = mid − 1; 1 → low = mid + 1.\nప్రతి guess తో పరిధి సగం అవుతుంది.",
      t: "ప్రతి దశలో పరిధి సగం → log n guesses.",
      s: "low, high, mid మాత్రమే.",
      m: "Binary search: feedback చూసి సగం వదిలేయి."
    },
    2300: {
      g: "ప్రతి spell కు, spell × potion ≥ success అయ్యే potions ఎన్ని? ప్రతి spell కు ఆ సంఖ్య ఉన్న array ఇవ్వాలి.",
      d: "potions sort: [1,2,3,4,5], success = 7.\nSpell 5: 5 × p ≥ 7 → p ≥ 2 → మొదటి సరైన index 1 → 5 − 1 = 4.\nSpell 1: 1 × 5 = 5 < 7 → ఏదీ కాదు → 0.\nSpell 3: 3 × p ≥ 7 → p ≥ 3 → index 2 → 5 − 2 = 3.\nసమాధానం [4,0,3].",
      l: "1) Potions ను sort చేయండి.\n2) ప్రతి spell కు binary search: spell × potions[mid] ≥ success అయ్యే మొదటి index.\n3) ఆ index నుంచి చివరి వరకు అన్నీ సరిపోతాయి (sort అయినందున) → count = m − index.",
      t: "Sort O(p log p) + ప్రతి spell కు O(log p).",
      s: "Sorting మరియు output.",
      m: "Sort potions; మొదటి సరిపోయే index కోసం lower-bound."
    },
    162: {
      g: "Peak element = తన రెండు పొరుగుల కంటే strictly పెద్దది. Array బయట −∞ అనుకోండి. ఏ peak యొక్క index అయినా ఇవ్వవచ్చు, కానీ O(log n) లో.",
      d: "nums = [1,2,3,1]:\nlow 0, high 3 → mid 1: nums[1] = 2 < nums[2] = 3 → కుడివైపు ఎక్కుతోంది → low = 2.\nlow 2, high 3 → mid 2: nums[2] = 3 > nums[3] = 1 → దిగుతోంది → high = 2.\nlow = high = 2 → సమాధానం 2.",
      l: "1) mid ను mid + 1 తో పోల్చండి.\n2) nums[mid] < nums[mid + 1] → కుడివైపు ఎక్కుతోంది; అక్కడ తప్పకుండా peak ఉంది → low = mid + 1.\n3) లేకపోతే mid లేదా ఎడమవైపు peak ఉంది → high = mid.\n4) low === high అయినప్పుడు అదే peak.",
      t: "ప్రతి దశలో పరిధి సగం.",
      s: "రెండు pointers మాత్రమే.",
      m: "ఎక్కే వైపుకు వెళ్లు — అక్కడ peak తప్పక ఉంటుంది."
    },
    875: {
      g: "Koko కు h గంటలు ఉన్నాయి. గంటకు k అరటిపండ్లు తింటుంది; ఒక గంటలో ఒకే pile నుంచి మాత్రమే (pile లో k కంటే తక్కువ ఉంటే ఆ గంట మిగతా సమయం వృథా). h గంటల్లో అన్నీ తినగలిగే కనీస k ఎంత?",
      d: "piles = [3,6,7,11], h = 8. పరిధి k ∈ [1, 11].\nk = 6: 1 + 1 + 2 + 2 = 6 ≤ 8 ✓ → ఇంకా చిన్నది ప్రయత్నించు.\nk = 3: 1 + 2 + 3 + 4 = 10 > 8 ✗ → పెద్దది కావాలి.\nk = 4: 1 + 2 + 2 + 3 = 8 ≤ 8 ✓.\nk = 4 సాధ్యం, 3 సాధ్యం కాదు → సమాధానం 4.",
      l: "1) సమాధానం (వేగం) పరిధి: 1 నుంచి max(piles).\n2) ఒక వేగం k కు గంటలు = Σ ceil(pile / k).\n3) గంటలు ≤ h అయితే k సాధ్యం → ఇంకా చిన్నది వెతకండి (high = k); లేకపోతే low = k + 1.\nవేగం పెరిగితే గంటలు తగ్గుతాయి (monotonic) — అందుకే answer మీద binary search పని చేస్తుంది.",
      t: "log M binary search దశలు, ప్రతిదాంట్లో n piles లెక్క.",
      s: "కొన్ని variables మాత్రమే.",
      m: "Answer పై binary search; check = Σ ceil(pile / k) ≤ h."
    },
    17: {
      g: "Phone keypad లో 2–9 అంకెలకు అక్షరాలు ఉంటాయి (2 = abc, 3 = def...). ఇచ్చిన అంకెల string తో తయారయ్యే అన్ని అక్షర combinations ఇవ్వాలి.",
      d: "digits = '23': 2 → abc, 3 → def.\n'a' ఎంచుకో → 'ad', 'ae', 'af'.\n'b' ఎంచుకో → 'bd', 'be', 'bf'.\n'c' ఎంచుకో → 'cd', 'ce', 'cf'.\nమొత్తం 3 × 3 = 9 combinations.",
      l: "1) digits ఖాళీ అయితే [] ఇవ్వండి.\n2) backtrack(index, current): index === digits.length అయితే current ను answer లో చేర్చండి.\n3) లేకపోతే ఆ అంకె యొక్క ప్రతి అక్షరాన్ని current కు చేర్చి, index + 1 తో recursion; తిరిగి వచ్చాక తొలగించండి.",
      t: "గరిష్ఠంగా 4^d combinations, ప్రతిదీ d పొడవు.",
      s: "Recursion లోతు d (output కాకుండా).",
      m: "ప్రతి అంకెకు ఒక అక్షరం ఎంచుకో → లోతుకు వెళ్లు → తిరిగి రా."
    },
    216: {
      g: "1 నుంచి 9 అంకెల్లో, ఒక్కొక్కటి గరిష్ఠంగా ఒకసారి వాడి, సరిగ్గా k అంకెలతో మొత్తం n వచ్చే అన్ని combinations ఇవ్వాలి.",
      d: "k = 3, n = 7:\n1 → 2 → 3: మొత్తం 6 ≠ 7 ✗.\n1 → 2 → 4: మొత్తం 7, 3 అంకెలు ✓ → [1,2,4].\n1 → 2 → 5 లేదా పెద్దవి: మొత్తం 7 దాటుతుంది → ఆపు.\n1 → 3 → 4: మొత్తం 8 > 7 ✗.\n2 → 3 → 4: మొత్తం 9 > 7 ✗ — ఇంకా పెద్దవి కూడా పనికిరావు.\nసమాధానం [[1,2,4]].",
      l: "1) backtrack(start, remaining, path).\n2) path.length === k మరియు remaining === 0 అయితే జవాబు.\n3) start నుంచి 9 వరకు ప్రతి అంకె d: d > remaining అయితే ఆపండి (pruning).\n4) d ను path లో చేర్చి, backtrack(d + 1, remaining − d), తర్వాత తొలగించండి.\nstart = d + 1 వల్ల అంకెలు పెరిగే క్రమంలో ఉంటాయి — duplicate combinations రావు.",
      t: "C(9, k) combinations, ప్రతిదీ k పొడవు.",
      s: "Recursion లోతు k.",
      m: "పెరిగే అంకెలు, remaining కంటే పెద్దది వస్తే ఆపు."
    },
    1137: {
      g: "Tribonacci: T0 = 0, T1 = 1, T2 = 1, మరియు T(n) = T(n−1) + T(n−2) + T(n−3). n ఇచ్చినప్పుడు T(n) ఇవ్వాలి.",
      d: "n = 4:\nT0 = 0, T1 = 1, T2 = 1.\nT3 = 0 + 1 + 1 = 2.\nT4 = 1 + 1 + 2 = 4.\nసమాధానం 4.",
      l: "1) n < 3 అయితే నేరుగా [0,1,1][n].\n2) a, b, c = 0, 1, 1.\n3) 3 నుంచి n వరకు: next = a + b + c; a = b; b = c; c = next.\n4) c ఇవ్వండి.\nసాధారణ recursion ఒకే విలువలను మళ్లీ మళ్లీ లెక్కిస్తుంది (exponential).",
      t: "n దశలు, ప్రతిదీ O(1).",
      s: "మూడు variables మాత్రమే.",
      m: "చివరి మూడు విలువలను మాత్రమే ఉంచు."
    },
    746: {
      g: "cost[i] అంటే i వ మెట్టు ఎక్కడానికి చెల్లించాలి. ఒకసారి 1 లేదా 2 మెట్లు ఎక్కవచ్చు. Index 0 లేదా 1 నుంచి మొదలుపెట్టవచ్చు. పై అంతస్తు (array చివర దాటి) చేరడానికి కనీస cost?",
      d: "cost = [10,15,20]:\nStep 0 లేదా step 1 మీద నిలబడడానికి cost 0 (అక్కడి నుంచి మొదలుపెట్టవచ్చు).\nStep 2 చేరడానికి: min(step 1 + 15, step 0 + 10) = min(15, 10) = 10.\nTop (index 3): min(step 2 + 20, step 1 + 15) = min(30, 15) = 15.\nసమాధానం 15 (index 1 నుంచి 15 చెల్లించి రెండు మెట్లు దూకాలి).",
      l: "1) dp[i] = i వ మెట్టు చేరడానికి కనీస cost.\n2) dp[0] = dp[1] = 0.\n3) dp[i] = min(dp[i−1] + cost[i−1], dp[i−2] + cost[i−2]).\n4) సమాధానం dp[n]. రెండు ముందరి విలువలు మాత్రమే కావాలి కాబట్టి రెండు variables చాలు.",
      t: "ప్రతి మెట్టు ఒకసారి.",
      s: "రెండు variables.",
      m: "ఇక్కడికి రావడానికి కనీసం = min(ఒక మెట్టు వెనుక, రెండు మెట్లు వెనుక)."
    },
    198: {
      g: "ఇళ్ల వరుసలో ప్రతి ఇంట్లో కొంత డబ్బు ఉంది. పక్కపక్క ఇళ్లు రెండింటినీ దోచుకోలేం (alarm మోగుతుంది). గరిష్ఠంగా ఎంత దోచుకోవచ్చు?",
      d: "nums = [1,2,3,1]:\nఇల్లు 0: best = 1.\nఇల్లు 1: max(1, 2) = 2.\nఇల్లు 2: max(skip → 2, దోచు → 1 + 3 = 4) = 4.\nఇల్లు 3: max(skip → 4, దోచు → 2 + 1 = 3) = 4.\nసమాధానం 4 (ఇళ్లు 0 మరియు 2).",
      l: "1) ప్రతి ఇంటికి రెండు ఎంపికలు: దోచుకో (ఈ డబ్బు + రెండు ఇళ్ల ముందరి best) లేదా వదులు (ఒక ఇంటి ముందరి best).\n2) dp[i] = max(dp[i−1], dp[i−2] + nums[i]).\n3) prev2, prev1 అనే రెండు variables తో రాయవచ్చు.",
      t: "ప్రతి ఇల్లు ఒకసారి.",
      s: "రెండు variables.",
      m: "max(వదులు = prev1, దోచు = prev2 + ఇప్పటిది)."
    },
    790: {
      g: "2 × n board ను domino (2×1) మరియు L-ఆకారపు tromino tiles తో పూర్తిగా నింపే విధానాల సంఖ్య (tiles తిప్పవచ్చు). సమాధానం 10^9 + 7 తో mod.",
      d: "n = 1 → 1 (నిలువు domino).\nn = 2 → 2 (రెండు నిలువు లేదా రెండు అడ్డం).\nn = 3 → 2 × f(2) + f(0) = 2 × 2 + 1 = 5.\nఆ 5: మూడు నిలువు; నిలువు + రెండు అడ్డం; రెండు అడ్డం + నిలువు; రెండు tromino ఆకారాలు (రెండు విధాలుగా).\nసమాధానం 5.",
      l: "1) సగం నిండిన (ఒక cell బయటకు పొడుచుకున్న) states ను కూడా లెక్కించి సాధించే recurrence: f(n) = 2 × f(n−1) + f(n−3).\n2) Base: f(0) = 1, f(1) = 1, f(2) = 2.\n3) 3 నుంచి n వరకు చివరి మూడు విలువలతో iterate చేయండి, ప్రతిసారి mod తీసుకోండి.",
      t: "n దశలు, ప్రతిదీ O(1).",
      s: "మూడు variables.",
      m: "f(n) = 2·f(n−1) + f(n−3)."
    },
    62: {
      g: "m × n grid లో robot పై-ఎడమ మూల నుంచి కింద-కుడి మూలకు వెళ్లాలి; కుడికి లేదా కిందకు మాత్రమే కదలగలదు. ఎన్ని వేర్వేరు మార్గాలు?",
      d: "m = 3, n = 7:\nమొదటి row అంతా 1 (కుడికి మాత్రమే).\nRow 2: 1, 2, 3, 4, 5, 6, 7 (ప్రతి cell = పైది + ఎడమది).\nRow 3: 1, 3, 6, 10, 15, 21, 28.\nసమాధానం 28.",
      l: "1) ఒక cell కు రావడానికి పై నుంచి లేదా ఎడమ నుంచి మాత్రమే రావాలి.\n2) paths[r][c] = paths[r−1][c] + paths[r][c−1].\n3) మొదటి row, column అన్నీ 1.\n4) ఒక row array మాత్రమే ఉంచి dp[c] += dp[c−1] చేస్తే సరిపోతుంది.\n(గణితంగా C(m + n − 2, m − 1) కూడా.)",
      t: "ప్రతి cell ఒకసారి → m × n.",
      s: "ఒక row array → O(n).",
      m: "పైది + ఎడమది."
    },
    1143: {
      g: "రెండు strings యొక్క అతి పొడవైన common subsequence (రెండింటిలోనూ అదే క్రమంలో, కానీ వరుసగా ఉండాల్సిన అవసరం లేని అక్షరాలు) పొడవు ఎంత?",
      d: "text1 = 'abcde', text2 = 'ace':\na = a → match, 1.\nb vs c → match లేదు, skip.\nc = c → match, 2.\nd vs e → skip.\ne = e → match, 3.\nCommon subsequence 'ace' → సమాధానం 3.",
      l: "1) dp[i][j] = text1 మొదటి i అక్షరాలు, text2 మొదటి j అక్షరాల LCS.\n2) text1[i−1] === text2[j−1] → dp[i][j] = dp[i−1][j−1] + 1.\n3) లేకపోతే dp[i][j] = max(dp[i−1][j], dp[i][j−1]) — ఒక string నుంచి ఒక అక్షరం వదిలేయి.\n4) సమాధానం dp[m][n]. రెండు rows (లేదా ఒక row + diagonal) తో స్థలం తగ్గించవచ్చు.",
      t: "ప్రతి (i, j) జత ఒకసారి → m × n.",
      s: "చిన్న string పొడవు ఉన్న row మాత్రమే.",
      m: "Match → diagonal + 1; లేకపోతే max(పైది, ఎడమది)."
    },
    714: {
      g: "prices[i] = i వ రోజు stock ధర. ఎన్నిసార్లైనా కొని అమ్మవచ్చు, కానీ ఒక్కో transaction కు fee చెల్లించాలి, మరియు ఒకసారి ఒక share మాత్రమే పట్టుకోవచ్చు. గరిష్ఠ లాభం?",
      d: "prices = [1,3,2,8,4,9], fee = 2.\ncash = 0, hold = −1 (రోజు 0 కొన్నాం).\nరోజు 1 (3): cash = max(0, −1 + 3 − 2) = 0; hold = max(−1, 0 − 3) = −1.\nరోజు 2 (2): cash = 0; hold = −1.\nరోజు 3 (8): cash = max(0, −1 + 8 − 2) = 5; hold = −1.\nరోజు 4 (4): cash = 5; hold = max(−1, 5 − 4) = 1.\nరోజు 5 (9): cash = max(5, 1 + 9 − 2) = 8.\nసమాధానం 8 (1 కి కొని 8 కి అమ్ము, 4 కి కొని 9 కి అమ్ము).",
      l: "1) రెండు states: cash = share లేకుండా గరిష్ఠ లాభం, hold = share పట్టుకుని గరిష్ఠ లాభం.\n2) ప్రతి రోజు: cash = max(cash, hold + price − fee) (అమ్మడం); hold = max(hold, పాత cash − price) (కొనడం).\n3) చివరలో cash ఇవ్వండి.",
      t: "ప్రతి రోజు ఒకసారి.",
      s: "రెండు variables.",
      m: "cash / hold states; అమ్మినప్పుడు fee తీసేయి."
    },
    72: {
      g: "word1 ను word2 గా మార్చడానికి కనీస operations — ఒక అక్షరం insert, delete లేదా replace. ఆ కనీస సంఖ్య (edit distance) ఇవ్వాలి.",
      d: "word1 = 'horse', word2 = 'ros':\n1) horse → rorse ('h' ను 'r' గా replace).\n2) rorse → rose ('r' delete).\n3) rose → ros ('e' delete).\nసమాధానం 3.",
      l: "1) dp[i][j] = word1 మొదటి i అక్షరాలను word2 మొదటి j అక్షరాలుగా మార్చే కనీస ఖర్చు.\n2) Base: dp[i][0] = i (అన్నీ delete), dp[0][j] = j (అన్నీ insert).\n3) అక్షరాలు సమానం → dp[i−1][j−1] (ఖర్చు లేదు).\n4) లేకపోతే 1 + min(dp[i−1][j−1] replace, dp[i−1][j] delete, dp[i][j−1] insert).\n5) ఒక row మరియు diagonal variable తో స్థలం తగ్గించవచ్చు.",
      t: "ప్రతి (i, j) జత ఒకసారి → m × n.",
      s: "చిన్న పదం పొడవు ఉన్న row.",
      m: "సమానం → diagonal; లేకపోతే 1 + min(diagonal, పైది, ఎడమది)."
    },
    338: {
      g: "0 నుంచి n వరకు ప్రతి సంఖ్య i కి, దాని binary రూపంలో ఎన్ని 1 లు ఉన్నాయో ఆ array ఇవ్వాలి.",
      d: "n = 5:\n0 = 0 → 0.\n1 = 1 → bits[0] + 1 = 1.\n2 = 10 → bits[1] + 0 = 1.\n3 = 11 → bits[1] + 1 = 2.\n4 = 100 → bits[2] + 0 = 1.\n5 = 101 → bits[2] + 1 = 2.\nసమాధానం [0,1,1,2,1,2].",
      l: "1) i >> 1 అంటే i యొక్క చివరి bit తీసేసిన సంఖ్య — అది i కంటే చిన్నది, దాని సమాధానం ముందే తెలుసు.\n2) bits[i] = bits[i >> 1] + (i & 1) — చివరి bit 1 అయితే ఒకటి కలపండి.\n3) 1 నుంచి n వరకు loop.",
      t: "ప్రతి సంఖ్యకు O(1).",
      s: "Output array మాత్రమే.",
      m: "bits[i] = bits[i >> 1] + (i & 1)."
    },
    136: {
      g: "Array లో ప్రతి సంఖ్య రెండుసార్లు వస్తుంది, ఒక్కటి మాత్రమే ఒకసారి. ఆ సంఖ్యను O(n) time, O(1) అదనపు స్థలంతో కనుక్కోవాలి.",
      d: "nums = [4,1,2,1,2]:\n0 ^ 4 = 4\n4 ^ 1 = 5\n5 ^ 2 = 7\n7 ^ 1 = 6\n6 ^ 2 = 4\nసమాధానం 4. (1 ^ 1 = 0, 2 ^ 2 = 0 — జతలు రద్దయ్యాయి.)",
      l: "1) XOR లక్షణాలు: x ^ x = 0, x ^ 0 = x, క్రమం ముఖ్యం కాదు.\n2) result = 0; ప్రతి సంఖ్యతో result ^= num.\n3) జతలన్నీ 0 అవుతాయి; ఒంటరి సంఖ్య మాత్రమే మిగులుతుంది.",
      t: "ఒకే pass.",
      s: "ఒక variable.",
      m: "అన్నింటినీ XOR చెయ్యి — జతలు రద్దవుతాయి."
    },
    1318: {
      g: "a, b, c ధన సంఖ్యలు. (a OR b) == c కావడానికి a, b లలో కనీసం ఎన్ని bits తిప్పాలి (0 ↔ 1)?",
      d: "a = 2 (010), b = 6 (110), c = 5 (101):\nBit 0: a 0, b 0, c 1 → ఒకదాన్ని 1 చేయాలి → +1.\nBit 1: a 1, b 1, c 0 → రెండింటినీ 0 చేయాలి → +2.\nBit 2: a 0, b 1, c 1 → ఇప్పటికే OR = 1 → 0.\nమొత్తం 3.",
      l: "ప్రతి bit స్థానాన్ని విడిగా చూడండి:\n1) c bit 1 అయితే: a, b రెండూ 0 అయితేనే 1 flip.\n2) c bit 0 అయితే: a bit + b bit — ఏవి 1 ఉంటే అన్నీ flip చేయాలి.\n3) తర్వాత a, b, c ను ఒక bit కుడికి shift చేయండి; అన్నీ 0 అయ్యే వరకు.",
      t: "గరిష్ఠంగా 32 bits → స్థిరం.",
      s: "కొన్ని variables.",
      m: "c = 1 → కనీసం ఒక 1 కావాలి; c = 0 → ఉన్న 1 లన్నీ flip."
    },
    208: {
      g: "Trie (prefix tree) తయారు చేయాలి: insert(word), search(word) — పూర్తి పదం ఉందా, startsWith(prefix) — ఆ prefix తో ఏదైనా పదం ఉందా.",
      d: "insert('apple'): root → a → p → p → l → e, చివరి node వద్ద isEnd = true.\nsearch('apple'): a-p-p-l-e అన్నీ దొరికాయి, చివర isEnd = true → true.\nstartsWith('app'): a-p-p దొరికాయి → true.\n(search('app') అయితే false — 'p' వద్ద isEnd లేదు.)",
      l: "1) ప్రతి node: children map (అక్షరం → node) మరియు isEnd flag.\n2) insert: ప్రతి అక్షరానికి child లేకపోతే సృష్టించి కిందకు వెళ్లండి; చివరలో isEnd = true.\n3) search: మార్గం దొరికి, చివరి node isEnd అయితే true.\n4) startsWith: మార్గం దొరికితే చాలు.",
      t: "ప్రతి operation పదం పొడవు L.",
      s: "నిల్వ చేసిన మొత్తం అక్షరాల సంఖ్య వరకు nodes.",
      m: "అక్షరం ఒక edge; పదం ముగింపుకు isEnd."
    },
    1268: {
      g: "searchWord లోని ప్రతి అక్షరం type చేసిన తర్వాత, ఆ prefix తో మొదలయ్యే products లో dictionary క్రమంలో మొదటి 3 suggestions ఇవ్వాలి.",
      d: "Sort: [mobile, moneypot, monitor, mouse, mousepad].\n'm' → mobile, moneypot, monitor.\n'mo' → mobile, moneypot, monitor.\n'mou' → mouse, mousepad.\n'mous' → mouse, mousepad.\n'mouse' → mouse, mousepad.",
      l: "1) Products ను sort చేయండి — అప్పుడు ఒకే prefix ఉన్నవి వరుసగా ఉంటాయి.\n2) ప్రతి prefix కు binary search తో prefix ≥ అయ్యే మొదటి index కనుక్కోండి.\n3) అక్కడ నుంచి గరిష్ఠంగా 3 products — prefix తో మొదలయ్యే వరకు మాత్రమే — తీసుకోండి.\nTrie లో ప్రతి node వద్ద top-3 నిల్వ చేసే విధానం కూడా ఉంది.",
      t: "Sort P log P + ప్రతి prefix కు binary search.",
      s: "Sorting మరియు output.",
      m: "Sort + lower-bound + మొదటి 3."
    },
    435: {
      g: "Intervals జాబితా ఇచ్చారు. మిగిలినవి ఏవీ ఒకదానిపై ఒకటి overlap కాకుండా ఉండాలంటే కనీసం ఎన్ని intervals తొలగించాలి? ([1,2] మరియు [2,3] overlap కావు — తాకుతాయి మాత్రమే.)",
      d: "ముగింపు ప్రకారం sort: [1,2], [2,3], [1,3], [3,4].\nKeep [1,2], end = 2.\n[2,3]: start 2 ≥ 2 → keep, end = 3.\n[1,3]: start 1 < 3 → overlap → తొలగించు.\n[3,4]: start 3 ≥ 3 → keep.\nKept 3, మొత్తం 4 → సమాధానం 1.",
      l: "1) Intervals ను ముగింపు (end) ప్రకారం sort చేయండి.\n2) ముందుగా ముగిసేదాన్ని ఉంచడం ఉత్తమం — తర్వాతి వాటికి ఎక్కువ స్థలం మిగులుతుంది.\n3) start ≥ ప్రస్తుత end అయితే keep చేసి end update; లేకపోతే తొలగించు.\n4) సమాధానం = మొత్తం − kept.",
      t: "Sort O(n log n), తర్వాత ఒక pass.",
      s: "Sorting కోసం O(log n).",
      m: "End తో sort; త్వరగా ముగిసేదాన్ని ఉంచు."
    },
    452: {
      g: "ప్రతి balloon x-అక్షంపై [start, end] పరిధి. x వద్ద నిలువుగా వేసిన బాణం ఆ x ని కలిగి ఉన్న అన్ని balloons ను పేల్చేస్తుంది. అన్నీ పేల్చడానికి కనీసం ఎన్ని బాణాలు?",
      d: "End ప్రకారం sort: [1,6], [2,8], [7,12], [10,16].\nబాణం 1 x = 6 వద్ద → [1,6], [2,8] (2 ≤ 6) పేలాయి.\n[7,12]: 7 > 6 → కొత్త బాణం x = 12.\n[10,16]: 10 ≤ 12 → అదే బాణంతో పేలింది.\nసమాధానం 2.",
      l: "1) End ప్రకారం sort.\n2) మొదటి balloon end వద్ద బాణం వేయండి — అది ఎక్కువ balloons ను కవర్ చేసే అతి కుడి స్థానం.\n3) తర్వాతి balloon start > బాణం స్థానం అయితే కొత్త బాణం, దాని end వద్ద.\n4) లేకపోతే అదే బాణంతో పేలుతుంది.\n(ఇక్కడ తాకితే కూడా పేలుతుంది, కాబట్టి strictly > తో పోల్చాలి.)",
      t: "Sort O(n log n), ఒక pass.",
      s: "Sorting కోసం O(log n).",
      m: "End తో sort; start > arrow అయితేనే కొత్త బాణం."
    },
    739: {
      g: "ప్రతి రోజుకు, దానికంటే వెచ్చని (ఎక్కువ temperature) రోజు రావడానికి ఎన్ని రోజులు ఆగాలి? అలాంటి రోజు లేకపోతే 0.",
      d: "[73,74,75,71,69,72,76,73], stack లో indices (temperatures తగ్గే క్రమం):\n73(0) push. 74(1) > 73 → ans[0] = 1; push 1.\n75(2) → ans[1] = 1; push 2.\n71(3), 69(4) push → stack [2,3,4].\n72(5): 69 → ans[4] = 1; 71 → ans[3] = 2; 75 > 72 ఆపు; push 5.\n76(6): 72 → ans[5] = 1; 75 → ans[2] = 4; push 6.\n73(7) push. మిగిలినవి 0.\nసమాధానం [1,1,4,2,1,1,0,0].",
      l: "1) Stack లో ఇంకా వెచ్చని రోజు దొరకని indices ఉంచండి (temperatures తగ్గే క్రమంలో — monotonic decreasing).\n2) కొత్త రోజు top కంటే వెచ్చనిదైతే: pop చేసి ans[top] = i − top; ఇది కొనసాగించండి.\n3) తర్వాత i ను push చేయండి.\n4) చివరకు stack లో మిగిలినవాటికి 0.",
      t: "ప్రతి index ఒకసారి push, ఒకసారి pop.",
      s: "Stack మరియు answer array.",
      m: "తగ్గే stack; వెచ్చని రోజు వస్తే pop చేసి దూరం రాయి."
    },
    901: {
      g: "రోజూ ఒక stock ధర వస్తుంది. Span = ఈరోజు నుంచి వెనక్కి, వరుసగా ఈరోజు ధర కంటే తక్కువ లేదా సమానమైన రోజుల సంఖ్య (ఈరోజుతో కలిపి).",
      d: "Stack లో (price, span) జతలు:\n100 → [(100,1)] → 1.\n80 → [(100,1),(80,1)] → 1.\n60 → ... (60,1) → 1.\n70 → 60 ≤ 70 pop (+1) → span 2 → push (70,2).\n60 → 1, push (60,1).\n75 → 60 pop (+1), 70 pop (+2) → span 4.\n85 → 75 pop (+4), 80 pop (+1) → span 6.\nసమాధానం [1,1,1,2,1,4,6].",
      l: "1) Stack లో (price, span) జతలు, prices తగ్గే క్రమంలో.\n2) కొత్త price కు span = 1.\n3) top price ≤ కొత్త price అయితే pop చేసి దాని span ను కలపండి — ఆ రోజులన్నీ ఇప్పుడు కవర్ అవుతాయి.\n4) (price, span) ను push చేసి span ఇవ్వండి.\nPop అయిన రోజులు మళ్లీ అవసరం లేదు, ఎందుకంటే ఈరోజు ధర వాటిని దాటేసింది.",
      t: "ప్రతి ధర ఒకసారి push, ఒకసారి pop → amortized O(1).",
      s: "ఇంకా పరిష్కరించని ధరలు stack లో.",
      m: "చిన్న/సమాన ధరలను pop చేసి వాటి spans కలుపు."
    }
  };
  Object.entries(teluguMore).forEach(([number, info]) => {
    teluguGuides[number] = info.g;
    teluguDryRuns[number] = info.d;
    teluguLogic[number] = info.l;
    teluguComplexityWhy[number] = [info.t, info.s];
    teluguMemory[number] = info.m;
  });
  // ---- Problem diagrams (like the figures on the real LeetCode questions) ----
  // Each entry: list of figures. Tree values are LeetCode level-order arrays; `mark` keys are array positions.
  const problemDiagrams = {
    11: [{ type: "bars", values: [1,8,6,2,5,4,8,3,7], pick: [1, 8], caption: "Walls at index 1 (8) and 8 (7): width 7 × height 7 = 49 water.", te: "index 1 (8), index 8 (7) గోడలు: వెడల్పు 7 × ఎత్తు 7 = 49 నీరు." }],
    2095: [
      { type: "list", values: [1,3,4,7,1,2], mark: { 3: "bad" }, label: "Before", caption: "n = 6, middle index ⌊6/2⌋ = 3 (value 7) is removed.", te: "n = 6, మధ్య index 3 (విలువ 7) తొలగించబడుతుంది." },
      { type: "list", values: [1,3,4,1,2], label: "After" }
    ],
    328: [
      { type: "list", values: [1,2,3,4,5], mark: { 0: "hi", 2: "hi", 4: "hi", 1: "good", 3: "good" }, label: "Before", caption: "Blue = odd positions, green = even positions.", te: "నీలం = బేసి స్థానాలు, ఆకుపచ్చ = సరి స్థానాలు." },
      { type: "list", values: [1,3,5,2,4], mark: { 0: "hi", 1: "hi", 2: "hi", 3: "good", 4: "good" }, label: "After" }
    ],
    206: [
      { type: "list", values: [1,2,3,4,5], label: "Before" },
      { type: "list", values: [5,4,3,2,1], label: "After", caption: "Every next pointer now points backwards.", te: "ప్రతి next pointer ఇప్పుడు వెనక్కి చూపుతుంది." }
    ],
    2130: [{ type: "list", values: [1,2,3,4], twins: true, caption: "Twins: (1, 4) → 5 and (2, 3) → 5. Maximum twin sum = 5.", te: "Twins: (1, 4) → 5, (2, 3) → 5. గరిష్ఠ twin sum = 5." }],
    104: [{ type: "tree", values: [3,9,20,null,null,15,7], mark: { 0: "hi", 2: "hi", 5: "hi" }, caption: "Longest root-to-leaf path 3 → 20 → 15 has 3 nodes.", te: "అతి పొడవైన మార్గం 3 → 20 → 15 లో 3 nodes." }],
    872: [
      { type: "tree", values: [3,5,1,6,2,9,8,null,null,7,4], leaves: true, label: "root1" },
      { type: "tree", values: [3,5,1,6,7,4,2,null,null,null,null,null,null,9,8], leaves: true, label: "root2", caption: "Green leaves, left to right, are [6,7,4,9,8] in both trees → true.", te: "ఆకుపచ్చ leaves ఎడమ నుంచి కుడికి రెండింటిలోనూ [6,7,4,9,8] → true." }
    ],
    1448: [{ type: "tree", values: [3,1,4], mark: { 0: "good", 2: "good", 1: "bad" }, caption: "Green = good node (no bigger value above it). 1 is not good because 3 > 1.", te: "ఆకుపచ్చ = good node. 3 > 1 కాబట్టి 1 good కాదు." }],
    437: [{ type: "tree", values: [10,5,-3,3,2,null,11,3,-2,null,1], mark: { 1: "hi", 3: "hi", 4: "good", 10: "good", 2: "med", 6: "med" }, caption: "Three paths sum to 8: 5 → 3, 5 → 2 → 1, -3 → 11.", te: "8 వచ్చే మూడు మార్గాలు: 5 → 3, 5 → 2 → 1, -3 → 11." }],
    1372: [{ type: "tree", values: [1,2,null,null,3], mark: { 0: "hi", 1: "hi", 4: "hi" }, caption: "1 → left 2 → right 3: zigzag length 2 edges.", te: "1 → ఎడమ 2 → కుడి 3: zigzag పొడవు 2." }],
    236: [{ type: "tree", values: [3,5,1,6,2,0,8,null,null,7,4], mark: { 0: "good", 1: "hi", 2: "hi" }, caption: "p = 5, q = 1 (blue). Their lowest common ancestor is 3 (green).", te: "p = 5, q = 1 (నీలం). వాటి LCA = 3 (ఆకుపచ్చ)." }],
    199: [{ type: "tree", values: [1,2,3,null,5,null,4], mark: { 0: "hi", 2: "hi", 6: "hi" }, rightEye: true, caption: "Seen from the right side: 1, 3, 4.", te: "కుడివైపు నుంచి కనిపించేవి: 1, 3, 4." }],
    1161: [{ type: "tree", values: [1,7,0,7,-8], levelSums: true, mark: { 1: "hi", 2: "hi" }, caption: "Level sums: 1, 7, -1. Level 2 has the maximum.", te: "Level sums: 1, 7, -1. గరిష్ఠం level 2." }],
    700: [{ type: "tree", values: [4,2,7,1,3], mark: { 1: "hi", 3: "hi", 4: "hi" }, caption: "Search 2: 4 → go left → found. Return the subtree rooted at 2.", te: "2 వెతకడం: 4 → ఎడమ → దొరికింది. 2 subtree ఇవ్వాలి." }],
    450: [
      { type: "tree", values: [5,3,6,2,4,null,7], mark: { 1: "bad", 4: "hi" }, label: "Before (key = 3)", caption: "3 has two children → replace it with its successor 4.", te: "3 కు రెండు children → successor 4 తో మార్చాలి." },
      { type: "tree", values: [5,4,6,2,null,null,7], mark: { 1: "hi" }, label: "After" }
    ],
    841: [{ type: "graph", nodes: [[0,0,"0"],[1,0,"1"],[2,0,"2"],[3,0,"3"]], edges: [[0,1],[1,2],[2,3]], directed: true, caption: "Room 0 has key 1, room 1 has key 2, room 2 has key 3 → all rooms visited.", te: "Room 0 → key 1, room 1 → key 2, room 2 → key 3 → అన్ని rooms." }],
    547: [
      { type: "grid", values: [[1,1,0],[1,1,0],[0,0,1]], rowLabels: true, label: "isConnected" },
      { type: "graph", nodes: [[0,0,"0"],[1,0,"1"],[2.3,0,"2"]], edges: [[0,1]], mark: { 0: "hi", 1: "hi", 2: "good" }, caption: "Two groups: {0, 1} and {2} → 2 provinces.", te: "రెండు గుంపులు: {0, 1}, {2} → 2 provinces." }
    ],
    1466: [{ type: "graph", nodes: [[1,0,"0"],[2,0,"1"],[3,0,"3"],[3,1,"2"],[0,0,"4"],[0,1,"5"]], edges: [[0,1,"bad"],[1,2,"bad"],[3,2],[4,0],[4,5,"bad"]], directed: true, caption: "Red roads point away from city 0 → reverse 3 roads.", te: "ఎరుపు రోడ్లు 0 నుంచి దూరంగా ఉన్నాయి → 3 రోడ్లు తిప్పాలి." }],
    399: [{ type: "graph", nodes: [[0,0,"a"],[1.4,0,"b"],[2.8,0,"c"]], edges: [[0,1,null,"×2"],[1,2,null,"×3"]], directed: true, caption: "a / c = (a / b) × (b / c) = 2 × 3 = 6.", te: "a / c = 2 × 3 = 6." }],
    1926: [{ type: "grid", values: [["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], maze: true, mark: { "1,2": "hi", "0,2": "good" }, caption: "Blue = entrance [1,2], green = nearest exit [0,2]: 1 step.", te: "నీలం = entrance, ఆకుపచ్చ = దగ్గరి exit: 1 అడుగు." }],
    994: [0, 1, 2, 3, 4].map(minute => ({
      type: "grid",
      values: [
        [[2,1,1],[1,1,0],[0,1,1]], [[2,2,1],[2,1,0],[0,1,1]], [[2,2,2],[2,2,0],[0,1,1]],
        [[2,2,2],[2,2,0],[0,2,1]], [[2,2,2],[2,2,0],[0,2,2]]
      ][minute],
      oranges: true,
      label: `Minute ${minute}`,
      ...(minute === 4 ? { caption: "Rotten oranges spread one step per minute → 4 minutes.", te: "ప్రతి నిమిషం ఒక అడుగు వ్యాపిస్తుంది → 4 నిమిషాలు." } : {})
    })),
    2352: [{ type: "grid", values: [[3,2,1],[1,7,6],[2,7,7]], rowLabels: true, mark: { "2,0": "hi", "2,1": "hi", "2,2": "hi", "0,1": "good", "1,1": "good" }, caption: "Row 2 [2,7,7] equals column 1 [2,7,7] → 1 pair.", te: "Row 2 [2,7,7] = column 1 [2,7,7] → 1 జత." }],
    62: [{ type: "grid", values: [[1,1,1,1,1,1,1],[1,2,3,4,5,6,7],[1,3,6,10,15,21,28]], mark: { "0,0": "hi", "2,6": "good" }, caption: "Each cell = cell above + cell to the left. Bottom-right = 28 paths.", te: "ప్రతి cell = పైది + ఎడమది. చివరి cell = 28 మార్గాలు." }],
    1143: [{ type: "dp", a: "abcde", b: "ace", kind: "lcs", caption: "LCS table: match → diagonal + 1, otherwise max(up, left). Answer 3 ('ace').", te: "LCS పట్టిక: match → diagonal + 1, లేకపోతే max(పైది, ఎడమది). సమాధానం 3." }],
    72: [{ type: "dp", a: "horse", b: "ros", kind: "edit", caption: "Edit-distance table: same letter → diagonal, otherwise 1 + min(diagonal, up, left). Answer 3.", te: "Edit distance పట్టిక: సమానం → diagonal, లేకపోతే 1 + min(...). సమాధానం 3." }],
    790: [{ type: "tiles", boards: [[[0,1,2],[0,1,2]],[[0,1,1],[0,2,2]],[[0,0,2],[1,1,2]],[[0,0,1],[0,1,1]],[[0,1,1],[0,0,1]]], caption: "The 5 ways to tile a 2 × 3 board with dominoes and trominoes.", te: "2 × 3 board ను నింపే 5 విధానాలు." }],
    1137: [{ type: "list", values: ["T0=0","T1=1","T2=1","T3=2","T4=4"], plain: true, mark: { 4: "good" }, caption: "Each value = sum of the previous three.", te: "ప్రతి విలువ = ముందరి మూడింటి మొత్తం." }],
    1004: [{ type: "array", values: [1,1,0,0,1,1,1,0], window: [0, 6], mark: { 2: "med", 3: "med" }, caption: "Window 0..6 flips the two zeros (orange) → 7 ones.", te: "Window 0..6 లో రెండు 0 లు (నారింజ) flip → 7." }],
    643: [{ type: "array", values: [1,12,-5,-6,50,3], window: [1, 4], caption: "Best window [12,-5,-6,50]: sum 51 / 4 = 12.75.", te: "ఉత్తమ window: sum 51 / 4 = 12.75." }],
    724: [{ type: "array", values: [1,7,3,6,5,6], mark: { 3: "good" }, caption: "Left of index 3: 1+7+3 = 11. Right: 5+6 = 11 → pivot 3.", te: "ఎడమ 11 = కుడి 11 → pivot index 3." }],
    238: [{ type: "array", values: [1,2,3,4], label: "nums" }, { type: "array", values: [24,12,8,6], label: "answer", mark: { 0: "good", 1: "good", 2: "good", 3: "good" }, caption: "answer[i] = product of everything except nums[i].", te: "answer[i] = nums[i] తప్ప మిగతా అన్నింటి గుణితం." }],
    283: [{ type: "array", values: [0,1,0,3,12], label: "Before", mark: { 0: "med", 2: "med" } }, { type: "array", values: [1,3,12,0,0], label: "After", mark: { 3: "med", 4: "med" }, caption: "Non-zeros keep their order; zeros move to the end.", te: "0 కానివి క్రమం మార్చవు; 0 లు చివరకు." }],
    739: [{ type: "bars", values: [73,74,75,71,69,72,76,73], base: 65, spans: [1,1,4,2,1,1,0,0], spanLabel: "wait", caption: "Wait = days until a warmer temperature (0 = never): [1,1,4,2,1,1,0,0].", te: "Wait = వెచ్చని రోజు కోసం ఆగాల్సిన రోజులు (0 = రాదు): [1,1,4,2,1,1,0,0]." }],
    901: [{ type: "bars", values: [100,80,60,70,60,75,85], base: 40, spans: [1,1,1,2,1,4,6], caption: "Span = consecutive days back (including today) with price ≤ today.", te: "Span = వెనక్కి, ఈరోజు ధర కంటే తక్కువ/సమానమైన వరుస రోజులు." }],
    435: [{ type: "intervals", values: [[1,2],[2,3],[3,4],[1,3]], mark: { 3: "bad" }, caption: "Remove [1,3] (red) and the rest don't overlap → 1.", te: "[1,3] (ఎరుపు) తొలగిస్తే overlap లేదు → 1." }],
    452: [{ type: "intervals", values: [[10,16],[2,8],[1,6],[7,12]], shots: [6, 12], caption: "Arrows at x = 6 and x = 12 burst all balloons → 2.", te: "x = 6, x = 12 వద్ద బాణాలు → 2." }]
  };

  Object.assign(problemDiagrams, {
    1768: [
      { type: "array", values: ["a","b","c"], label: "word1", mark: { 0: "hi", 1: "hi", 2: "hi" } },
      { type: "array", values: ["p","q","r"], label: "word2", mark: { 0: "good", 1: "good", 2: "good" } },
      { type: "array", values: ["a","p","b","q","c","r"], label: "result", mark: { 0: "hi", 1: "good", 2: "hi", 3: "good", 4: "hi", 5: "good" }, caption: "Take one letter from word1 (blue), then one from word2 (green), and repeat.", te: "word1 (నీలం) నుంచి ఒకటి, word2 (ఆకుపచ్చ) నుంచి ఒకటి — మళ్లీ మళ్లీ." }
    ],
    1071: [
      { type: "array", values: ["A","B","C","A","B","C"], label: "str1", mark: { 0: "hi", 1: "hi", 2: "hi", 3: "good", 4: "good", 5: "good" } },
      { type: "array", values: ["A","B","C"], label: "str2", mark: { 0: "hi", 1: "hi", 2: "hi" }, caption: "str1 = 'ABC' × 2 and str2 = 'ABC' × 1, so 'ABC' divides both.", te: "str1 = 'ABC' × 2, str2 = 'ABC' × 1 → 'ABC' రెండింటినీ భాగిస్తుంది." }
    ],
    1431: [
      { type: "array", values: [2,3,5,1,3], label: "candies (max = 5)", mark: { 2: "hi" } },
      { type: "array", values: [5,6,8,4,6], label: "candies + 3", mark: { 0: "good", 1: "good", 2: "good", 3: "bad", 4: "good" }, caption: "Green reach the max 5 → true; red (4) does not → false.", te: "ఆకుపచ్చ max 5 చేరాయి → true; ఎరుపు (4) చేరలేదు → false." }
    ],
    605: [
      { type: "array", values: [1,0,0,0,1], label: "Before", mark: { 0: "med", 4: "med" } },
      { type: "array", values: [1,0,1,0,1], label: "After planting", mark: { 0: "med", 2: "good", 4: "med" }, caption: "Index 2 is empty with empty neighbours, so one flower fits → true.", te: "Index 2 మరియు దాని పొరుగులు ఖాళీ → ఒక పువ్వు పెట్టవచ్చు → true." }
    ],
    345: [
      { type: "array", values: ["h","e","l","l","o"], label: "Before", mark: { 1: "med", 4: "med" } },
      { type: "array", values: ["h","o","l","l","e"], label: "After", mark: { 1: "med", 4: "med" }, caption: "Only the vowels (orange) swap places; the other letters stay put.", te: "అచ్చులు (నారింజ) మాత్రమే స్థానాలు మార్చుకుంటాయి." }
    ],
    151: [
      { type: "array", values: ["the","sky","is","blue"], label: "words" },
      { type: "array", values: ["blue","is","sky","the"], label: "reversed", mark: { 0: "good", 1: "good", 2: "good", 3: "good" }, caption: "Split into words, reverse their order, join with single spaces.", te: "పదాలుగా విడగొట్టి, క్రమం తిప్పి, ఒక్క space తో కలపండి." }
    ],
    334: [{ type: "array", values: [2,1,5,0,4,6], mark: { 3: "good", 4: "good", 5: "good" }, caption: "0 < 4 < 6 at indices 3 < 4 < 5 → an increasing triplet exists.", te: "0 < 4 < 6 (indices 3, 4, 5) → true." }],
    443: [
      { type: "array", values: ["a","a","b","b","c","c","c"], label: "Before", mark: { 0: "hi", 1: "hi", 2: "good", 3: "good", 4: "med", 5: "med", 6: "med" } },
      { type: "array", values: ["a","2","b","2","c","3"], label: "After (length 6)", mark: { 0: "hi", 1: "hi", 2: "good", 3: "good", 4: "med", 5: "med" }, caption: "Each group becomes letter + count: aa → a2, bb → b2, ccc → c3.", te: "ప్రతి గుంపు అక్షరం + count: aa → a2, bb → b2, ccc → c3." }
    ],
    392: [
      { type: "array", values: ["a","b","c"], label: "s", mark: { 0: "good", 1: "good", 2: "good" } },
      { type: "array", values: ["a","h","b","g","d","c"], label: "t", mark: { 0: "good", 2: "good", 5: "good" }, caption: "a, b, c appear in t in the same order (green) → true.", te: "a, b, c అదే క్రమంలో t లో ఉన్నాయి → true." }
    ],
    1679: [{ type: "array", values: [1,2,3,4], mark: { 0: "hi", 3: "hi", 1: "good", 2: "good" }, caption: "Pairs (1, 4) and (2, 3) both sum to k = 5 → 2 operations.", te: "(1, 4), (2, 3) రెండూ 5 → 2 operations." }],
    1456: [{ type: "array", values: ["a","b","c","i","i","i","d","e","f"], window: [3, 5], mark: { 0: "med", 3: "med", 4: "med", 5: "med", 7: "med" }, caption: "Window 'iii' (k = 3) holds 3 vowels — the maximum.", te: "'iii' window లో 3 అచ్చులు — గరిష్ఠం." }],
    1493: [{ type: "array", values: [1,1,0,1], window: [0, 3], mark: { 2: "bad" }, caption: "Delete the 0 (red) → [1,1,1] → length 3.", te: "0 (ఎరుపు) తొలగిస్తే [1,1,1] → 3." }],
    1732: [
      { type: "array", values: [-5,1,5,0,-7], label: "gain" },
      { type: "array", values: [0,-5,-4,1,1,-6], label: "altitude", mark: { 3: "good", 4: "good" }, caption: "Start at 0 and keep adding gains. Highest altitude = 1.", te: "0 నుంచి gains కలుపుతూ వెళ్తే అత్యధిక ఎత్తు 1." }
    ],
    2215: [
      { type: "array", values: [1,2,3], label: "nums1", mark: { 0: "hi", 2: "hi" } },
      { type: "array", values: [2,4,6], label: "nums2", mark: { 1: "good", 2: "good" }, caption: "2 is in both. Only-in-nums1: [1,3]; only-in-nums2: [4,6].", te: "2 రెండింటిలో ఉంది. nums1 మాత్రమే: [1,3]; nums2 మాత్రమే: [4,6]." }
    ],
    1207: [
      { type: "array", values: [1,2,2,1,1,3], label: "arr", mark: { 0: "hi", 3: "hi", 4: "hi", 1: "good", 2: "good", 5: "med" } },
      { type: "array", values: ["1→3","2→2","3→1"], label: "counts", mark: { 0: "hi", 1: "good", 2: "med" }, caption: "Counts 3, 2, 1 are all different → true.", te: "Counts 3, 2, 1 అన్నీ వేర్వేరు → true." }
    ],
    1657: [
      { type: "array", values: ["a","b","c"], label: "word1" },
      { type: "array", values: ["b","c","a"], label: "word2", caption: "Same letters {a,b,c}, same counts {1,1,1} → swaps are enough → true.", te: "ఒకే అక్షరాలు, ఒకే counts → true." }
    ],
    2390: [
      { type: "array", values: ["l","e","e","t","*","*","c","o","d","*","e"], mark: { 2: "bad", 3: "bad", 4: "med", 5: "med", 8: "bad", 9: "med" }, label: "s" },
      { type: "array", values: ["l","e","c","o","e"], label: "result", mark: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good" }, caption: "Each * (orange) removes the closest letter on its left (red).", te: "ప్రతి * (నారింజ) దాని ఎడమ దగ్గరి అక్షరాన్ని (ఎరుపు) తొలగిస్తుంది." }
    ],
    735: [
      { type: "array", values: ["5 →","10 →","← 5"], label: "asteroids", mark: { 2: "bad" } },
      { type: "array", values: ["5 →","10 →"], label: "after", caption: "10 meets -5; 10 is bigger, so -5 explodes → [5,10].", te: "10, -5 ఢీ; 10 పెద్దది కాబట్టి -5 పేలుతుంది → [5,10]." }
    ],
    394: [
      { type: "array", values: ["3","[","a","2","[","c","]","]"], label: "s", mark: { 0: "hi", 3: "good", 1: "hi", 7: "hi", 4: "good", 6: "good" } },
      { type: "array", values: ["acc","acc","acc"], label: "decoded", caption: "Inner 2[c] → 'cc', so a2[c] → 'acc'; outer 3[...] → 'accaccacc'.", te: "లోపలి 2[c] → 'cc', a2[c] → 'acc', 3[...] → 'accaccacc'." }
    ],
    933: [{ type: "array", values: [1,100,3001,3002], window: [1, 3], mark: { 0: "bad" }, caption: "At ping(3002) the window is [2, 3002]; 1 is too old (red) → 3 calls.", te: "ping(3002) వద్ద పరిధి [2, 3002]; 1 పాతది → 3." }],
    649: [{ type: "array", values: ["R","D","D"], mark: { 0: "hi", 1: "bad", 2: "good" }, caption: "R bans the first D; the second D then bans R → 'Dire' wins.", te: "R మొదటి D ని ban; రెండో D, R ని ban → 'Dire'." }],
    215: [{ type: "array", values: [1,2,3,4,5,6], label: "sorted", mark: { 4: "good" }, caption: "k = 2 → index n − k = 4 in sorted order → 5.", te: "k = 2 → sort అయిన array లో index 4 → 5." }],
    2336: [{ type: "list", values: [1,2,3,4,5,"…"], plain: true, mark: { 0: "bad", 1: "bad" }, caption: "addBack(2) does nothing (2 is still there). Pops return 1, then 2.", te: "addBack(2) ఏమీ చేయదు. pop → 1, తర్వాత 2." }],
    2542: [
      { type: "array", values: [1,3,3,2], label: "nums1", mark: { 0: "good", 2: "good", 3: "good" } },
      { type: "array", values: [2,1,3,4], label: "nums2", mark: { 0: "good", 2: "good", 3: "good" }, caption: "Pick indices 0, 2, 3: (1 + 3 + 2) × min(2, 3, 4) = 6 × 2 = 12.", te: "Indices 0, 2, 3: (1 + 3 + 2) × 2 = 12." }
    ],
    2462: [{ type: "array", values: [17,12,10,2,7,2,11,20,8], mark: { 0: "hi", 1: "hi", 2: "hi", 3: "good", 4: "good", 5: "good", 6: "hi", 7: "hi", 8: "hi" }, caption: "Blue = candidate groups at both ends. Hired (green): 2 + 2 + 7 = 11.", te: "నీలం = రెండు చివరల candidates. Hire (ఆకుపచ్చ): 2 + 2 + 7 = 11." }],
    374: [{ type: "array", values: [1,2,3,4,5,6,7,8,9,10], mark: { 4: "med", 7: "med", 5: "good" }, caption: "Guess 5 (too low) → guess 8 (too high) → guess 6 ✓.", te: "5 (తక్కువ) → 8 (ఎక్కువ) → 6 ✓." }],
    2300: [{ type: "array", values: [1,2,3,4,5], label: "potions (spell = 5)", mark: { 0: "bad", 1: "good", 2: "good", 3: "good", 4: "good" }, caption: "5 × potion ≥ 7 from potion 2 onward → 4 successful pairs.", te: "potion 2 నుంచి 5 × potion ≥ 7 → 4 జతలు." }],
    162: [{ type: "bars", values: [1,2,3,1], base: 0, pick: [2, 2], caption: "3 at index 2 is bigger than both neighbours → peak index 2.", te: "Index 2 లోని 3 రెండు పొరుగుల కంటే పెద్దది → peak 2." }],
    875: [
      { type: "array", values: [3,6,7,11], label: "piles" },
      { type: "array", values: [1,2,2,3], label: "hours at k = 4", mark: { 0: "good", 1: "good", 2: "good", 3: "good" }, caption: "At speed 4: 1 + 2 + 2 + 3 = 8 hours ≤ h = 8. Speed 3 needs 10 → answer 4.", te: "వేగం 4: 8 గంటలు ≤ 8. వేగం 3 కి 10 → సమాధానం 4." }
    ],
    17: [
      { type: "grid", values: [["1","2 abc","3 def"],["4 ghi","5 jkl","6 mno"],["7 pqrs","8 tuv","9 wxyz"],["*","0","#"]], cell: 42, cellW: 72, mark: { "0,1": "hi", "0,2": "hi" }, label: "Phone keypad" },
      { type: "array", values: ["ad","ae","af","bd","be","bf","cd","ce","cf"], label: "result", caption: "'2' → a/b/c and '3' → d/e/f give 3 × 3 = 9 combinations.", te: "'2' → a/b/c, '3' → d/e/f → 3 × 3 = 9 combinations." }
    ],
    216: [{ type: "array", values: [1,2,3,4,5,6,7,8,9], mark: { 0: "good", 1: "good", 3: "good" }, caption: "Pick k = 3 different digits that sum to 7: 1 + 2 + 4.", te: "3 వేర్వేరు అంకెలు, మొత్తం 7: 1 + 2 + 4." }],
    746: [{ type: "array", values: [10,15,20,"top"], mark: { 1: "good", 3: "hi" }, caption: "Start at index 1, pay 15, jump two steps to the top → 15.", te: "Index 1 నుంచి 15 చెల్లించి రెండు మెట్లు దూకితే top → 15." }],
    198: [{ type: "array", values: [1,2,3,1], label: "houses", mark: { 0: "good", 2: "good" }, caption: "Rob houses 0 and 2 (not adjacent): 1 + 3 = 4.", te: "ఇళ్లు 0, 2 (పక్కపక్క కాదు): 1 + 3 = 4." }],
    714: [{ type: "array", values: [1,3,2,8,4,9], label: "prices", mark: { 0: "hi", 3: "good", 4: "hi", 5: "good" }, caption: "Buy 1 → sell 8 (5 after fee), buy 4 → sell 9 (3 after fee) = 8.", te: "1 కొని 8 అమ్ము (fee తర్వాత 5), 4 కొని 9 అమ్ము (3) = 8." }],
    338: [
      { type: "array", values: ["0","1","10","11","100","101"], label: "binary of 0..5" },
      { type: "array", values: [0,1,1,2,1,2], label: "count of 1s", mark: { 3: "good", 5: "good" }, caption: "Count the 1-bits of every number from 0 to 5.", te: "0 నుంచి 5 వరకు ప్రతి సంఖ్యలోని 1-bits." }
    ],
    136: [{ type: "array", values: [4,1,2,1,2], mark: { 0: "good", 1: "med", 3: "med", 2: "hi", 4: "hi" }, caption: "Pairs (1,1) and (2,2) cancel with XOR; 4 is left.", te: "(1,1), (2,2) XOR తో రద్దు; 4 మిగులుతుంది." }],
    1318: [{ type: "grid", values: [[0,1,0],[1,1,0],[1,1,0],[1,0,1]], rowNames: ["a = 2","b = 6","a OR b","c = 5"], colNames: ["bit 2","bit 1","bit 0"], mark: { "0,1": "bad", "1,1": "bad", "0,2": "med", "3,0": "hi", "3,1": "hi", "3,2": "hi" }, caption: "Bit 1: c is 0 but a and b are 1 → flip both (red). Bit 0: c is 1 but both are 0 → flip one (orange). Total 3.", te: "Bit 1: రెండూ flip (ఎరుపు). Bit 0: ఒకటి flip (నారింజ). మొత్తం 3." }],
    208: [{ type: "tree", values: ["•","a",null,"p",null,"p",null,"l",null,"e"], mark: { 5: "hi", 9: "good" }, caption: "insert('apple') makes one path a → p → p → l → e. 'e' marks a word end (green); 'app' is only a prefix (blue).", te: "'apple' ఒక మార్గం; 'e' వద్ద పదం ముగింపు (ఆకుపచ్చ); 'app' prefix మాత్రమే (నీలం)." }],
    1268: [{ type: "list", values: ["mobile","moneypot","monitor","mouse","mousepad"], plain: true, mark: { 3: "good", 4: "good" }, label: "Sorted products", caption: "After sorting, words sharing a prefix sit together. For 'mou' the suggestions are mouse, mousepad.", te: "Sort చేస్తే ఒకే prefix పదాలు పక్కపక్కనే; 'mou' కు mouse, mousepad." }]
  });

  const svgEscape = value => String(value).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  let dgSerial = 0;
  const svgWrap = (width, height, body) => {
    const id = ++dgSerial;
    body = body.split("url(#dgArrow)").join(`url(#dgArrow${id})`).split("url(#dgArrowBad)").join(`url(#dgArrowBad${id})`);
    return `<svg class="dg-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" xmlns="http://www.w3.org/2000/svg"><defs><marker id="dgArrow${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-arrowhead"/></marker><marker id="dgArrowBad${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-arrowhead-bad"/></marker></defs>${body}</svg>`;
  };
  const dgText = (x, y, text, cls = "dg-text") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle" dominant-baseline="central">${svgEscape(text)}</text>`;

  const drawTree = fig => {
    const nodes = [];
    const values = fig.values;
    if (!values.length || values[0] === null) return "";
    const root = { value: values[0], pos: 0, depth: 0 };
    nodes.push(root);
    const queue = [root];
    let i = 1;
    while (queue.length && i < values.length) {
      const node = queue.shift();
      for (const side of ["left", "right"]) {
        if (i < values.length && values[i] !== null) {
          const child = { value: values[i], pos: i, depth: node.depth + 1 };
          node[side] = child; nodes.push(child); queue.push(child);
        }
        i++;
      }
    }
    let order = 0;
    const inorder = node => { if (!node) return; inorder(node.left); node.x = order++; inorder(node.right); };
    inorder(root);
    const maxDepth = Math.max(...nodes.map(n => n.depth));
    const gapX = 46, gapY = 62, pad = 28, extra = fig.levelSums ? 90 : fig.rightEye ? 50 : 0;
    const width = Math.max(order * gapX + pad * 2 - gapX + 40, 120) + extra;
    const height = maxDepth * gapY + pad * 2 + 4;
    const px = n => pad + 20 + n.x * gapX, py = n => pad + n.depth * gapY;
    let edges = "", circles = "";
    nodes.forEach(n => {
      ["left", "right"].forEach(side => {
        if (n[side]) edges += `<line x1="${px(n)}" y1="${py(n)}" x2="${px(n[side])}" y2="${py(n[side])}" class="dg-edge"/>`;
      });
      const isLeaf = !n.left && !n.right;
      const cls = (fig.mark && fig.mark[n.pos]) || (fig.leaves && isLeaf ? "good" : "");
      circles += `<circle cx="${px(n)}" cy="${py(n)}" r="17" class="dg-node ${cls ? "dg-" + cls : ""}"/>` + dgText(px(n), py(n), n.value);
    });
    let side = "";
    if (fig.levelSums || fig.rightEye) {
      const sx = width - extra + 18;
      for (let d = 0; d <= maxDepth; d++) {
        const level = nodes.filter(n => n.depth === d);
        const label = fig.levelSums ? `L${d + 1}: ${level.reduce((s, n) => s + n.value, 0)}` : "◀ 👁";
        side += dgText(sx + 30, pad + d * gapY, label, "dg-text dg-small");
      }
    }
    return svgWrap(width, height, edges + circles + side);
  };

  const drawList = fig => {
    const box = fig.plain ? Math.max(64, Math.max(...fig.values.map(v => String(v).length)) * 8 + 16) : 40, gap = 34, pad = 14;
    const n = fig.values.length;
    const width = pad * 2 + n * box + (n - 1) * gap + (fig.plain ? 0 : 50);
    const height = fig.twins ? 104 : 64;
    const y = 18;
    let body = "";
    fig.values.forEach((value, i) => {
      const x = pad + i * (box + gap);
      const cls = fig.mark && fig.mark[i];
      body += `<rect x="${x}" y="${y}" width="${box}" height="36" rx="${fig.plain ? 6 : 18}" class="dg-node ${cls ? "dg-" + cls : ""}"/>` + dgText(x + box / 2, y + 18, value);
      if (i < n - 1) body += `<line x1="${x + box + 3}" y1="${y + 18}" x2="${x + box + gap - 3}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>`;
    });
    if (!fig.plain) {
      const x = pad + n * (box + gap) - gap + 8;
      body += `<line x1="${x}" y1="${y + 18}" x2="${x + 18}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>` + dgText(x + 34, y + 18, "null", "dg-text dg-small");
    }
    if (fig.twins) {
      for (let i = 0; i < n / 2; i++) {
        const a = pad + i * (box + gap) + box / 2, b = pad + (n - 1 - i) * (box + gap) + box / 2;
        const depth = 22 + (n / 2 - i) * 12;
        body += `<path d="M${a} ${y + 38} Q${(a + b) / 2} ${y + 38 + depth * 1.4} ${b} ${y + 38}" class="dg-edge dg-dashed" fill="none"/>`;
      }
    }
    return svgWrap(width, height, body);
  };

  const drawArray = fig => {
    const n = fig.values.length, pad = 14;
    const box = Math.max(42, Math.max(...fig.values.map(v => String(v).length)) * 8 + 14);
    const width = pad * 2 + n * box, height = 80;
    let body = "";
    if (fig.window) {
      const [a, b] = fig.window;
      body += `<rect x="${pad + a * box - 4}" y="10" width="${(b - a + 1) * box + 8}" height="50" rx="8" class="dg-window"/>`;
    }
    fig.values.forEach((value, i) => {
      const x = pad + i * box, cls = fig.mark && fig.mark[i];
      body += `<rect x="${x}" y="16" width="${box}" height="38" class="dg-node ${cls ? "dg-" + cls : ""}"/>` + dgText(x + box / 2, 35, value) + dgText(x + box / 2, 68, i, "dg-text dg-index");
    });
    return svgWrap(width, height, body);
  };

  const drawGrid = fig => {
    const rows = fig.values.length, cols = fig.values[0].length;
    const cell = fig.cell || (fig.oranges ? 34 : 40);
    const padX = fig.rowNames ? 64 : fig.rowLabels ? 30 : 12, padY = fig.rowLabels || fig.colNames ? 30 : 12;
    const cellW = fig.cellW || cell;
    const width = padX + cols * cellW + 12, height = padY + rows * cell + 12;
    let body = "";
    if (fig.rowLabels || fig.colNames) {
      for (let c = 0; c < cols; c++) body += dgText(padX + c * cellW + cellW / 2, padY / 2 + 2, fig.colNames ? fig.colNames[c] : c, "dg-text dg-index");
    }
    if (fig.rowLabels || fig.rowNames) {
      for (let r = 0; r < rows; r++) body += dgText(padX / 2, padY + r * cell + cell / 2, fig.rowNames ? fig.rowNames[r] : r, fig.rowNames ? "dg-text dg-small" : "dg-text dg-index");
    }
    fig.values.forEach((row, r) => row.forEach((value, c) => {
      const x = padX + c * cellW, y = padY + r * cell;
      let cls = (fig.mark && fig.mark[`${r},${c}`]) || "";
      let label = value;
      if (fig.maze) { if (value === "+") { cls = cls || "wall"; label = ""; } else label = cls === "hi" ? "IN" : cls === "good" ? "EXIT" : ""; }
      if (fig.oranges) { cls = value === 2 ? "rotten" : value === 1 ? "fresh" : "empty"; label = ""; }
      body += `<rect x="${x}" y="${y}" width="${cellW}" height="${cell}" class="dg-cell ${cls ? "dg-" + cls : ""}"/>`;
      if (fig.oranges && value) body += `<circle cx="${x + cell / 2}" cy="${y + cell / 2}" r="11" class="dg-orange-${value === 2 ? "rotten" : "fresh"}"/>`;
      else if (label !== "") body += dgText(x + cellW / 2, y + cell / 2, label, fig.maze || fig.cellW ? "dg-text dg-small" : "dg-text");
    }));
    return svgWrap(width, height, body);
  };

  const drawGraph = fig => {
    const unit = 90, pad = 30;
    const maxX = Math.max(...fig.nodes.map(n => n[0])), maxY = Math.max(...fig.nodes.map(n => n[1]));
    const width = pad * 2 + maxX * unit + 10, height = pad * 2 + maxY * unit;
    const pos = fig.nodes.map(([x, y]) => [pad + 5 + x * unit, pad + y * unit]);
    let body = "";
    fig.edges.forEach(([a, b, cls, label]) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      const marker = fig.directed ? ` marker-end="url(#${cls === "bad" ? "dgArrowBad" : "dgArrow"})"` : "";
      body += `<line x1="${x1 + ux * 19}" y1="${y1 + uy * 19}" x2="${x2 - ux * 21}" y2="${y2 - uy * 21}" class="dg-edge ${cls ? "dg-edge-" + cls : ""}"${marker}/>`;
      if (label) body += dgText((x1 + x2) / 2, (y1 + y2) / 2 - 11, label, "dg-text dg-small");
    });
    fig.nodes.forEach(([, , name], i) => {
      const cls = fig.mark && fig.mark[i];
      body += `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="18" class="dg-node ${cls ? "dg-" + cls : ""}"/>` + dgText(pos[i][0], pos[i][1], name);
    });
    return svgWrap(width, height, body);
  };

  const drawBars = fig => {
    const n = fig.values.length, bar = 34, pad = 16, chart = 150;
    const base = fig.base || 0, max = Math.max(...fig.values);
    const scale = value => ((value - base) / (max - base)) * chart;
    const top = fig.arrows ? 46 : 14;
    const width = pad * 2 + n * bar, height = top + chart + (fig.spans ? 50 : 30);
    const floor = top + chart;
    let body = "";
    if (fig.pick) {
      const [a, b] = fig.pick, level = Math.min(fig.values[a], fig.values[b]);
      body += `<rect x="${pad + a * bar + bar / 2}" y="${floor - scale(level)}" width="${(b - a) * bar}" height="${scale(level)}" class="dg-water"/>`;
    }
    fig.values.forEach((value, i) => {
      const x = pad + i * bar + 5, h = scale(value);
      const cls = fig.pick && fig.pick.includes(i) ? "dg-bar-hi" : "dg-bar";
      body += `<rect x="${x}" y="${floor - h}" width="${bar - 10}" height="${h}" class="${cls}"/>` + dgText(x + (bar - 10) / 2, floor - h - 8, value, "dg-text dg-small") + dgText(x + (bar - 10) / 2, floor + 12, i, "dg-text dg-index");
      if (fig.spans) body += dgText(x + (bar - 10) / 2, floor + 32, `${fig.spanLabel || "span"} ${fig.spans[i]}`, "dg-text dg-small");
    });
    (fig.arrows || []).forEach(([a, b], k) => {
      const x1 = pad + a * bar + bar / 2, x2 = pad + b * bar + bar / 2, y = 10 + (k % 2) * 14 + (b - a > 1 ? 0 : 14);
      body += `<path d="M${x1} ${y + 18} Q${(x1 + x2) / 2} ${y - 4} ${x2} ${y + 18}" class="dg-edge" fill="none" marker-end="url(#dgArrow)"/>`;
    });
    body += `<line x1="${pad}" y1="${floor}" x2="${width - pad}" y2="${floor}" class="dg-edge"/>`;
    return svgWrap(width, height, body);
  };

  const drawIntervals = fig => {
    const all = fig.values.flat(), lo = Math.min(...all), hi = Math.max(...all);
    const unit = Math.min(60, 480 / (hi - lo)), pad = 24, rowH = 26;
    const width = pad * 2 + (hi - lo) * unit, height = 20 + fig.values.length * rowH + 30;
    const X = v => pad + (v - lo) * unit;
    let body = "";
    (fig.shots || []).forEach(s => {
      body += `<line x1="${X(s)}" y1="6" x2="${X(s)}" y2="${height - 24}" class="dg-shot"/>` + dgText(X(s), height - 14, `↑ x=${s}`, "dg-text dg-small");
    });
    fig.values.forEach(([a, b], i) => {
      const cls = fig.mark && fig.mark[i];
      const y = 16 + i * rowH;
      body += `<rect x="${X(a)}" y="${y}" width="${(b - a) * unit}" height="16" rx="8" class="dg-node ${cls ? "dg-" + cls : "dg-hi"}"/>` + dgText((X(a) + X(b)) / 2, y + 8, `[${a},${b}]`, "dg-text dg-small");
    });
    if (!fig.shots) for (let v = lo; v <= hi; v++) body += dgText(X(v), height - 14, v, "dg-text dg-index");
    return svgWrap(width, height, body);
  };

  const drawDp = fig => {
    const a = fig.a, b = fig.b, rows = a.length + 1, cols = b.length + 1;
    const table = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => fig.kind === "edit" ? (i === 0 ? j : j === 0 ? i : 0) : 0));
    for (let i = 1; i < rows; i++) for (let j = 1; j < cols; j++) {
      table[i][j] = fig.kind === "lcs"
        ? (a[i - 1] === b[j - 1] ? table[i - 1][j - 1] + 1 : Math.max(table[i - 1][j], table[i][j - 1]))
        : (a[i - 1] === b[j - 1] ? table[i - 1][j - 1] : 1 + Math.min(table[i - 1][j - 1], table[i - 1][j], table[i][j - 1]));
    }
    const cell = 34, pad = 40;
    const width = pad + cols * cell + 10, height = pad + rows * cell + 10;
    let body = "";
    [" ", ...b].forEach((ch, j) => body += dgText(pad + j * cell + cell / 2, pad / 2 + 4, j === 0 ? "∅" : ch, "dg-text dg-head"));
    [" ", ...a].forEach((ch, i) => body += dgText(pad / 2, pad + i * cell + cell / 2, i === 0 ? "∅" : ch, "dg-text dg-head"));
    table.forEach((row, i) => row.forEach((value, j) => {
      const match = i > 0 && j > 0 && a[i - 1] === b[j - 1];
      const answer = i === rows - 1 && j === cols - 1;
      body += `<rect x="${pad + j * cell}" y="${pad + i * cell}" width="${cell}" height="${cell}" class="dg-cell ${answer ? "dg-good" : match ? "dg-hi" : ""}"/>` + dgText(pad + j * cell + cell / 2, pad + i * cell + cell / 2, value);
    }));
    return svgWrap(width, height, body);
  };

  const drawTiles = fig => {
    const cell = 26, gap = 22, pad = 10, colors = ["dg-tile0", "dg-tile1", "dg-tile2"];
    const boardW = 3 * cell;
    const width = pad * 2 + fig.boards.length * boardW + (fig.boards.length - 1) * gap, height = pad * 2 + 2 * cell;
    let body = "";
    fig.boards.forEach((board, k) => {
      const ox = pad + k * (boardW + gap);
      board.forEach((row, r) => row.forEach((piece, c) => {
        body += `<rect x="${ox + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" class="${colors[piece]}"/>`;
        if (c < 2 && board[r][c + 1] !== piece) body += `<line x1="${ox + (c + 1) * cell}" y1="${pad + r * cell}" x2="${ox + (c + 1) * cell}" y2="${pad + (r + 1) * cell}" class="dg-tile-border"/>`;
        if (r === 0 && board[1][c] !== piece) body += `<line x1="${ox + c * cell}" y1="${pad + cell}" x2="${ox + (c + 1) * cell}" y2="${pad + cell}" class="dg-tile-border"/>`;
      }));
      body += `<rect x="${ox}" y="${pad}" width="${boardW}" height="${2 * cell}" class="dg-tile-frame"/>`;
    });
    return svgWrap(width, height, body);
  };

  const diagramDrawers = { tree: drawTree, list: drawList, array: drawArray, grid: drawGrid, graph: drawGraph, bars: drawBars, intervals: drawIntervals, dp: drawDp, tiles: drawTiles };

  const renderProblemDiagrams = (slot, number, language) => {
    const figures = problemDiagrams[number];
    slot.replaceChildren();
    slot.hidden = !figures;
    if (!figures) return;
    const heading = document.createElement("h3");
    heading.textContent = language === "te" ? "చిత్రం (Diagram)" : "Diagram";
    const row = document.createElement("div");
    row.className = "dg-row";
    const captions = [];
    figures.forEach(fig => {
      const figure = document.createElement("figure");
      figure.className = "dg-figure";
      figure.innerHTML = diagramDrawers[fig.type](fig);
      if (fig.label) {
        const label = document.createElement("figcaption");
        label.textContent = fig.label;
        figure.prepend(label);
      }
      row.appendChild(figure);
      const text = language === "te" ? fig.te || fig.caption : fig.caption;
      if (text) captions.push(text);
    });
    slot.append(heading, row);
    captions.forEach(text => {
      const p = document.createElement("p");
      p.className = "dg-caption";
      p.textContent = text;
      slot.appendChild(p);
    });
  };
  // ---- Detailed step-by-step algorithm for every problem (matches the "Best" code) ----
  // Each step: "Title | what to do and why"
  const detailedAlgorithmSteps = {
    1768: [
      "Create the result | Make an empty list `answer` to collect characters (joining once at the end is faster than repeated string +).",
      "Loop over positions | Run i from 0 to max(word1.length, word2.length) − 1 so the longer word's tail is also covered.",
      "Take from word1 | If i < word1.length, push word1[i].",
      "Take from word2 | If i < word2.length, push word2[i] — this keeps the alternating order word1, word2, word1, …",
      "Leftovers handle themselves | When one word runs out, its check fails and only the other word keeps adding characters.",
      "Return | Join `answer` into a string and return it."
    ],
    1071: [
      "Check compatibility | If str1 + str2 !== str2 + str1, no common divisor string exists → return \"\".",
      "Why this works | Both strings are built from the same base X only when concatenating in either order gives the same text.",
      "Compute gcd of lengths | Use Euclid: while b ≠ 0, (a, b) = (b, a % b). Start with a = str1.length, b = str2.length.",
      "Pick the prefix | The largest base length that divides both lengths is gcd(len1, len2).",
      "Return | Return str1.slice(0, gcd)."
    ],
    1431: [
      "Find the current maximum | max = Math.max(...candies) — one pass over the list.",
      "Check each child | For every count, compute count + extraCandies.",
      "Compare | If count + extraCandies ≥ max, that child can have the greatest number → true, otherwise false.",
      "Return | Return the list of booleans in the same order as the children."
    ],
    605: [
      "Scan each plot | Loop i over flowerbed while n > 0 (stop early once all flowers are placed).",
      "Is it empty? | Only consider positions where flowerbed[i] === 0.",
      "Check the left neighbour | i === 0 (no left plot) or flowerbed[i − 1] === 0.",
      "Check the right neighbour | i === last index (no right plot) or flowerbed[i + 1] === 0.",
      "Plant greedily | If all three hold, set flowerbed[i] = 1 and decrease n. Planting as early as possible never hurts later spots.",
      "Return | Return n === 0 (all requested flowers were planted)."
    ],
    345: [
      "Prepare | Convert s to a character array (strings are immutable) and define the vowel set aeiouAEIOU.",
      "Place two pointers | left = 0, right = length − 1.",
      "Move left to a vowel | While left < right and chars[left] is not a vowel, left++.",
      "Move right to a vowel | While left < right and chars[right] is not a vowel, right--.",
      "Swap | Swap chars[left] and chars[right], then left++ and right--.",
      "Repeat until they meet | Loop while left < right.",
      "Return | Join the array back into a string."
    ],
    151: [
      "Start from the end | words = [], i = s.length − 1. Reading backwards gives the words already in reversed order.",
      "Skip spaces | While i ≥ 0 and s[i] is a space, i--. If i < 0, stop.",
      "Mark the word end | end = i.",
      "Find the word start | While i ≥ 0 and s[i] is not a space, i--.",
      "Save the word | words.push(s.slice(i + 1, end + 1)).",
      "Repeat | Continue while i ≥ 0 (extra spaces are skipped automatically).",
      "Return | Return words.join(\" \") — exactly one space between words."
    ],
    238: [
      "Create the answer array | answer = new Array(n).fill(1).",
      "Left pass (prefix) | prefix = 1. For i from 0 to n − 1: answer[i] = prefix (product of everything left of i), then prefix *= nums[i].",
      "Right pass (suffix) | suffix = 1. For i from n − 1 down to 0: answer[i] *= suffix (multiply in everything right of i), then suffix *= nums[i].",
      "No division needed | Each answer[i] = (left product) × (right product), which also works when nums contains 0.",
      "Return | Return answer."
    ],
    334: [
      "Initialize | first = Infinity, second = Infinity.",
      "Read each number x | Process the array from left to right.",
      "Smallest so far? | If x ≤ first, set first = x (a better starting value).",
      "Second smallest? | Else if x ≤ second, set second = x (a value bigger than some earlier first).",
      "Found the third | Else x > second > first in order → return true.",
      "Finish | If the loop ends, return false."
    ],
    443: [
      "Set pointers | read = 0 (where we read), write = 0 (where we write the compressed result).",
      "Find a run | Let end = read; while end < n and chars[end] === chars[read], end++. The run length is end − read.",
      "Write the character | chars[write++] = chars[read].",
      "Write the count | If length > 1, write each digit of String(length) at chars[write++] (handles 10, 12, …).",
      "Jump to the next run | read = end.",
      "Repeat | Continue while read < n.",
      "Return | Return write — the new length of the compressed array."
    ],
    283: [
      "Set write pointer | write = 0 — where the next non-zero value belongs.",
      "Scan values | For each value in nums (left to right).",
      "Copy non-zeros | If value ≠ 0: nums[write] = value, write++. Order of non-zeros is preserved.",
      "Fill zeros | While write < n: nums[write++] = 0.",
      "Done in place | No extra array is used; the function modifies nums."
    ],
    392: [
      "Set pointers | i = 0 for s, j = 0 for t.",
      "Scan t | While i < s.length and j < t.length.",
      "Match? | If s[i] === t[j], i++ (we matched the next needed character).",
      "Always advance t | j++ in every iteration.",
      "Return | Return i === s.length — all characters of s were found in order."
    ],
    11: [
      "Place pointers at both ends | left = 0, right = n − 1, best = 0. This gives the widest container first.",
      "Measure | area = (right − left) × min(height[left], height[right]). best = max(best, area).",
      "Move the shorter wall | If height[left] < height[right], left++; else right--.",
      "Why | The shorter wall limits the water. Moving the taller wall can only shrink width without raising the limit, so it can never give a better area.",
      "Repeat | Loop while left < right.",
      "Return | Return best."
    ],
    1679: [
      "Sort | nums.sort((a, b) => a − b).",
      "Two pointers | left = 0, right = n − 1, count = 0.",
      "Compare sum | sum = nums[left] + nums[right].",
      "Equal to k | count++, left++, right-- (both numbers are used up).",
      "Too small | sum < k → left++ to get a bigger sum.",
      "Too large | sum > k → right-- to get a smaller sum.",
      "Return | When left ≥ right, return count."
    ],
    643: [
      "First window | sum = nums[0] + … + nums[k − 1]; best = sum.",
      "Slide | For i from k to n − 1: sum += nums[i] − nums[i − k] (add the new value, remove the one leaving).",
      "Track maximum | best = max(best, sum).",
      "Return | Return best / k (the maximum average)."
    ],
    1456: [
      "Vowel check | Use a set {a, e, i, o, u}.",
      "First window | count vowels in s[0 … k − 1]; best = count.",
      "Slide | For i from k to n − 1: if s[i] is a vowel count++; if s[i − k] is a vowel count--.",
      "Track maximum | best = max(best, count). (Optionally stop early when best === k.)",
      "Return | Return best."
    ],
    1004: [
      "Initialize | left = 0, zeros = 0, best = 0.",
      "Expand right | For right from 0 to n − 1: if nums[right] === 0, zeros++.",
      "Shrink if invalid | While zeros > k: if nums[left] === 0, zeros--; then left++.",
      "Record | The window [left, right] now has at most k zeros (we can flip them all). best = max(best, right − left + 1).",
      "Return | Return best."
    ],
    1493: [
      "Initialize | left = 0, zeros = 0, best = 0.",
      "Expand right | For each right: if nums[right] === 0, zeros++.",
      "Allow only one zero | While zeros > 1: if nums[left] === 0, zeros--; left++.",
      "Record with deletion | best = max(best, right − left). No +1, because one element must be deleted.",
      "Return | Return best (if all are 1s this gives n − 1, which is correct)."
    ],
    1732: [
      "Start at sea level | altitude = 0, highest = 0.",
      "Apply each gain | For each g in gain: altitude += g.",
      "Track highest | highest = max(highest, altitude).",
      "Return | Return highest."
    ],
    724: [
      "Total sum | total = sum of all nums.",
      "Left sum | leftSum = 0.",
      "Check each index | For i from 0: rightSum = total − leftSum − nums[i].",
      "Pivot? | If leftSum === rightSum, return i (the leftmost pivot).",
      "Move on | leftSum += nums[i].",
      "Not found | After the loop, return −1."
    ],
    2215: [
      "Build sets | set1 = new Set(nums1), set2 = new Set(nums2). Duplicates disappear.",
      "Only in nums1 | Keep values of set1 that set2 does not have.",
      "Only in nums2 | Keep values of set2 that set1 does not have.",
      "Return | Return [onlyIn1, onlyIn2]."
    ],
    1207: [
      "Count | Build a map value → how many times it appears.",
      "Collect counts | Put all the map's counts into a Set.",
      "Compare sizes | If the set size equals the map size, no two values share a count.",
      "Return | Return that comparison (true / false)."
    ],
    1657: [
      "Length check | If the lengths differ → false.",
      "Count letters | Build a frequency map for each word.",
      "Same letters | Both maps must have exactly the same keys (operation 2 can't create a new letter).",
      "Same count multiset | Sort the two lists of counts and compare them (operation 2 swaps counts between letters).",
      "Return | true only when both checks pass."
    ],
    2352: [
      "Encode rows | For each row, key = JSON.stringify(row); rows[key] = (rows[key] || 0) + 1.",
      "Build each column | For col from 0 to n − 1: column = grid.map(row => row[col]).",
      "Look up | pairs += rows[JSON.stringify(column)] || 0 (each equal row forms one pair).",
      "Return | Return pairs."
    ],
    2390: [
      "Empty stack | stack = [].",
      "Read characters | For each ch in s.",
      "Star | If ch === '*', pop (removes the closest non-removed character to the left).",
      "Letter | Otherwise push ch.",
      "Return | Join the stack into a string."
    ],
    735: [
      "Empty stack | Survivors are stored in stack.",
      "Take an asteroid | alive = true for the current asteroid.",
      "Collision condition | While alive, current < 0 and top of stack > 0 (moving toward each other):",
      "Top smaller | top < |current| → pop it and keep checking.",
      "Equal | top === |current| → pop it and the current one dies (alive = false).",
      "Top bigger | the current asteroid dies (alive = false).",
      "Push survivor | If still alive, push it.",
      "Return | Return the stack."
    ],
    394: [
      "Setup | counts = [], prefixes = [], current = \"\", number = 0.",
      "Digit | number = number × 10 + digit (supports multi-digit counts like 12).",
      "'[' | Push number and current onto their stacks; reset number = 0, current = \"\".",
      "Letter | current += letter.",
      "']' | current = prefixes.pop() + current.repeat(counts.pop()) — finish the innermost bracket.",
      "Return | After all characters, return current."
    ],
    933: [
      "Constructor | times = [] (queue), head = 0 (index of the oldest kept time).",
      "ping(t) — add | Push t.",
      "ping(t) — remove old | While times[head] < t − 3000, head++.",
      "ping(t) — answer | Return times.length − head (calls inside [t − 3000, t]).",
      "Housekeeping | Occasionally slice off the dropped part so the array doesn't grow forever."
    ],
    649: [
      "Two queues | radiant = indices of 'R', dire = indices of 'D'.",
      "Compare fronts | Take r = radiant front, d = dire front.",
      "Earlier one acts | The smaller index votes first and bans the other.",
      "Winner returns | Winner re-joins its own queue with index + n (it votes again next round).",
      "Repeat | While both queues are non-empty.",
      "Return | Return \"Radiant\" if radiant still has senators, otherwise \"Dire\"."
    ],
    2095: [
      "Edge case | If the list has one node, return null.",
      "Pointers | slow = head, fast = head, prev = null.",
      "Move | While fast && fast.next: prev = slow, slow = slow.next, fast = fast.next.next.",
      "Middle found | slow is now at index ⌊n / 2⌋.",
      "Unlink | prev.next = slow.next.",
      "Return | Return head."
    ],
    328: [
      "Edge case | If head is null, return it.",
      "Pointers | odd = head, even = head.next, evenHead = even.",
      "Relink odd | While even && even.next: odd.next = even.next; odd = odd.next.",
      "Relink even | even.next = odd.next; even = even.next.",
      "Join | odd.next = evenHead (odd chain followed by even chain).",
      "Return | Return head."
    ],
    206: [
      "Pointers | prev = null, curr = head.",
      "Save next | next = curr.next (so we don't lose the rest of the list).",
      "Reverse link | curr.next = prev.",
      "Advance | prev = curr; curr = next.",
      "Repeat | While curr is not null.",
      "Return | prev is the new head."
    ],
    2130: [
      "Find middle | slow/fast pointers: when fast reaches the end, slow is at the start of the second half.",
      "Reverse second half | Standard reversal starting at slow; previous becomes the head of the reversed half.",
      "Walk both halves | left = head, right = previous.",
      "Pair up | best = max(best, left.val + right.val); move both forward.",
      "Return | Return best."
    ],
    104: [
      "Base case | If node is null, return 0.",
      "Recurse left | leftDepth = maxDepth(node.left).",
      "Recurse right | rightDepth = maxDepth(node.right).",
      "Combine | Return 1 + max(leftDepth, rightDepth)."
    ],
    872: [
      "Collect leaves | DFS(node, list): if null return; if no children push node.val.",
      "Order matters | Visit left before right so leaves come out left-to-right.",
      "Run for both trees | leaves1 = collect(root1), leaves2 = collect(root2).",
      "Compare | Same length and same value at every index → true."
    ],
    1448: [
      "DFS with path maximum | visit(node, maxOnPath), starting with visit(root, −∞).",
      "Null | Return 0.",
      "Good? | good = node.val ≥ maxOnPath ? 1 : 0.",
      "Update maximum | nextMax = max(maxOnPath, node.val).",
      "Combine | Return good + visit(left, nextMax) + visit(right, nextMax)."
    ],
    437: [
      "Prefix map | prefixCounts = {0: 1} (an empty path before the root).",
      "Visit node | sum += node.val (path sum from the root to here).",
      "Count paths ending here | paths = prefixCounts[sum − target] — every earlier prefix with that sum starts a valid downward path.",
      "Add current prefix | prefixCounts[sum]++.",
      "Recurse | paths += visit(left, sum) + visit(right, sum).",
      "Backtrack | prefixCounts[sum]-- (this prefix no longer belongs to other branches).",
      "Return | Return paths."
    ],
    1372: [
      "Return two values per node | visit(node) → [goLeft, goRight]: longest zigzag starting at node whose first move is left / right.",
      "Null | Return [−1, −1] so that +1 gives 0 for a missing child.",
      "Compute | goLeft = leftChild.goRight + 1; goRight = rightChild.goLeft + 1 (direction must alternate).",
      "Track best | best = max(best, goLeft, goRight).",
      "Return | After visit(root), return best."
    ],
    236: [
      "Base case | If root is null, p or q → return root.",
      "Search both sides | left = LCA(root.left), right = LCA(root.right).",
      "Split point | If both are non-null, p and q are on different sides → root is the LCA.",
      "Pass up | Otherwise return whichever side is non-null.",
      "Result | The value returned at the top is the LCA."
    ],
    199: [
      "Queue | Start BFS with [root] (empty tree → []).",
      "One level at a time | size = queue.length; process exactly size nodes.",
      "Rightmost | The last node processed in the level goes into the answer.",
      "Enqueue children | Push left then right child for each node.",
      "Return | Return the answer list."
    ],
    1161: [
      "BFS | queue = [root], level = 1, best = −∞, bestLevel = 1.",
      "Sum a level | Pop size nodes, add their values, push their children.",
      "Compare | If levelSum > best (strictly), best = levelSum, bestLevel = level.",
      "Next level | level++.",
      "Return | Return bestLevel."
    ],
    700: [
      "Start at root | node = root.",
      "Found? | If node.val === val, return node.",
      "Go left | If val < node.val, node = node.left.",
      "Go right | Otherwise node = node.right.",
      "Not found | If node becomes null, return null."
    ],
    450: [
      "Search | If key < root.val, recurse left; if key > root.val, recurse right (assign the result back).",
      "Found: no left child | Return root.right.",
      "Found: no right child | Return root.left.",
      "Found: two children | successor = leftmost node of root.right.",
      "Replace | root.val = successor.val.",
      "Remove successor | root.right = deleteNode(root.right, successor.val).",
      "Return | Return root."
    ],
    841: [
      "Visited | visited = {0}, stack = [0].",
      "Open a room | room = stack.pop().",
      "Use keys | For each key in rooms[room]: if not visited, mark it and push it.",
      "Repeat | While stack is not empty.",
      "Return | Return visited.size === rooms.length."
    ],
    547: [
      "Visited array | visited = all false; provinces = 0.",
      "Start new province | For each city i not visited: provinces++, DFS(i).",
      "DFS | Mark city; for every j with isConnected[i][j] === 1 and not visited → DFS(j).",
      "Return | Return provinces."
    ],
    1466: [
      "Build graph | For road a→b: graph[a].push([b, 1]) (original direction, costs a reversal); graph[b].push([a, 0]).",
      "Traverse from 0 | stack = [[0, −1]] (city, parent).",
      "Explore | For each [next, cost] of city (skip parent): changes += cost, push [next, city].",
      "Why | Walking away from 0 on an original edge means that road points away from 0 → it must be reversed.",
      "Return | Return changes."
    ],
    399: [
      "Build weighted graph | For a / b = v: edge a→b weight v and b→a weight 1/v.",
      "Answer a query x / y | If x or y is unknown → −1.",
      "DFS | find(from, to, product, seen): if from === to return product.",
      "Explore neighbours | For each [next, w] not seen: result = find(next, to, product × w).",
      "Return first found | If a result ≠ −1, return it; otherwise −1 after all neighbours."
    ],
    1926: [
      "Start BFS | queue = [[r, c, 0]] for the entrance; mark it as '+' (visited).",
      "Pop a cell | [r, c, distance] = queue[head++].",
      "Exit? | If distance > 0 and the cell is on the border → return distance.",
      "Expand | For each of 4 directions: if inside and '.', mark '+' and push with distance + 1.",
      "No exit | Queue empty → return −1."
    ],
    994: [
      "Initial scan | Push every rotten orange (2) into the queue; count fresh oranges (1).",
      "Minutes = BFS levels | While the queue has cells and fresh > 0, process exactly one level (all cells currently queued).",
      "Rot neighbours | For each fresh neighbour (up/down/left/right): set it to 2, fresh--, push it.",
      "Count minutes | After each level, minutes++.",
      "Return | If fresh > 0 → −1, else minutes."
    ],
    215: [
      "Target index | In ascending order the k-th largest sits at target = n − k.",
      "Pick a random pivot | Random pivots avoid the O(n²) worst case on sorted input.",
      "3-way partition | Rearrange into < pivot | = pivot | > pivot (low and high are the boundaries).",
      "Narrow down | target < low → search the left part; target > high → search the right part.",
      "Found | Otherwise nums[target] equals the pivot → return it."
    ],
    2336: [
      "State | next = 1 (smallest never-popped number), heap = [] and set = {} for numbers added back.",
      "popSmallest | If heap is non-empty: pop its minimum (and remove it from the set). Else return next++.",
      "addBack(num) | Ignore if num ≥ next (still present) or num is already in the set.",
      "addBack — store | Otherwise push num to the heap and add it to the set."
    ],
    2542: [
      "Pair and sort | pairs = (nums2[i], nums1[i]) sorted by nums2 descending.",
      "Fix the minimum | When we process pair i, its nums2 is the smallest nums2 seen so far.",
      "Keep top-k nums1 | Push nums1 into a min-heap and add it to sum; if heap size > k, pop the smallest and subtract it.",
      "Score | If heap size === k: best = max(best, sum × current nums2).",
      "Return | Return best."
    ],
    2462: [
      "Two heaps | leftHeap = first `candidates` workers, rightHeap = last `candidates` workers (no overlap); left/right point to the next unused workers.",
      "Hire k times | Compare the two heap tops (cost, then index).",
      "Take cheaper | Pop it and add its cost to total.",
      "Refill same side | If left ≤ right, push the next unused worker into that heap.",
      "Return | Return total."
    ],
    374: [
      "Range | low = 1, high = n.",
      "Middle | mid = low + ⌊(high − low) / 2⌋ (avoids overflow).",
      "Ask | res = guess(mid).",
      "Decide | 0 → return mid; −1 → high = mid − 1; 1 → low = mid + 1.",
      "Repeat | While low ≤ high."
    ],
    2300: [
      "Sort potions | Ascending order.",
      "For each spell | Binary search the first index where spell × potions[mid] ≥ success.",
      "Search rule | If it succeeds, high = mid; else low = mid + 1.",
      "Count | Every potion from low to the end works → m − low.",
      "Return | Return the list of counts."
    ],
    162: [
      "Range | low = 0, high = n − 1.",
      "Middle | mid = ⌊(low + high) / 2⌋.",
      "Rising slope | If nums[mid] < nums[mid + 1], a peak exists to the right → low = mid + 1.",
      "Falling slope | Otherwise mid or something to its left is a peak → high = mid.",
      "Return | When low === high, return low."
    ],
    875: [
      "Answer range | low = 1, high = max(piles).",
      "Try a speed | speed = middle; hours = Σ ceil(pile / speed).",
      "Feasible | hours ≤ h → high = speed (try slower).",
      "Too slow | hours > h → low = speed + 1.",
      "Return | When low === high, that is the minimum speed."
    ],
    17: [
      "Empty input | If digits is \"\", return [].",
      "Map | 2→abc, 3→def, 4→ghi, 5→jkl, 6→mno, 7→pqrs, 8→tuv, 9→wxyz.",
      "Backtrack(index, path) | If index === digits.length, save path.",
      "Choose | For each letter of digits[index]: backtrack(index + 1, path + letter).",
      "Return | Return all saved combinations."
    ],
    216: [
      "Backtrack(start, remaining, path) | Start with backtrack(1, n, []).",
      "Done? | If path.length === k: save it when remaining === 0; return either way.",
      "Try digits | For d from start to 9: if d > remaining, break (prune).",
      "Choose / undo | Push d, backtrack(d + 1, remaining − d), then pop d.",
      "Return | Return all saved combinations."
    ],
    1137: [
      "Small n | Return 0 for n = 0, 1 for n = 1 or 2.",
      "Three variables | a = 0, b = 1, c = 1 (T0, T1, T2).",
      "Iterate | For i from 3 to n: next = a + b + c; a = b; b = c; c = next.",
      "Return | Return c."
    ],
    746: [
      "Two costs | prev2 = 0 (cost to stand on step 0), prev1 = 0 (step 1).",
      "Climb | For i from 2 to n: curr = min(prev1 + cost[i − 1], prev2 + cost[i − 2]).",
      "Shift | prev2 = prev1, prev1 = curr.",
      "Return | Return prev1 (cost to reach the top, index n)."
    ],
    198: [
      "Two bests | prev2 = 0, prev1 = 0.",
      "Each house | curr = max(prev1 (skip), prev2 + money (rob)).",
      "Shift | prev2 = prev1, prev1 = curr.",
      "Return | Return prev1."
    ],
    790: [
      "Small n | n = 1 → 1, n = 2 → 2.",
      "Recurrence | f(n) = 2 · f(n − 1) + f(n − 3) (accounts for tromino partial-fill states).",
      "Iterate | Keep the last three values a, b, c; for i from 3 to n: next = (2c + a) mod 1e9+7.",
      "Return | Return c."
    ],
    62: [
      "One row | dp = array of n ones (first row: only one way to each cell).",
      "Fill rows | For each next row, for c from 1 to n − 1: dp[c] += dp[c − 1] (from above + from left).",
      "Repeat | Do this m − 1 times.",
      "Return | Return dp[n − 1]."
    ],
    1143: [
      "Table meaning | dp[i][j] = LCS of text1[0..i) and text2[0..j).",
      "Base | Row 0 and column 0 are 0.",
      "Match | text1[i − 1] === text2[j − 1] → dp[i][j] = dp[i − 1][j − 1] + 1.",
      "No match | dp[i][j] = max(dp[i − 1][j], dp[i][j − 1]).",
      "Space trick | Keep one row plus the diagonal value.",
      "Return | Return dp[m][n]."
    ],
    714: [
      "Two states | cash = 0 (no share), hold = −prices[0] (bought on day 0).",
      "Each day | prevCash = cash.",
      "Sell or rest | cash = max(cash, hold + price − fee).",
      "Buy or keep | hold = max(hold, prevCash − price).",
      "Return | Return cash."
    ],
    72: [
      "Table meaning | dp[i][j] = min edits to turn the first i letters of word1 into the first j letters of word2.",
      "Base | dp[i][0] = i (delete all), dp[0][j] = j (insert all).",
      "Same letter | dp[i][j] = dp[i − 1][j − 1].",
      "Different | dp[i][j] = 1 + min(replace dp[i − 1][j − 1], delete dp[i − 1][j], insert dp[i][j − 1]).",
      "Space trick | One row + a diagonal variable.",
      "Return | Return dp[m][n]."
    ],
    338: [
      "Output | bits = array of n + 1 zeros.",
      "Recurrence | For i from 1 to n: bits[i] = bits[i >> 1] + (i & 1).",
      "Why | i >> 1 drops the last bit (already computed); i & 1 adds that last bit back.",
      "Return | Return bits."
    ],
    136: [
      "Start | result = 0.",
      "XOR all | For each num: result ^= num.",
      "Why | x ^ x = 0 and x ^ 0 = x, so every pair cancels.",
      "Return | Return result (the single number)."
    ],
    1318: [
      "Loop over bits | While a, b or c still has bits.",
      "Read lowest bits | bitA = a & 1, bitB = b & 1, bitC = c & 1.",
      "Need 1 | If bitC === 1: flips += 1 only when bitA and bitB are both 0.",
      "Need 0 | If bitC === 0: flips += bitA + bitB (turn off every 1).",
      "Shift | a >>>= 1, b >>>= 1, c >>>= 1.",
      "Return | Return flips."
    ],
    208: [
      "Node | Each node has children (letter → node) and isEnd.",
      "insert(word) | Walk letters from the root, creating missing children; mark the last node isEnd = true.",
      "search(word) | Walk letters; if any is missing → false; at the end return node.isEnd.",
      "startsWith(prefix) | Walk letters; if all exist → true."
    ],
    1268: [
      "Sort products | Lexicographic order puts words with the same prefix next to each other.",
      "Grow the prefix | For each character of searchWord, prefix += ch.",
      "Lower bound | Binary search the first product ≥ prefix.",
      "Collect | Take up to 3 products from there while they start with prefix.",
      "Return | Return the list of suggestion lists."
    ],
    435: [
      "Sort by end | intervals.sort((a, b) => a[1] − b[1]).",
      "Keep the first | kept = 1, end = intervals[0][1].",
      "Scan | If start ≥ end (no overlap): kept++, end = this interval's end.",
      "Why | Keeping the interval that ends earliest leaves the most room for the rest.",
      "Return | Return n − kept."
    ],
    452: [
      "Sort by end | points.sort((a, b) => a[1] − b[1]).",
      "First arrow | arrows = 1, position = points[0][1].",
      "Scan | If a balloon starts after position (start > position): arrows++, position = its end.",
      "Otherwise | The current arrow already bursts it.",
      "Return | Return arrows."
    ],
    739: [
      "Answer and stack | answer = zeros, stack = [] of indices with decreasing temperatures.",
      "For each day i | While stack is non-empty and temps[i] > temps[top]:",
      "Resolve | j = stack.pop(); answer[j] = i − j.",
      "Wait | Push i (it is waiting for a warmer day).",
      "Return | Days left on the stack keep 0. Return answer."
    ],
    901: [
      "State | stack of [price, span], prices decreasing.",
      "next(price) | span = 1.",
      "Merge | While top price ≤ price: span += pop().span.",
      "Push | Push [price, span].",
      "Return | Return span."
    ]
  };
  // ---- Visual step-by-step diagram for the Algorithm tab ----
  const stepPrimaryKeys = ["heights", "nums", "characters", "chars", "flowerbed", "list", "sortedNums", "asteroids", "costs", "prices", "temperatures", "cost", "gain", "piles", "sortedPotions", "sequence", "arr", "sortedCandidates", "answers", "s", "original", "bits"];
  const stepPrimaryOverride = { 392: "target", 1431: "candies" };
  const stepPointerKeys = ["left", "right", "read", "write", "index", "slowIndex", "fastIndex", "low", "high", "middle", "day", "position", "sourceIndex", "targetIndex", "step", "resolvedDay", "nextLeft", "nextRight", "firstValidIndex"];
  const stepNoPointers = new Set(["875", "374", "2336", "17", "216", "1137", "746", "790", "338"]);
  const stepWindowProblems = new Set(["643", "1456", "1004", "1493"]);
  const stepGridKeys = ["grid", "maze", "dp", "connections"];
  const stepHiKeys = ["visited", "path", "nodes", "searchPath", "pathP", "pathQ", "sharedPrefix", "commonPrefix", "visitedRooms", "currentProvince", "queue", "nextQueue", "stack", "leaves1", "leaves2"];
  const stepFocusKeys = ["node", "current", "currentRoom", "city", "next", "leaf", "found", "deleted", "lowestCommonAncestor"];
  const isPrimitive = value => value === null || ["number", "string", "boolean"].includes(typeof value);
  const isPairList = value => Array.isArray(value) && value.length > 0 && value.every(item => Array.isArray(item) && item.length >= 2 && Number.isInteger(item[0]) && Number.isInteger(item[1]));
  const sameValue = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  const drawStepArray = (values, pointers, windowRange, changed, focusIndex) => {
    const box = Math.max(40, Math.max(...values.map(v => String(v).length)) * 8 + 14), pad = 16, n = values.length;
    const pointerRows = {};
    pointers.forEach(([name, index]) => { (pointerRows[index] = pointerRows[index] || []).push(name); });
    const offset = {};
    for (let i = 0; i < n; i++) {
      if (!pointerRows[i]) continue;
      const labelWidth = Math.max(...pointerRows[i].map(name => name.length * 7 + 14));
      const prevWidth = pointerRows[i - 1] ? Math.max(...pointerRows[i - 1].map(name => name.length * 7 + 14)) : 0;
      offset[i] = pointerRows[i - 1] && offset[i - 1] === 0 && (labelWidth + prevWidth) / 2 > box ? pointerRows[i - 1].length : 0;
    }
    const maxStack = Math.max(0, ...Object.entries(pointerRows).map(([i, list]) => list.length + (offset[i] || 0)));
    const width = pad * 2 + n * box + 20, height = 74 + maxStack * 16;
    let body = "";
    if (windowRange) {
      const [a, b] = windowRange;
      body += `<rect x="${pad + a * box - 4}" y="8" width="${(b - a + 1) * box + 8}" height="48" rx="8" class="dg-window"/>`;
    }
    values.forEach((value, i) => {
      const x = pad + i * box;
      const cls = focusIndex === i ? "dg-good" : pointerRows[i] ? "dg-hi" : changed.has(i) ? "dg-med" : "";
      body += `<rect x="${x}" y="13" width="${box}" height="38" class="dg-node ${cls}"/>` + dgText(x + box / 2, 32, value === null ? "null" : value) + dgText(x + box / 2, 62, i, "dg-text dg-index");
      (pointerRows[i] || []).forEach((name, k) => {
        body += dgText(x + box / 2, 78 + (k + (offset[i] || 0)) * 16, `↑ ${name}`, "dg-text dg-pointer");
      });
    });
    return svgWrap(width, height, body);
  };

  const drawLinkedList = (values, pointers, options = {}) => {
    const n = values.length, box = 40, gap = 30, pad = 16;
    const reversed = options.reversedCount || 0;
    const leftNull = reversed > 0 ? 44 : 0;
    const pointerRows = {};
    pointers.forEach(([name, index]) => { (pointerRows[index] = pointerRows[index] || []).push(name); });
    const maxStack = Math.max(0, ...Object.values(pointerRows).map(list => list.length));
    const x0 = pad + leftNull;
    const width = x0 + n * (box + gap) + 40, height = 70 + maxStack * 16;
    const y = 14;
    let body = "";
    if (!n) return svgWrap(120, 50, dgText(50, 25, "empty list", "dg-text dg-small"));
    if (reversed > 0) body += dgText(pad + 14, y + 18, "null", "dg-text dg-small") + `<line x1="${x0 - 4}" y1="${y + 18}" x2="${pad + 32}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>`;
    values.forEach((value, i) => {
      const x = x0 + i * (box + gap);
      const cls = (options.mark && options.mark[i]) || (pointerRows[i] ? "hi" : "");
      body += `<rect x="${x}" y="${y}" width="${box}" height="36" rx="18" class="dg-node ${cls ? "dg-" + cls : ""}"/>` + dgText(x + box / 2, y + 18, value);
      (pointerRows[i] || []).forEach((name, k) => { body += dgText(x + box / 2, y + 54 + k * 16, `↑ ${name}`, "dg-text dg-pointer"); });
      if (i < n - 1) {
        const a = x + box + 3, b = x + box + gap - 3;
        if (i + 1 < reversed) body += `<line x1="${b}" y1="${y + 18}" x2="${a}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>`;
        else if (reversed && i + 1 === reversed) body += dgText((a + b) / 2, y + 18, "✂", "dg-text dg-small");
        else body += `<line x1="${a}" y1="${y + 18}" x2="${b}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>`;
      }
    });
    if (reversed < n) {
      const x = x0 + n * (box + gap) - gap + 4;
      body += `<line x1="${x}" y1="${y + 18}" x2="${x + 16}" y2="${y + 18}" class="dg-edge" marker-end="url(#dgArrow)"/>` + dgText(x + 32, y + 18, "null", "dg-text dg-small");
    }
    return svgWrap(width, height, body);
  };
  const treeNodesOf = values => {
    const nodes = [];
    if (!values.length || values[0] === null) return nodes;
    const root = { pos: 0, value: values[0], depth: 0, parent: null, children: [] };
    nodes.push(root);
    const queue = [root];
    let i = 1;
    while (queue.length && i < values.length) {
      const node = queue.shift();
      for (let side = 0; side < 2; side++, i++) {
        if (i < values.length && values[i] !== null) {
          const child = { pos: i, value: values[i], depth: node.depth + 1, parent: node, children: [] };
          node.children.push(child); nodes.push(child); queue.push(child);
        }
      }
    }
    return nodes;
  };
  const treeRootPath = (nodes, valuesPath) => {
    if (!Array.isArray(valuesPath) || !valuesPath.length || !nodes.length || String(nodes[0].value) !== String(valuesPath[0])) return [];
    const path = [nodes[0]];
    for (let k = 1; k < valuesPath.length; k++) {
      const next = path[path.length - 1].children.find(child => String(child.value) === String(valuesPath[k]));
      if (!next) break;
      path.push(next);
    }
    return path;
  };
  const treeAncestors = node => { const list = []; for (let p = node && node.parent; p; p = p.parent) list.push(p); return list; };
  const treeMarks = (fig, state, number, figIndex) => {
    const nodes = treeNodesOf(fig.values);
    const mark = {};
    if (number === "872") {
      const leaves = figIndex === 0 ? state.leaves1 : state.leaves2;
      const leafNodes = nodes.filter(node => !node.children.length);
      if (Array.isArray(leaves)) leaves.forEach((value, k) => { const node = leafNodes[k]; if (node && String(node.value) === String(value)) mark[node.pos] = "hi"; });
      if (state.tree === figIndex + 1 && state.leaf !== undefined && Array.isArray(leaves)) { const node = leafNodes[leaves.length - 1]; if (node) mark[node.pos] = "good"; }
      return mark;
    }
    ["path", "pathP", "pathQ", "searchPath", "sharedPrefix", "commonPrefix"].forEach(key => {
      treeRootPath(nodes, state[key]).forEach(node => { mark[node.pos] = "hi"; });
    });
    const levelValues = state.visited || state.nodes;
    if (Array.isArray(levelValues) && levelValues.length && Array.isArray(state.nextQueue)) {
      const depths = [...new Set(nodes.map(node => node.depth))];
      const depth = depths.find(d => sameValue(nodes.filter(node => node.depth === d).map(node => String(node.value)), levelValues.map(String)));
      if (depth !== undefined) {
        nodes.forEach(node => {
          if (node.depth < depth) mark[node.pos] = "done";
          if (node.depth === depth) mark[node.pos] = "good";
          if (node.depth === depth + 1 && state.nextQueue.length) mark[node.pos] = "hi";
        });
        if (number === "199") { const last = nodes.filter(node => node.depth === depth).pop(); if (last) mark[last.pos] = "med"; }
        return mark;
      }
    }
    const focusValue = ["node", "current", "found", "deleted", "lowestCommonAncestor"].map(key => state[key]).find(value => isPrimitive(value) && value !== null && value !== undefined);
    if (focusValue !== undefined) {
      let candidates = nodes.filter(node => String(node.value) === String(focusValue));
      if (candidates.length > 1 && Number.isFinite(state.prefixSum)) {
        const sumTo = node => [node, ...treeAncestors(node)].reduce((total, item) => total + Number(item.value), 0);
        const exact = candidates.filter(node => sumTo(node) === state.prefixSum);
        if (exact.length) candidates = exact;
      }
      const chosen = candidates[0];
      if (chosen) {
        treeAncestors(chosen).forEach(node => { if (!mark[node.pos]) mark[node.pos] = "hi"; });
        mark[chosen.pos] = "good";
      }
    }
    return mark;
  };
  const highlightValues = (state, keys) => {
    const set = new Set();
    keys.forEach(key => {
      const value = state[key];
      if (value === undefined || value === null) return;
      if (Array.isArray(value)) value.flat(2).forEach(item => { if (isPrimitive(item)) set.add(String(item)); });
      else if (isPrimitive(value)) set.add(String(value));
    });
    return set;
  };

  const drawStepStructure = (number, state, known, previous, context = {}) => {
    const inputs = context.inputs || {};
    const special = drawStepSpecial(number, state, known, previous, context);
    if (special) return special;
    const figures = (problemDiagrams[number] || []).filter(fig => fig.type === "tree" || fig.type === "graph");
    const parts = [];
    const hi = highlightValues(state, stepHiKeys);
    const focus = highlightValues(state, stepFocusKeys);
    // Trees and graphs: reuse the problem diagram and light up visited / current nodes.
    if (figures.length && number !== "208") {
      figures.filter(fig => !(number === "450" && fig.label === "After" && state.resultingTree === undefined)).forEach(fig => {
        const mark = {};
        if (fig.type === "tree") {
          const treeMark = treeMarks(fig, state, number, figures.indexOf(fig));
          parts.push({ label: fig.label || "Tree", svg: drawTree({ ...fig, mark: treeMark, leaves: false, levelSums: false, rightEye: false }) });
        } else {
          fig.nodes.forEach(([, , name], index) => {
            if (focus.has(String(name))) mark[index] = "good";
            else if (hi.has(String(name))) mark[index] = "hi";
          });
          parts.push({ label: fig.label || "Graph", svg: drawGraph({ ...fig, mark }) });
        }
      });
    }
    // Grids: grid / maze / dp tables with current and visited cells.
    const gridKey = stepGridKeys.find(key => Array.isArray(known[key]) && Array.isArray(known[key][0]) && known[key].every(row => Array.isArray(row) && row.every(isPrimitive)));
    if (gridKey && !(figures.length && gridKey === "connections")) {
      const grid = known[gridKey];
      const mark = {};
      Object.entries(state).forEach(([key, value]) => {
        if (isPairList(value) && key !== gridKey) value.forEach(([r, c]) => { mark[`${r},${c}`] = "hi"; });
      });
      if (Number.isInteger(state.row)) grid[state.row] && grid[state.row].forEach((_, c) => { mark[`${state.row},${c}`] = "hi"; });
      if (Number.isInteger(state.column)) grid.forEach((_, r) => { mark[`${r},${state.column}`] = mark[`${r},${state.column}`] ? "good" : "med"; });
      const cell = Array.isArray(state.current) && state.current.length === 2 ? state.current : Array.isArray(state.cell) ? state.cell : null;
      if (cell) mark[`${cell[0]},${cell[1]}`] = "good";
      const display = gridKey === "maze" ? grid.map(row => row.map(v => v === "+" ? "■" : "·")) : grid;
      parts.push({ label: gridKey, svg: drawGrid({ values: display, mark, rowLabels: true }) });
    }
    // Main array with pointers.
    if (!parts.length || stepPrimaryKeys.some(key => state[key] !== undefined)) {
      const primaryKey = (stepPrimaryOverride[number] && known[stepPrimaryOverride[number]] !== undefined ? stepPrimaryOverride[number] : null) || stepPrimaryKeys.find(key => Array.isArray(known[key]) && known[key].length && known[key].every(isPrimitive))
        || stepPrimaryKeys.find(key => Array.isArray(inputs[key]) && inputs[key].length && inputs[key].every(isPrimitive))
        || stepPrimaryKeys.find(key => typeof known[key] === "string" && known[key].length && known[key].length <= 40);
      if (primaryKey) {
        const raw = Array.isArray(known[primaryKey]) || typeof known[primaryKey] === "string" ? known[primaryKey] : inputs[primaryKey];
        const values = typeof raw === "string" ? Array.from(raw) : raw;
        const pointers = stepNoPointers.has(number) ? [] : stepPointerKeys
          .filter(key => Number.isInteger(state[key]) && state[key] >= 0 && state[key] < values.length)
          .map(key => [key, state[key]]);
        const windowRange = stepWindowProblems.has(number) && Number.isInteger(state.left) && Number.isInteger(state.right) && state.left <= state.right ? [state.left, state.right] : null;
        const prevRaw = previous[primaryKey];
        const prevValues = typeof prevRaw === "string" ? Array.from(prevRaw) : prevRaw;
        const changed = new Set();
        if (Array.isArray(prevValues)) values.forEach((v, i) => { if (!sameValue(v, prevValues[i])) changed.add(i); });
        if (number === "739" && Array.isArray(state.stack)) state.stack.forEach(i => { if (Number.isInteger(i) && i < values.length && !pointers.some(([, at]) => at === i)) pointers.push(["wait", i]); });
        parts.unshift({ label: primaryKey, svg: drawStepArray(values, pointers, windowRange, changed, null) });
      }
    }
    if (!parts.length) parts.push(...drawStepFallback(number, state, known, previous));
    return parts;
  };
  const stepLinkedProblems = new Set(["2095", "2130"]);
  const stepDrawnKeys = {
    206: ["original", "previous", "remaining"], 2095: ["list"], 2130: ["list"], 328: ["list", "oddPositions", "evenPositions", "oddThenEven"],
    1143: ["dp", "row"], 72: ["dp", "row"], 338: ["counts", "bitCounts", "bits"], 875: ["piles"], 1431: ["candies"]
  };
  const drawStepSpecial = (number, state, known, previous, context) => {
    const parts = [];
    if (number === "206" && Array.isArray(known.original)) {
      const reversedCount = Array.isArray(state.previous) ? state.previous.length : 0;
      const n = known.original.length;
      const pointers = [];
      if (reversedCount > 0) pointers.push(["prev", reversedCount - 1]);
      if (reversedCount < n) pointers.push(["curr", reversedCount]);
      const mark = {};
      for (let i = 0; i < reversedCount; i++) mark[i] = "good";
      parts.push({ label: reversedCount ? `first ${reversedCount} link(s) reversed` : "original list", svg: drawLinkedList(known.original, pointers, { reversedCount, mark }) });
      return parts;
    }
    if (stepLinkedProblems.has(number) && Array.isArray(known.list)) {
      const list = known.list;
      const pointers = [["slowIndex", "slow"], ["fastIndex", "fast"], ["left", "left"], ["right", "right"]]
        .filter(([key]) => Number.isInteger(state[key]) && state[key] >= 0 && state[key] < list.length)
        .map(([key, label]) => [label, state[key]]);
      const mark = {};
      if (Number.isInteger(state.middleIndex) && state.removed !== undefined && state.middleIndex < (previous.list || list).length) {
        parts.push({ label: "before unlinking", svg: drawLinkedList(previous.list || list, [["middle", state.middleIndex]], { mark: { [state.middleIndex]: "bad" } }) });
      }
      parts.push({ label: "linked list", svg: drawLinkedList(list, pointers, { mark }) });
      return parts;
    }
    if (number === "328" && Array.isArray(known.list)) {
      const mark = {};
      known.list.forEach((_, i) => { mark[i] = i % 2 === 0 ? "hi" : "good"; });
      const pointers = Number.isInteger(state.position) ? [["position", state.position - 1]] : [];
      parts.push({ label: "list (blue = odd position, green = even)", svg: drawLinkedList(known.list, pointers.filter(([, i]) => i >= 0 && i < known.list.length), { mark }) });
      const odd = state.oddPositions || state.oddThenEven && [] || known.oddPositions || [];
      const even = state.evenPositions || known.evenPositions || [];
      if (Array.isArray(state.oddThenEven)) {
        const joined = {};
        state.oddThenEven.forEach((_, i) => { joined[i] = i < Math.ceil(known.list.length / 2) ? "hi" : "good"; });
        parts.push({ label: "odd chain → even chain", svg: drawLinkedList(state.oddThenEven, [], { mark: joined }) });
      } else {
        parts.push({ label: "odd chain", svg: drawLinkedList(odd, [], { mark: Object.fromEntries(odd.map((_, i) => [i, "hi"])) }) });
        parts.push({ label: "even chain", svg: drawLinkedList(even, [], { mark: Object.fromEntries(even.map((_, i) => [i, "good"])) }) });
      }
      return parts;
    }
    if ((number === "1143" || number === "72") && context.steps) {
      const rowsText = number === "1143" ? known.text1 : known.word1;
      const colsText = number === "1143" ? known.text2 : known.word2;
      if (typeof rowsText !== "string" || typeof colsText !== "string") return null;
      const base = number === "1143" ? Array(colsText.length + 1).fill(0) : Array.from({ length: colsText.length + 1 }, (_, j) => j);
      const table = [base];
      for (let i = 0; i <= context.index; i++) {
        const row = context.steps[i].state && context.steps[i].state.row;
        if (Array.isArray(row)) table.push(row);
      }
      const finalDp = Array.isArray(state.dp) && state.dp.length === rowsText.length + 1 && state.dp[rowsText.length].some(v => v) ? state.dp : null;
      const filled = finalDp || table;
      const values = Array.from({ length: rowsText.length + 1 }, (_, r) => filled[r] ? filled[r] : Array(colsText.length + 1).fill(""));
      const mark = {};
      const currentRow = finalDp ? -1 : table.length - 1;
      if (currentRow > 0) values[currentRow].forEach((_, c) => {
        const match = c > 0 && rowsText[currentRow - 1] === colsText[c - 1];
        mark[`${currentRow},${c}`] = match ? "good" : "hi";
      });
      if (finalDp) mark[`${rowsText.length},${colsText.length}`] = "good";
      parts.push({ label: `dp table (rows: ${rowsText}, columns: ${colsText})`, svg: drawGrid({ values, mark, rowNames: ["∅", ...rowsText], colNames: ["∅", ...colsText], cell: 36 }) });
      return parts;
    }
    if (number === "338") {
      const counts = state.counts || state.bitCounts || known.counts || known.bits || [0];
      const at = Number.isInteger(state.number) ? state.number : null;
      const pointers = at === null ? [] : [["i", at], ["i >> 1", at >> 1]].filter(([, i]) => i < counts.length);
      parts.push({ label: "counts (bits[i] = bits[i >> 1] + (i & 1))", svg: drawStepArray(counts, at === null ? [] : [["i", at]].concat(at >> 1 !== at ? [["i>>1", at >> 1]] : []), null, new Set(at === null ? [] : [at]), null) });
      return parts;
    }
    if (number === "875" && Array.isArray(known.piles)) {
      parts.push({ label: "piles", svg: drawStepArray(known.piles, [], null, new Set(), null) });
      if (Number.isInteger(state.speed)) {
        const hours = known.piles.map(pile => Math.ceil(pile / state.speed));
        parts.push({ label: `hours at speed ${state.speed} (total ${hours.reduce((a, b) => a + b, 0)}, limit ${known.hoursLimit || known.hours || "h"})`, svg: drawStepArray(hours, [], null, new Set(hours.map((_, i) => i)), null) });
        const top = Math.max(known.high || 0, ...known.piles);
        const values = Array.from({ length: Math.min(top, 12) }, (_, i) => i + 1);
        const pointers = [["low", state.low], ["high", state.high], ["speed", state.speed]].filter(([, v]) => Number.isInteger(v) && v >= 1 && v <= values.length).map(([name, v]) => [name, v - 1]);
        parts.push({ label: "speed search range", svg: drawStepArray(values, pointers, Number.isInteger(state.low) && Number.isInteger(state.high) && state.low <= state.high && state.high <= values.length ? [state.low - 1, state.high - 1] : null, new Set(), null) });
      }
      return parts;
    }
    return null;
  };
  const stepStringKeys = ["word1", "word2", "str1", "str2", "prefix", "result", "senate", "digits", "binaryA", "binaryB", "binaryC", "word", "searchWord", "encoded", "decoded", "sentence", "current"];
  const drawStepFallback = (number, state, known, previous) => {
    const parts = [];
    const changedSet = (key, values) => {
      const set = new Set();
      const prev = previous[key];
      const prevValues = typeof prev === "string" ? Array.from(prev) : prev;
      if (Array.isArray(prevValues)) values.forEach((v, i) => { if (!sameValue(v, prevValues[i])) set.add(i); });
      else if (key in previous || index0(previous)) values.forEach((_, i) => set.add(i));
      return set;
    };
    const index0 = obj => Object.keys(obj).length > 0;
    if (number === "374" && Number.isInteger(known.high)) {
      const n = Math.max(known.high, Number(known.hiddenNumber) || 0, 10);
      const values = Array.from({ length: n }, (_, i) => i + 1);
      const pointers = [["low", state.low], ["high", state.high], ["middle", state.middle]]
        .filter(([, v]) => Number.isInteger(v) && v >= 1 && v <= n).map(([name, v]) => [name, v - 1]);
      parts.push({ label: "numbers 1…n", svg: drawStepArray(values, pointers, Number.isInteger(state.low) && Number.isInteger(state.high) && state.low <= state.high ? [state.low - 1, state.high - 1] : null, new Set(), null) });
      return parts;
    }
    if (number === "1318" && typeof known.binaryA === "string") {
      const width = Math.max(known.binaryA.length, known.binaryB.length, known.binaryC.length);
      const at = Number.isInteger(state.bit) && state.bit < width ? width - 1 - state.bit : null;
      [["a", known.binaryA], ["b", known.binaryB], ["c (target)", known.binaryC]].forEach(([label, bits]) => {
        const values = Array.from(bits.padStart(width, "0"));
        parts.push({ label, svg: drawStepArray(values, at === null ? [] : [[`bit ${state.bit}`, at]], null, new Set(), null) });
      });
      return parts;
    }
    if (number === "2336") {
      const next = Number.isInteger(known.nextUnused) ? known.nextUnused : 1;
      const popped = new Set((known.popped || []).map(String));
      const values = [1, 2, 3, 4, 5, 6].map(v => popped.has(String(v)) && v < next && !(known.addedBack || []).includes(v) ? "✗" + v : v);
      const pointers = [["next", Math.min(next, 6) - 1]];
      parts.push({ label: "infinite set (✗ = popped)", svg: drawStepArray(values, pointers, null, new Set(), null) });
      return parts;
    }
    if (number === "216") {
      const chosen = Array.isArray(state.chosen) ? state.chosen : Array.isArray(known.chosen) ? known.chosen : [];
      parts.push({ label: "digits 1…9 (chosen ↑)", svg: drawStepArray([1, 2, 3, 4, 5, 6, 7, 8, 9], chosen.filter(d => d >= 1 && d <= 9).map(d => ["pick", d - 1]), null, new Set(), null) });
      return parts;
    }
    if ((number === "435" || number === "452") && Array.isArray(known.sortedIntervals)) {
      const mark = {};
      known.sortedIntervals.forEach((interval, i) => {
        if (Array.isArray(state.current) && sameValue(interval, state.current)) mark[i] = "med";
        else if (Array.isArray(state.selected) && state.selected.some(item => sameValue(item, interval))) mark[i] = "good";
      });
      const shots = number === "452" ? (state.arrowPositions || (Number.isInteger(state.end) ? [state.end] : [])) : undefined;
      parts.push({ label: "sorted by end", svg: drawIntervals({ values: known.sortedIntervals, mark, shots: shots && shots.length ? shots : undefined }) });
      return parts;
    }
    const strings = stepStringKeys.filter(key => typeof known[key] === "string" && known[key].length >= 1 && known[key].length <= 40 && (key !== "current" || number === "394"));
    if (strings.length) {
      strings.slice(0, 4).forEach(key => {
        const values = Array.from(known[key]);
        parts.push({ label: key, svg: drawStepArray(values.map(ch => ch === " " ? "␠" : ch), [], null, changedSet(key, values), null) });
      });
      return parts;
    }
    const gridKey = Object.keys(known).find(key => Array.isArray(known[key]) && known[key].length >= 1 && known[key].every(row => Array.isArray(row) && row.length === known[key][0].length && row.length <= 8 && row.every(isPrimitive)));
    if (gridKey) {
      const mark = {};
      const focus = state.pair || state.current;
      known[gridKey].forEach((row, r) => { if (Array.isArray(focus) && (sameValue(row, focus) || sameValue([...row].reverse(), focus))) row.forEach((_, c) => { mark[`${r},${c}`] = "hi"; }); });
      parts.push({ label: gridKey, svg: drawGrid({ values: known[gridKey], mark, rowLabels: true }) });
      return parts;
    }
    const arrayKey = Object.keys(known)
      .filter(key => Array.isArray(known[key]) && known[key].length >= 1 && known[key].length <= 30 && known[key].every(isPrimitive))
      .sort((a, b) => known[b].length - known[a].length)[0];
    if (arrayKey) parts.push({ label: arrayKey, svg: drawStepArray(known[arrayKey], [], null, changedSet(arrayKey, known[arrayKey]), null) });
    return parts;
  };

  const renderStepFrame = (card, number, steps, index) => {
    const step = steps[index];
    const known = {};
    for (let i = 0; i <= index; i++) Object.assign(known, steps[i].state || {});
    const previous = {};
    for (let i = 0; i < index; i++) Object.assign(previous, steps[i].state || {});
    const state = step.state || {};
    card.querySelector("#v7StepCount").textContent = `Step ${index + 1} of ${steps.length}`;
    card.querySelector("#v7StepBadge").textContent = step.label || "STEP";
    card.querySelector("#v7StepTitle").textContent = step.title || "";
    card.querySelector("#v7StepText").textContent = step.explanation || "";
    card.querySelector("#v7StepRange").value = String(index);
    card.querySelector("#v7StepPrev").disabled = index === 0;
    card.querySelector("#v7StepNext").disabled = index === steps.length - 1;

    const stage = card.querySelector("#v7StepStage");
    stage.replaceChildren();
    const parts = drawStepStructure(number, state, known, previous, { steps, index, inputs: card.v7Inputs || {} });
    const drawnKeys = new Set([...parts.map(part => part.label), ...(stepDrawnKeys[number] || [])]);
    parts.forEach(part => {
      const figure = document.createElement("figure");
      figure.className = "dg-figure";
      figure.innerHTML = part.svg;
      const label = document.createElement("figcaption");
      label.textContent = part.label;
      figure.prepend(label);
      stage.appendChild(figure);
    });

    // Other lists (stack, queue, answer, window …) as small box rows.
    const lists = card.querySelector("#v7StepLists");
    lists.replaceChildren();
    const chips = card.querySelector("#v7StepVars");
    chips.replaceChildren();
    Object.entries(state).forEach(([key, value]) => {
      if (drawnKeys.has(key) || stepGridKeys.includes(key) || (key === "tree" || key === "tree1" || key === "tree2")) return;
      if ((key === "current" || key === "cell") && stepGridKeys.some(gridKey => drawnKeys.has(gridKey))) return;
      const changed = !(key in previous) || !sameValue(previous[key], value);
      if (Array.isArray(value) && value.every(isPrimitive) && value.length <= 40) {
        const row = document.createElement("div");
        row.className = "v7-list" + (changed ? " v7-changed" : "");
        const name = document.createElement("span");
        name.className = "v7-list-name";
        name.textContent = key;
        row.appendChild(name);
        if (!value.length) {
          const empty = document.createElement("span");
          empty.className = "v7-list-empty";
          empty.textContent = "empty";
          row.appendChild(empty);
        }
        value.forEach(item => {
          const cell = document.createElement("span");
          cell.className = "v7-list-cell";
          cell.textContent = item === null ? "null" : String(item);
          row.appendChild(cell);
        });
        lists.appendChild(row);
        return;
      }
      const chip = document.createElement("span");
      chip.className = "v7-chip" + (changed ? " v7-changed" : "");
      const name = document.createElement("b");
      name.textContent = `${key} `;
      let shown = labFormatValue(value);
      if (shown.length > 90) shown = shown.slice(0, 87) + "…";
      chip.append(name, document.createTextNode(shown));
      chips.appendChild(chip);
    });
  };

  const setupStepper = (card, number, steps) => {
    if (card.v7Timer) { clearInterval(card.v7Timer); card.v7Timer = null; }
    const panel = card.querySelector("#v7Stepper");
    const play = card.querySelector("#v7StepPlay");
    play.textContent = "▶ Play";
    panel.hidden = !steps.length;
    card.querySelector("#v7StepEmpty").hidden = Boolean(steps.length);
    if (!steps.length) return;
    let index = 0;
    const range = card.querySelector("#v7StepRange");
    range.max = String(steps.length - 1);
    const go = next => {
      index = Math.max(0, Math.min(steps.length - 1, next));
      renderStepFrame(card, number, steps, index);
    };
    const stop = () => { if (card.v7Timer) clearInterval(card.v7Timer); card.v7Timer = null; play.textContent = "▶ Play"; };
    card.querySelector("#v7StepPrev").onclick = () => { stop(); go(index - 1); };
    card.querySelector("#v7StepNext").onclick = () => { stop(); go(index + 1); };
    card.querySelector("#v7StepFirst").onclick = () => { stop(); go(0); };
    range.oninput = () => { stop(); go(Number(range.value)); };
    play.onclick = () => {
      if (card.v7Timer) { stop(); return; }
      if (index === steps.length - 1) go(0);
      play.textContent = "⏸ Pause";
      card.v7Timer = setInterval(() => {
        if (index >= steps.length - 1 || !card.isConnected || card.querySelector("#v7Stepper").offsetParent === null) { stop(); return; }
        go(index + 1);
      }, 1400);
    };
    go(0);
  };

  const setupAlgorithmSubTabs = card => {
    card.querySelectorAll(".v7-subtab").forEach(tab => {
      tab.onclick = () => {
        card.querySelectorAll(".v7-subtab").forEach(item => {
          const active = item === tab;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });
        card.querySelectorAll("[data-sub-panel]").forEach(panel => {
          panel.hidden = panel.dataset.subPanel !== tab.dataset.sub;
        });
        if (tab.dataset.sub !== "visual" && card.v7Timer) { clearInterval(card.v7Timer); card.v7Timer = null; card.querySelector("#v7StepPlay").textContent = "▶ Play"; }
      };
    });
  };
  // ---- Real flowchart (SVG) for the Algorithm tab ----
  const fcA = text => ({ t: "a", text });
  const fcR = text => ({ t: "r", text });
  const fcD = (cond, yes, no) => ({ t: "d", cond, yes, no });
  const fcL = (cond, ...body) => ({ t: "l", cond, body });
  const fcWrap = (text, max) => {
    const words = String(text).split(" ");
    const lines = [];
    let line = "";
    words.forEach(word => {
      if ((line + " " + word).trim().length > max && line) { lines.push(line); line = word; }
      else line = (line + " " + word).trim();
    });
    if (line) lines.push(line);
    return lines;
  };
  const fcText = (cx, cy, lines, cls) => lines.map((line, i) =>
    dgText(cx, cy + (i - (lines.length - 1) / 2) * 15, line, cls)).join("");
  const fcArrow = (points, label, labelAt) => {
    const d = points.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
    let out = `<path d="${d}" class="fc-line" fill="none" marker-end="url(#dgArrow)"/>`;
    if (label) out += dgText(labelAt[0], labelAt[1], label, "dg-text fc-label");
    return out;
  };
  const fcIsTerminal = item => item && item.t === "r";
  const fcNormalize = branch => {
    if (branch === null || branch === undefined) return null;
    if (typeof branch === "string") return [/^(return|stop|break)\b/i.test(branch) ? fcR(branch) : fcA(branch)];
    if (Array.isArray(branch)) return branch.map(item => typeof item === "string" ? (/^(return|stop|break)\b/i.test(item) ? fcR(item) : fcA(item)) : item);
    return [branch];
  };
  const FC_GAP = 28;
  const fcLayout = item => {
    if (item.t === "a" || item.t === "r" || item.t === "s") {
      const lines = fcWrap(item.text, 30);
      const w = 230, h = lines.length * 15 + 22;
      return {
        w, h, terminal: item.t === "r",
        render: (cx, y) => {
          const cls = item.t === "a" ? "fc-action" : item.t === "s" ? "fc-start" : "fc-end";
          const rx = item.t === "a" ? 6 : h / 2;
          return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>` + fcText(cx, y + h / 2, lines, "dg-text fc-text");
        }
      };
    }
    if (item.t === "seq") return fcSequence(item.items);
    if (item.t === "d") {
      const lines = fcWrap(item.cond, 24);
      const dw = 250, dh = lines.length * 15 + 46;
      const yes = fcNormalize(item.yes), no = fcNormalize(item.no);
      const ly = yes ? fcSequence(yes) : null, ln = no ? fcSequence(no) : null;
      if (!ly !== !ln) {
        const only = ly || ln, onlyLabel = ly ? "Yes" : "No", sideLabel = ly ? "No" : "Yes";
        const side = Math.max(dw / 2, only.w / 2) + 22;
        const w = side * 2 + 16;
        const branchTop = dh + 26;
        const h = branchTop + only.h + 22;
        return {
          w, h, terminal: false,
          render: (cx, y) => {
            let out = `<polygon points="${cx},${y} ${cx + dw / 2},${y + dh / 2} ${cx},${y + dh} ${cx - dw / 2},${y + dh / 2}" class="fc-decision"/>` + fcText(cx, y + dh / 2, lines, "dg-text fc-text");
            out += fcArrow([[cx, y + dh], [cx, y + branchTop]], onlyLabel, [cx + 18, y + dh + 12]);
            out += only.render(cx, y + branchTop);
            const mergeY = y + h;
            if (!only.terminal) out += `<path d="M${cx} ${y + branchTop + only.h} L${cx} ${mergeY}" class="fc-line" fill="none"/>`;
            const sx = ly ? cx + side : cx - side, vx = ly ? cx + dw / 2 : cx - dw / 2;
            out += `<path d="M${vx} ${y + dh / 2} L${sx} ${y + dh / 2} L${sx} ${mergeY - 10} L${cx} ${mergeY - 10} L${cx} ${mergeY}" class="fc-line" fill="none"/>`;
            out += dgText(ly ? vx + 14 : vx - 16, y + dh / 2 - 9, sideLabel, "dg-text fc-label");
            return out;
          }
        };
      }
      const lw = ly ? ly.w : 40, rw = ln ? ln.w : 40;
      const w = Math.max(dw, lw + rw + 40);
      const branchTop = dh + 26;
      const bh = Math.max(ly ? ly.h : 0, ln ? ln.h : 0);
      const both = (ly && ly.terminal) && (ln && ln.terminal);
      const h = branchTop + bh + (both ? 0 : 22);
      return {
        w, h, terminal: both,
        render: (cx, y) => {
          let out = `<polygon points="${cx},${y} ${cx + dw / 2},${y + dh / 2} ${cx},${y + dh} ${cx - dw / 2},${y + dh / 2}" class="fc-decision"/>` + fcText(cx, y + dh / 2, lines, "dg-text fc-text");
          const leftX = cx - w / 2 + lw / 2, rightX = cx + w / 2 - rw / 2;
          const mergeY = y + h;
          out += fcArrow([[cx - dw / 2, y + dh / 2], [leftX, y + dh / 2], [leftX, y + branchTop]], "Yes", [cx - dw / 2 - 16, y + dh / 2 - 9]);
          out += fcArrow([[cx + dw / 2, y + dh / 2], [rightX, y + dh / 2], [rightX, y + branchTop]], "No", [cx + dw / 2 + 14, y + dh / 2 - 9]);
          [[ly, leftX], [ln, rightX]].forEach(([layout, x]) => {
            if (layout) {
              out += layout.render(x, y + branchTop);
              if (!layout.terminal && !both) out += `<path d="M${x} ${y + branchTop + layout.h} L${x} ${mergeY - 10} L${cx} ${mergeY - 10} L${cx} ${mergeY}" class="fc-line" fill="none"/>`;
            } else if (!both) {
              out += `<path d="M${x} ${y + branchTop} L${x} ${mergeY - 10} L${cx} ${mergeY - 10} L${cx} ${mergeY}" class="fc-line" fill="none"/>`;
            }
          });
          return out;
        }
      };
    }
    if (item.t === "l") {
      const lines = fcWrap(item.cond, 24);
      const dw = 250, dh = lines.length * 15 + 46;
      const body = fcSequence(fcNormalize(item.body));
      const inner = Math.max(dw, body.w);
      const margin = 30;
      const w = inner + margin * 2 + 20;
      const bodyTop = dh + 26;
      const h = bodyTop + body.h + 40;
      return {
        w, h, terminal: false,
        render: (cx, y) => {
          let out = `<polygon points="${cx},${y} ${cx + dw / 2},${y + dh / 2} ${cx},${y + dh} ${cx - dw / 2},${y + dh / 2}" class="fc-loop"/>` + fcText(cx, y + dh / 2, lines, "dg-text fc-text");
          out += fcArrow([[cx, y + dh], [cx, y + bodyTop]], "Yes", [cx + 18, y + dh + 12]);
          out += body.render(cx, y + bodyTop);
          const xl = cx - inner / 2 - margin, xr = cx + inner / 2 + margin;
          const bottom = y + bodyTop + body.h;
          if (!body.terminal) out += fcArrow([[cx, bottom], [cx, bottom + 14], [xl, bottom + 14], [xl, y + dh / 2], [cx - dw / 2, y + dh / 2]], "repeat", [xl + 26, bottom + 26]);
          out += fcArrow([[cx + dw / 2, y + dh / 2], [xr, y + dh / 2], [xr, y + h - 8], [cx, y + h - 8], [cx, y + h]], "No", [cx + dw / 2 + 14, y + dh / 2 - 9]);
          return out;
        }
      };
    }
    throw new Error("Unknown flow item");
  };
  const fcSequence = items => {
    const layouts = [];
    for (const item of items) {
      const layout = fcLayout(item);
      layouts.push(layout);
      if (layout.terminal) break;
    }
    const w = Math.max(...layouts.map(l => l.w));
    const h = layouts.reduce((sum, l) => sum + l.h, 0) + FC_GAP * (layouts.length - 1);
    return {
      w, h, terminal: layouts[layouts.length - 1].terminal,
      render: (cx, y) => {
        let out = "", top = y;
        layouts.forEach((layout, i) => {
          if (i) out += fcArrow([[cx, top - FC_GAP], [cx, top]]);
          out += layout.render(cx, top);
          top += layout.h + FC_GAP;
        });
        return out;
      }
    };
  };
  const renderFlowchart = number => {
    const flow = problemFlows[number];
    if (!flow) return "";
    const items = [{ t: "s", text: "Start" }, ...fcNormalize(flow)];
    const layout = fcSequence(items);
    const width = layout.w + 40, height = layout.h + 30;
    return svgWrap(width, height, layout.render(width / 2, 14));
  };
  const problemFlows = {
    1768: ["answer = [ ], i = 0", fcL("i < max(len1, len2)?", fcD("i < word1.length?", "push word1[i]", null), fcD("i < word2.length?", "push word2[i]", null), "i++"), "return answer.join('')"],
    1071: [fcD("str1 + str2 === str2 + str1?", "g = gcd(len1, len2)", "return \"\""), "return str1.slice(0, g)"],
    1431: ["max = largest candies value", "i = 0", fcL("i < n?", fcD("candies[i] + extra ≥ max?", "ans[i] = true", "ans[i] = false"), "i++"), "return ans"],
    605: ["i = 0", fcL("i < length and n > 0?", fcD("bed[i] empty and left and right empty?", ["bed[i] = 1", "n--"], null), "i++"), "return n === 0"],
    345: ["chars = s split, left = 0, right = n − 1", fcL("left < right?", "move left forward to a vowel", "move right back to a vowel", "swap chars[left], chars[right]", "left++, right--"), "return chars.join('')"],
    151: ["words = [ ], i = n − 1", fcL("i ≥ 0?", "skip spaces: i--", fcD("i < 0?", "stop", null), "end = i; move i back to word start", "words.push(s.slice(i + 1, end + 1))"), "return words.join(' ')"],
    238: ["answer = all 1s, prefix = 1", fcL("i = 0 … n − 1", "answer[i] = prefix", "prefix *= nums[i]"), "suffix = 1", fcL("i = n − 1 … 0", "answer[i] *= suffix", "suffix *= nums[i]"), "return answer"],
    334: ["first = ∞, second = ∞", fcL("next number x?", fcD("x ≤ first?", "first = x", fcD("x ≤ second?", "second = x", "return true"))), "return false"],
    443: ["read = 0, write = 0", fcL("read < n?", "end = read; extend end while same char", "chars[write++] = char", fcD("run length > 1?", "write each digit of the count", null), "read = end"), "return write"],
    283: ["write = 0", fcL("next value?", fcD("value ≠ 0?", ["nums[write] = value", "write++"], null)), fcL("write < n?", "nums[write++] = 0"), "return (array changed in place)"],
    392: ["i = 0 (s), j = 0 (t)", fcL("i < s.length and j < t.length?", fcD("s[i] === t[j]?", "i++", null), "j++"), "return i === s.length"],
    11: ["left = 0, right = n − 1, best = 0", fcL("left < right?", "area = (right − left) × min(h[left], h[right])", "best = max(best, area)", fcD("h[left] < h[right]?", "left++", "right--")), "return best"],
    1679: ["sort nums; left = 0, right = n − 1, count = 0", fcL("left < right?", "sum = nums[left] + nums[right]", fcD("sum === k?", ["count++", "left++, right--"], fcD("sum < k?", "left++", "right--"))), "return count"],
    643: ["sum = first k values; best = sum", fcL("i = k … n − 1", "sum += nums[i] − nums[i − k]", "best = max(best, sum)"), "return best / k"],
    1456: ["count vowels in first k chars; best = count", fcL("i = k … n − 1", fcD("s[i] is a vowel?", "count++", null), fcD("s[i − k] is a vowel?", "count--", null), "best = max(best, count)"), "return best"],
    1004: ["left = 0, zeros = 0, best = 0", fcL("right = 0 … n − 1", fcD("nums[right] === 0?", "zeros++", null), fcL("zeros > k?", fcD("nums[left] === 0?", "zeros--", null), "left++"), "best = max(best, right − left + 1)"), "return best"],
    1493: ["left = 0, zeros = 0, best = 0", fcL("right = 0 … n − 1", fcD("nums[right] === 0?", "zeros++", null), fcL("zeros > 1?", fcD("nums[left] === 0?", "zeros--", null), "left++"), "best = max(best, right − left)"), "return best"],
    1732: ["altitude = 0, highest = 0", fcL("next gain g?", "altitude += g", "highest = max(highest, altitude)"), "return highest"],
    724: ["total = sum(nums), left = 0", fcL("i = 0 … n − 1", fcD("left === total − left − nums[i]?", "return i", null), "left += nums[i]"), "return −1"],
    2215: ["set1 = Set(nums1), set2 = Set(nums2)", "only1 = values of set1 not in set2", "only2 = values of set2 not in set1", "return [only1, only2]"],
    1207: ["count each value in a map", "put all counts into a Set", fcD("Set size === map size?", "return true", "return false")],
    1657: [fcD("lengths equal?", null, "return false"), "count letters of both words", fcD("same set of letters?", null, "return false"), fcD("sorted counts equal?", "return true", "return false")],
    2352: ["map: row key → how many rows", "pairs = 0", fcL("col = 0 … n − 1", "build column key", "pairs += map[column key] or 0"), "return pairs"],
    2390: ["stack = [ ]", fcL("next char ch?", fcD("ch === '*'?", "stack.pop()", "stack.push(ch)")), "return stack.join('')"],
    735: ["stack = [ ]", fcL("next asteroid a?", "alive = true", fcL("alive, a < 0 and top > 0?", fcD("top < |a|?", "pop, keep checking", fcD("top === |a|?", ["pop", "alive = false"], "alive = false"))), fcD("alive?", "push a", null)), "return stack"],
    394: ["counts = [ ], prefixes = [ ], current = '', num = 0", fcL("next char ch?", fcD("digit?", "num = num × 10 + ch", fcD("ch === '['?", ["push num and current", "reset num, current"], fcD("ch === ']'?", "current = prefixes.pop() + current × counts.pop()", "current += ch")))), "return current"],
    933: ["ping(t): push t", fcL("oldest < t − 3000?", "drop oldest (head++)"), "return number of times kept"],
    649: ["radiant = R indices, dire = D indices", fcL("both queues non-empty?", "r = radiant front, d = dire front", fcD("r < d?", "radiant.push(r + n)", "dire.push(d + n)")), fcD("radiant non-empty?", "return 'Radiant'", "return 'Dire'")],
    2095: [fcD("only one node?", "return null", null), "slow = fast = head, prev = null", fcL("fast and fast.next?", "prev = slow", "slow = slow.next", "fast = fast.next.next"), "prev.next = slow.next", "return head"],
    328: [fcD("head is null?", "return head", null), "odd = head, even = head.next, evenHead = even", fcL("even and even.next?", "odd.next = even.next; odd = odd.next", "even.next = odd.next; even = even.next"), "odd.next = evenHead", "return head"],
    206: ["prev = null, curr = head", fcL("curr ≠ null?", "next = curr.next", "curr.next = prev", "prev = curr", "curr = next"), "return prev"],
    2130: ["find middle with slow / fast", "reverse the second half", "left = head, right = reversed half", fcL("right ≠ null?", "best = max(best, left.val + right.val)", "left = left.next, right = right.next"), "return best"],
    104: ["depth(node)", fcD("node is null?", "return 0", null), "l = depth(node.left)", "r = depth(node.right)", "return 1 + max(l, r)"],
    872: ["leaves(root1) and leaves(root2) by DFS", fcD("node is a leaf?", "add node.val", "visit left, then right"), fcD("same length and same values?", "return true", "return false")],
    1448: ["visit(node, maxSoFar) from root, −∞", fcD("node is null?", "return 0", null), fcD("node.val ≥ maxSoFar?", "good = 1", "good = 0"), "newMax = max(maxSoFar, node.val)", "return good + visit(left) + visit(right)"],
    437: ["prefix map = {0: 1}; visit(node, sum)", fcD("node is null?", "return 0", null), "sum += node.val", "paths = map[sum − target]", "map[sum]++", "paths += visit(left) + visit(right)", "map[sum]-- (backtrack)", "return paths"],
    1372: ["visit(node) → [goLeft, goRight]", fcD("node is null?", "return [−1, −1]", null), "goLeft = left child's goRight + 1", "goRight = right child's goLeft + 1", "best = max(best, goLeft, goRight)", "return best (at the root)"],
    236: ["lca(root)", fcD("root is null, p or q?", "return root", null), "left = lca(root.left), right = lca(root.right)", fcD("left and right both found?", "return root", "return left or right")],
    199: [fcD("root is null?", "return [ ]", null), "queue = [root]", fcL("queue not empty?", "answer.push(last node of this level)", "move this level's children into the queue"), "return answer"],
    1161: ["queue = [root], level = 0, best = −∞", fcL("queue not empty?", "level++; sum this level, queue children", fcD("sum > best?", "best = sum, bestLevel = level", null)), "return bestLevel"],
    700: ["node = root", fcL("node ≠ null?", fcD("node.val === val?", "return node", fcD("val < node.val?", "node = node.left", "node = node.right"))), "return null"],
    450: ["deleteNode(root, key)", fcD("root is null?", "return null", null), fcD("key < root.val?", "root.left = deleteNode(left)", fcD("key > root.val?", "root.right = deleteNode(right)", fcD("has both children?", ["copy successor value", "delete successor on the right"], "return the only child (or null)"))), "return root"],
    841: ["seen = {0}, stack = [0]", fcL("stack not empty?", "room = stack.pop()", fcL("next key in room?", fcD("key not seen?", "mark seen, push key", null))), "return seen.size === n"],
    547: ["seen = all false, provinces = 0", fcL("city = 0 … n − 1", fcD("city not seen?", ["provinces++", "DFS: mark every connected city"], null)), "return provinces"],
    1466: ["graph: a→b cost 1, b→a cost 0", "stack = [0], changes = 0", fcL("stack not empty?", "city = stack.pop()", fcL("next neighbour (not parent)?", "changes += cost", "push neighbour")), "return changes"],
    399: ["graph: a→b weight v, b→a weight 1/v", fcL("next query x / y?", fcD("x and y known?", "DFS from x, multiply weights to y", "answer −1")), "return answers"],
    1926: ["queue = [entrance, 0]; mark entrance", fcL("queue not empty?", "take [r, c, dist]", fcD("dist > 0 and on border?", "return dist", null), "push open neighbours with dist + 1"), "return −1"],
    994: ["queue = all rotten, fresh = count of 1s", fcL("queue not empty and fresh > 0?", "rot fresh neighbours of this level (fresh--)", "minutes++"), fcD("fresh === 0?", "return minutes", "return −1")],
    215: ["target = n − k, range = whole array", fcL("range not empty?", "pick random pivot; 3-way partition", fcD("target < low?", "search left part", fcD("target > high?", "search right part", "return nums[target]")))],
    2336: ["popSmallest()", fcD("heap has values?", "return heap.pop() (remove from set)", "return next++"), ],
    2542: ["pairs sorted by nums2 (desc), heap = [ ], sum = 0", fcL("next pair (n2, n1)?", "push n1, sum += n1", fcD("heap size > k?", "sum −= heap.pop()", null), fcD("heap size === k?", "best = max(best, sum × n2)", null)), "return best"],
    2462: ["fill left heap and right heap with candidates", fcL("hired < k?", fcD("left top ≤ right top?", "hire from left, refill left", "hire from right, refill right"), "total += cost"), "return total"],
    374: ["low = 1, high = n", fcL("low ≤ high?", "mid = low + (high − low) / 2", fcD("guess(mid) === 0?", "return mid", fcD("guess(mid) === −1?", "high = mid − 1", "low = mid + 1")))],
    2300: ["sort potions", fcL("next spell?", "binary search first potion with spell × potion ≥ success", "count = m − index"), "return counts"],
    162: ["left = 0, right = n − 1", fcL("left < right?", "mid = middle", fcD("nums[mid] > nums[mid + 1]?", "right = mid", "left = mid + 1")), "return left"],
    875: ["low = 1, high = max(piles)", fcL("low < high?", "speed = middle; hours = Σ ceil(pile / speed)", fcD("hours ≤ h?", "high = speed", "low = speed + 1")), "return low"],
    17: [fcD("digits empty?", "return [ ]", null), "backtrack(index = 0, path = '')", fcD("index === digits.length?", "save path", ["for each letter of digits[index]:", "backtrack(index + 1, path + letter)"]), "return all paths"],
    216: ["backtrack(start = 1, remaining = n, path = [ ])", fcD("path.length === k?", fcD("remaining === 0?", "save path", null), ["for d = start … 9 (stop if d > remaining)", "push d → backtrack(d + 1, remaining − d) → pop"]), "return saved paths"],
    1137: [fcD("n < 3?", "return [0, 1, 1][n]", null), "a = 0, b = 1, c = 1", fcL("i = 3 … n", "next = a + b + c", "a = b, b = c, c = next"), "return c"],
    746: ["twoBack = 0, oneBack = 0", fcL("step = 2 … n", "cur = min(oneBack + cost[step − 1], twoBack + cost[step − 2])", "twoBack = oneBack, oneBack = cur"), "return oneBack"],
    198: ["prev2 = 0, prev1 = 0", fcL("next house money?", "cur = max(prev1, prev2 + money)", "prev2 = prev1, prev1 = cur"), "return prev1"],
    790: [fcD("n < 3?", "return n", null), "a = 1, b = 1, c = 2", fcL("i = 3 … n", "next = (2c + a) mod 1e9+7", "a = b, b = c, c = next"), "return c"],
    62: ["dp = row of n ones", fcL("row = 1 … m − 1", fcL("col = 1 … n − 1", "dp[col] += dp[col − 1]")), "return dp[n − 1]"],
    1143: ["dp row of zeros (length of shorter + 1)", fcL("i over longer text", "diagonal = 0", fcL("j over shorter text", fcD("chars match?", "dp[j] = diagonal + 1", "dp[j] = max(dp[j], dp[j − 1])"), "move diagonal forward")), "return dp[last]"],
    714: ["cash = 0, hold = −prices[0]", fcL("next day price?", "cash = max(cash, hold + price − fee)", "hold = max(hold, oldCash − price)"), "return cash"],
    72: ["dp = 0 … len2 (insert costs)", fcL("i = 1 … len1", "diagonal = dp[0]; dp[0] = i", fcL("j = 1 … len2", fcD("letters equal?", "dp[j] = diagonal", "dp[j] = 1 + min(diagonal, dp[j], dp[j − 1])"))), "return dp[len2]"],
    338: ["bits = n + 1 zeros", fcL("i = 1 … n", "bits[i] = bits[i >> 1] + (i & 1)"), "return bits"],
    136: ["result = 0", fcL("next num?", "result ^= num"), "return result"],
    1318: ["flips = 0", fcL("a, b or c has bits left?", "read lowest bits of a, b, c", fcD("c bit is 1?", fcD("a bit and b bit both 0?", "flips += 1", null), "flips += a bit + b bit"), "shift a, b, c right"), "return flips"],
    208: ["insert(word): node = root", fcL("next letter?", fcD("child missing?", "create child", null), "node = child"), "node.isWord = true", "search / startsWith: walk letters, fail if missing"],
    1268: ["sort products", fcL("next letter of searchWord?", "prefix += letter", "binary search first product ≥ prefix", "take up to 3 that start with prefix"), "return suggestions"],
    435: ["sort by end; kept = 1, end = first end", fcL("next interval?", fcD("start ≥ end?", ["kept++", "end = this end"], "skip (overlap)")), "return n − kept"],
    452: ["sort by end; arrows = 1, pos = first end", fcL("next balloon?", fcD("start > pos?", ["arrows++", "pos = this end"], "already burst")), "return arrows"],
    739: ["answer = zeros, stack = [ ]", fcL("i = 0 … n − 1", fcL("stack and temps[i] > temps[top]?", "j = stack.pop()", "answer[j] = i − j"), "stack.push(i)"), "return answer"],
    901: ["next(price): span = 1", fcL("stack top price ≤ price?", "span += pop().span"), "push [price, span]", "return span"]
  };
  const buildAlgorithmDryRun = (number, input, output) => {
    if (number === "1768") {
      const word1 = labReadStringArgument(input, "word1"), word2 = labReadStringArgument(input, "word2");
      const steps = [{ label: "INPUT", title: "Load the sample", explanation: "Start with an empty result and i = 0.", state: { word1, word2, result: "" } }];
      let result = "";
      for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
        const taken = [];
        if (i < word1.length) { result += word1[i]; taken.push(`word1[${i}] = '${word1[i]}'`); }
        if (i < word2.length) { result += word2[i]; taken.push(`word2[${i}] = '${word2[i]}'`); }
        steps.push({ label: "MERGE", title: `Index ${i}`, explanation: `Add ${taken.join(", then ")}.`, state: { i, result } });
      }
      steps.push({ label: "OUTPUT", title: "Return the result", explanation: `The result is '${result}'.`, state: { result } });
      return steps;
    }
    return labBuildDetailedSteps({ number, input, output, title: "" });
  };
  const renderAlgorithmDetails = (card, number, input, output) => {
    const list = card.querySelector("#v7Steps");
    list.replaceChildren(...(detailedAlgorithmSteps[number] || []).map(step => {
      const [title, detail] = step.split(" | ");
      const item = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = title;
      const text = document.createElement("span");
      text.textContent = detail || "";
      item.append(strong, text);
      return item;
    }));
    const holder = card.querySelector("#v7Dry");
    holder.replaceChildren();
    let steps = [];
    try { steps = buildAlgorithmDryRun(number, input, output) || []; } catch (error) { steps = []; }
    setupAlgorithmSubTabs(card);
    try { card.querySelector("#v7Flow").innerHTML = renderFlowchart(number); } catch (error) { card.querySelector("#v7Flow").textContent = ""; }
    card.querySelector('.v7-subtab[data-sub="visual"]').click();
    card.querySelector("#v7VisualNote").textContent = `Example: ${input} → ${output}. Use Next / Play to watch the diagram change at every step.`;
    try { card.v7Inputs = labParseValues(input); } catch (error) { card.v7Inputs = {}; }
    setupStepper(card, number, steps);
    card.querySelector("#v7DryNote").textContent = steps.length
      ? `Input: ${input} → expected output: ${output}. Every row is one step of the algorithm with the variables after that step.`
      : "A dry run is not available for this example.";
    if (!steps.length) return;
    const table = document.createElement("table");
    table.className = "v7-dry-table";
    const head = document.createElement("thead");
    head.innerHTML = "<tr><th>#</th><th>Step</th><th>What happens</th><th>State after this step</th></tr>";
    const body = document.createElement("tbody");
    steps.forEach((step, index) => {
      const row = document.createElement("tr");
      const cells = [String(index + 1), step.label || "", null, null].map(() => document.createElement("td"));
      cells[0].textContent = String(index + 1);
      const badge = document.createElement("span");
      badge.className = "v7-badge";
      badge.textContent = step.label || "STEP";
      cells[1].appendChild(badge);
      const title = document.createElement("strong");
      title.textContent = step.title || "";
      const explanation = document.createElement("div");
      explanation.textContent = step.explanation || "";
      cells[2].append(title, explanation);
      Object.entries(step.state || {}).forEach(([key, value]) => {
        const line = document.createElement("div");
        line.className = "v7-state";
        const name = document.createElement("b");
        name.textContent = `${key} = `;
        let shown = labFormatValue(value);
        if (shown.length > 140) shown = shown.slice(0, 137) + "…";
        line.append(name, document.createTextNode(shown));
        cells[3].appendChild(line);
      });
      row.append(...cells);
      body.appendChild(row);
    });
    table.append(head, body);
    const scroller = document.createElement("div");
    scroller.className = "v7-dry-scroll";
    scroller.appendChild(table);
    holder.appendChild(scroller);
  };
  const specificAlgorithms = {
    1768: {
      start: "Start with word1 and word2.",
      setup: "Set i = 0 and result = empty.",
      question: "Do either words still have a character at index i?",
      yes: "Add word1[i] if it exists, then add word2[i] if it exists.",
      update: "Increase i by 1 and repeat the check.",
      no: "No characters remain to add.",
      result: "Return result."
    },
    1071: {
      start: "Start with str1 and str2.",
      setup: "Prepare both concatenation orders: str1 + str2 and str2 + str1.",
      question: "Are the two concatenations equal?",
      yes: "Find gcd of the string lengths.",
      update: "Take that many characters from the start of str1.",
      no: "The strings do not share a repeating base.",
      result: "Return the prefix, or an empty string when the check failed."
    },
    1431: {
      start: "Start with the candies list and extraCandies.",
      setup: "Find the current maximum candy count.",
      question: "Is there another child to check?",
      yes: "Add extraCandies to this child's count and compare it with the maximum.",
      update: "Save true or false, then move to the next child.",
      no: "Every child has been checked.",
      result: "Return the list of true/false answers."
    },
    605: {
      start: "Start with the flowerbed and the number n.",
      setup: "Set the plot index to 0; treat plots outside the bed as empty.",
      question: "Are flowers still needed and plots left to inspect?",
      yes: "If this plot and both neighbors are empty, plant a flower here.",
      update: "Decrease n after planting, then move to the next plot.",
      no: "Stop when n reaches 0 or the last plot is checked.",
      result: "Return whether n is 0."
    },
    345: {
      start: "Start with string s.",
      setup: "Copy s into a character array; put left and right pointers at its ends.",
      question: "Are left and right still before each other?",
      yes: "Move each pointer until it finds a vowel, then swap those vowels.",
      update: "Move left forward and right backward.",
      no: "The pointers met or crossed; all vowel pairs have been handled.",
      result: "Return the rebuilt string."
    },
    151: {
      start: "Start with the input sentence.",
      setup: "Set i at the last character and create an empty result.",
      question: "Is there another word before or at i?",
      yes: "Skip spaces, then find the current word by scanning left.",
      update: "Append that word with one separator, then continue before it.",
      no: "The scan has reached the beginning of the sentence.",
      result: "Return the words in reverse order with single spaces."
    },
    238: {
      start: "Start with nums.",
      setup: "Create answer; set prefix = 1.",
      question: "Are there positions left in the left-to-right pass?",
      yes: "Write the product before this position into answer[i].",
      update: "Multiply prefix by nums[i], then move right.",
      no: "The prefix pass is done; start a right-to-left pass with suffix = 1.",
      result: "Multiply each answer position by its suffix product, then return answer without division.",
      repeat: "↻ Continue the prefix pass; then run the suffix pass.",
      noLabel: "NO · SUFFIX PASS"
    },
    334: {
      start: "Start with nums.",
      setup: "Set first and second to infinity.",
      question: "Is there another number to inspect?",
      yes: "Replace first or second with a smaller value; if the number is larger than both, a triplet is found.",
      update: "Move to the next number.",
      no: "The list ended without finding a triplet.",
      result: "Return true as soon as the triplet is found; otherwise return false."
    },
    443: {
      start: "Start with the character array.",
      setup: "Set read = 0 and write = 0.",
      question: "Are unread characters left?",
      yes: "Find this character's full run; write the character and its count when greater than 1.",
      update: "Set read to the next run and continue writing at write.",
      no: "All character runs have been compressed.",
      result: "Return write, the new length."
    }
  };
  const makeAlgorithmFlow = (setup, question, yes, update, no, result, repeat, yesLabel, noLabel) => ({
    setup,
    question,
    yes,
    update,
    no,
    result,
    repeat: repeat || "↻ Repeat the check",
    yesLabel,
    noLabel
  });
  Object.assign(specificAlgorithms, {
    283: makeAlgorithmFlow(
      "Set write = 0, the next position for a non-zero value.",
      "Are there unread values?",
      "If nums[read] is non-zero, copy it to nums[write].",
      "Advance read and write only when a non-zero value is copied.",
      "All values have been scanned.",
      "Fill the remaining positions with zeroes and return the modified array.",
      "↻ Scan the next value."
    ),
    392: makeAlgorithmFlow(
      "Set i = 0 for s and j = 0 for t.",
      "Are there characters left in t and unmatched characters in s?",
      "If t[j] equals s[i], advance i to match the next character of s.",
      "Advance j for every character examined in t.",
      "t ended or every character of s was matched.",
      "Return whether i reached s.length.",
      "↻ Continue scanning t."
    ),
    11: makeAlgorithmFlow(
      "Place left and right at the two ends; set bestArea = 0.",
      "Are left and right still different positions?",
      "Compute (right - left) × min(height[left], height[right]) and keep the larger area.",
      "Move the pointer at the shorter wall inward; it is the only move that can improve the limiting height.",
      "The pointers met, so every useful pair has been considered.",
      "Return bestArea.",
      "↻ Recalculate with the narrower container."
    ),
    1679: makeAlgorithmFlow(
      "Sort nums; place left and right at opposite ends and set pairs = 0.",
      "Are at least two values left and fewer than maxOperations pairs found?",
      "Compare nums[left] + nums[right] with k.",
      "If equal, count the pair and move both pointers; if low, move left; if high, move right.",
      "No valid pair of positions remains or the operation limit is reached.",
      "Return pairs.",
      "↻ Try the next candidate pair."
    ),
    643: makeAlgorithmFlow(
      "Sum the first k values; set bestSum to that window sum.",
      "Is there another complete window after the current one?",
      "Slide one step: subtract the value leaving and add the value entering.",
      "Keep the larger window sum and advance the right edge.",
      "Every length-k window has been checked.",
      "Return bestSum / k.",
      "↻ Evaluate the next length-k window."
    ),
    1456: makeAlgorithmFlow(
      "Count vowels in the first k characters; set best to that count.",
      "Can the length-k window move one character to the right?",
      "Remove the outgoing character's vowel contribution and add the incoming character's contribution.",
      "Update best with the new vowel count.",
      "The last length-k substring has been checked.",
      "Return best.",
      "↻ Slide the window by one character."
    ),
    1004: makeAlgorithmFlow(
      "Set left = 0, zeroCount = 0, and bestLength = 0.",
      "Are there more values to add at the right edge?",
      "Add nums[right]; increase zeroCount if it is zero.",
      "While zeroCount > k, move left forward and remove any departed zero; then update bestLength.",
      "Every right edge has been processed.",
      "Return bestLength.",
      "↻ Extend the window, shrinking it only when it has too many zeroes."
    ),
    1493: makeAlgorithmFlow(
      "Set left = 0, zeroCount = 0, and bestLength = 0.",
      "Are there more values to add at the right edge?",
      "Add nums[right] and count it if it is zero.",
      "Shrink until at most one zero remains; record right - left because one element must be deleted.",
      "The array has been scanned.",
      "Return bestLength.",
      "↻ Grow the window and keep at most one zero inside it."
    ),
    1732: makeAlgorithmFlow(
      "Set altitude = 0 and highest = 0, since the trip starts at altitude zero.",
      "Are there gains left to apply?",
      "Add the current gain to altitude.",
      "Update highest if the new altitude is larger.",
      "Every gain has been applied.",
      "Return highest.",
      "↻ Move to the next altitude change."
    ),
    724: makeAlgorithmFlow(
      "Compute total = sum(nums); set leftSum = 0.",
      "Is there an index left to test?",
      "At index i, compare leftSum with total - leftSum - nums[i].",
      "If equal, return i; otherwise add nums[i] to leftSum and continue.",
      "No index has equal left and right sums.",
      "Return -1.",
      "↻ Test the next index."
    ),
    2215: makeAlgorithmFlow(
      "Build a set for each array and prepare two result lists.",
      "Are there values left in either array to check?",
      "Add a value from nums1 only if absent from set2; add a value from nums2 only if absent from set1.",
      "Continue through both arrays, keeping each result unique.",
      "Both arrays have been checked.",
      "Return the two lists of distinct values.",
      "↻ Check the next value against the opposite set."
    ),
    1207: makeAlgorithmFlow(
      "Count each number's frequency in a map.",
      "Are any frequencies left to examine?",
      "Try to add the frequency to a set of frequencies.",
      "If it is already present, return false; otherwise continue.",
      "Every frequency was unique.",
      "Return true.",
      "↻ Check the next frequency."
    ),
    1657: makeAlgorithmFlow(
      "Count each character in both strings.",
      "Do both strings have the same set of present characters?",
      "If not, return false; otherwise sort both lists of nonzero frequencies.",
      "Compare the sorted frequency lists.",
      "The character sets differ or a frequency differs.",
      "Return true only when both the character sets and frequency lists match.",
      "↻ Compare the next character or frequency."
    ),
    2352: makeAlgorithmFlow(
      "Encode each row and count how often each row key occurs.",
      "Are there columns left to form and check?",
      "Build the current column key and add its row-key frequency to the pair count.",
      "Move to the next column.",
      "Every column has been checked.",
      "Return the number of equal row-column pairs.",
      "↻ Build the next column key."
    ),
    2390: makeAlgorithmFlow(
      "Create an empty character stack.",
      "Are there characters left in s?",
      "Push an ordinary character; when a star appears, pop the most recent character.",
      "Continue with the next character.",
      "The full string has been processed.",
      "Join the remaining stack characters and return them.",
      "↻ Apply the rule to the next character."
    ),
    735: makeAlgorithmFlow(
      "Create an empty stack for asteroids that survive so far.",
      "Are there asteroids left to process?",
      "While the stack top moves right and the current asteroid moves left, resolve their size-based collision.",
      "Push the current asteroid only if it survived; continue to the next one.",
      "Every asteroid has been processed.",
      "Return the stack of surviving asteroids.",
      "↻ Resolve any collision, then inspect the next asteroid."
    ),
    394: makeAlgorithmFlow(
      "Create stacks for repeat counts and saved text; set current text to empty.",
      "Are there encoded characters left?",
      "Accumulate digits; on '[', save the count and prefix; on ']', expand the saved prefix plus repeated text.",
      "Append ordinary letters to the current text and advance.",
      "The encoded string has ended.",
      "Return the fully expanded text.",
      "↻ Read the next character, nesting or closing a repeat as needed."
    ),
    933: makeAlgorithmFlow(
      "Receive request time t and append it to the queue.",
      "Is the oldest queued time smaller than t - 3000?",
      "Remove that outdated time from the front of the queue.",
      "Repeat until the front is within the inclusive 3000-millisecond window.",
      "No outdated request remains.",
      "Return the queue size for this request.",
      "↻ Remove another outdated request, if present."
    ),
    649: makeAlgorithmFlow(
      "Queue Radiant and Dire senator indices separately; set n to the senate length.",
      "Do both queues still contain a senator?",
      "Remove the front senator from each queue; the earlier index bans the other.",
      "Re-enqueue the winner at index + n so it acts in a later round.",
      "One party's queue is empty.",
      "Return the party whose queue is not empty.",
      "↻ Compare the next active senators."
    ),
    2095: makeAlgorithmFlow(
      "Set slow and fast to head; keep prev to track the node before slow.",
      "Can fast advance by two nodes?",
      "Advance slow by one and fast by two, updating prev before moving slow.",
      "When fast cannot advance, bypass slow through prev.next.",
      "slow is at the middle node (the second middle for an even length).",
      "Return prev.next for a one-node list, otherwise return head after unlinking slow.",
      "↻ Move toward the list's midpoint."
    ),
    328: makeAlgorithmFlow(
      "Keep pointers to the odd-position and even-position nodes and save the even head.",
      "Is another even-position node available to link?",
      "Link the next odd node to the next odd node, and the next even node to the next even node.",
      "Advance both chains while preserving their next pointers.",
      "The nodes have been split into odd and even positions.",
      "Attach the even chain after the odd tail and return head.",
      "↻ Extend each position chain."
    ),
    206: makeAlgorithmFlow(
      "Set prev = null and current = head.",
      "Is current a node?",
      "Save current.next before changing the link.",
      "Point current.next to prev, then advance prev and current.",
      "current is null, so every link has been reversed.",
      "Return prev as the new head.",
      "↻ Reverse one link and advance."
    ),
    2130: makeAlgorithmFlow(
      "Find the midpoint with slow/fast pointers; prepare the second half for reversal.",
      "Are there nodes left in the reversed half?",
      "Pair its current value with the corresponding first-half value and update the maximum sum.",
      "Advance both pointers.",
      "All twin pairs have been compared.",
      "Return the maximum twin sum.",
      "↻ Compare the next pair of nodes."
    ),
    104: makeAlgorithmFlow(
      "Start a recursive depth calculation at the root.",
      "Is the current node null?",
      "Return depth 0 for this empty child.",
      "Pass the base-case value back to the parent call.",
      "The node exists; recursively calculate its left and right depths.",
      "Return 1 + max(leftDepth, rightDepth) for this call; the root call is the answer.",
      "↻ Recurse into children, then combine their returned depths.",
      "YES · BASE CASE",
      "NO · RECURSE"
    ),
    872: makeAlgorithmFlow(
      "Traverse each tree left-to-right and collect values only at leaf nodes.",
      "Are there nodes left in either tree traversal?",
      "Visit left before right; append a node's value only when it has no children.",
      "Build the two leaf-value sequences.",
      "Both trees have been fully traversed.",
      "Return whether the two leaf sequences are equal.",
      "↻ Visit the next node in left-to-right order."
    ),
    1448: makeAlgorithmFlow(
      "Start DFS at the root with the path maximum initialized below any node value.",
      "Is there a node on this path to process?",
      "Count it as good when its value is at least the maximum seen before it.",
      "Pass max(previous maximum, node value) to both children.",
      "The current path has reached a null child.",
      "Return the total good-node count.",
      "↻ Continue DFS with the updated path maximum."
    ),
    437: makeAlgorithmFlow(
      "Set prefixSum = 0 and seed a frequency map with prefix 0 occurring once.",
      "Is there a node in the current DFS path?",
      "Add its value; count prior prefixes equal to prefixSum - targetSum.",
      "Add this prefix to the map, recurse into children, then remove it when backtracking.",
      "The current path has reached a null child.",
      "Return the accumulated count of downward target-sum paths.",
      "↻ Carry the path prefix into a child, then undo it on return."
    ),
    1372: makeAlgorithmFlow(
      "Start DFS with left- and right-starting ZigZag lengths for the root.",
      "Is there a node whose child states need processing?",
      "A left move continues the parent's right-starting path; a right move continues its left-starting path.",
      "Update the global maximum and pass the two lengths to each child.",
      "Every root-to-descendant choice has been explored.",
      "Return the longest ZigZag length.",
      "↻ Recurse with the direction-specific lengths."
    ),
    236: makeAlgorithmFlow(
      "Start a recursive search at the root for p and q.",
      "Is the current node null, p, or q?",
      "Return this node (including null) to the parent call.",
      "Pass the returned value upward.",
      "Otherwise search both children; if both results exist, this node is the split point.",
      "Return the non-null child result, or the root call's lowest common ancestor.",
      "↻ Search both subtrees and combine their returned nodes.",
      "YES · RETURN NODE",
      "NO · SEARCH CHILDREN"
    ),
    199: makeAlgorithmFlow(
      "Queue the root and prepare a list for rightmost values.",
      "Is the queue nonempty at the start of a level?",
      "Process exactly the current queue size so only one tree level is handled.",
      "Append the level's last value, then queue its children from left to right.",
      "All levels have been processed.",
      "Return the recorded right-side view.",
      "↻ Move to the next level."
    ),
    1161: makeAlgorithmFlow(
      "Queue the root; initialize the best level sum and level number.",
      "Is another tree level waiting in the queue?",
      "Remove exactly that level's nodes and add their values.",
      "Update the best sum/level if larger, then enqueue children.",
      "The queue is empty.",
      "Return the level with the greatest sum.",
      "↻ Sum the next level."
    ),
    700: makeAlgorithmFlow(
      "Set current to the BST root.",
      "Is current non-null and not the target value?",
      "If target is smaller, move left; otherwise move right.",
      "Continue until the value is found or the search falls off the tree.",
      "The target is found or current becomes null.",
      "Return current (the matching node, or null).",
      "↻ Compare at the next BST node."
    ),
    450: makeAlgorithmFlow(
      "Start at the root and keep track of the parent while searching for key.",
      "Is the current node present and different from key?",
      "Move left or right according to the BST ordering.",
      "At the match, reconnect its child if it has at most one; otherwise copy the right-subtree successor and remove that successor.",
      "The key was found or the search reached null.",
      "Return the possibly updated root.",
      "↻ Follow the one BST branch that can contain key."
    ),
    841: makeAlgorithmFlow(
      "Start DFS or BFS at room 0 and mark it visited.",
      "Are there reachable rooms left to explore?",
      "For each key in the current room, visit the room if it has not been seen.",
      "Add newly discovered rooms to the traversal.",
      "No unvisited keyed room remains reachable.",
      "Return whether every room was visited.",
      "↻ Follow another key."
    ),
    547: makeAlgorithmFlow(
      "Set provinceCount = 0 and mark every city unvisited.",
      "Is there an unvisited city?",
      "Start a traversal there and mark every city connected to it.",
      "Increment provinceCount once for that complete connected component.",
      "Every city belongs to a discovered component.",
      "Return provinceCount.",
      "↻ Start the next component, if any."
    ),
    1466: makeAlgorithmFlow(
      "Build adjacency entries from city 0, recording whether each traversed road points the wrong way.",
      "Are there neighboring cities left in the DFS/BFS?",
      "Visit each unvisited neighbor and add its reversal cost.",
      "Continue outward from city 0, marking cities visited.",
      "All cities have been reached.",
      "Return the total number of roads to reverse.",
      "↻ Follow the next edge away from city 0."
    ),
    399: makeAlgorithmFlow(
      "Build a weighted graph with a/b = value and b/a = 1/value.",
      "Are there queries left to answer?",
      "Search from the query's source while multiplying edge ratios along the path.",
      "Return -1 for an unknown or unreachable pair; otherwise save the path product.",
      "Every query has been answered.",
      "Return the list of query results.",
      "↻ Search the graph for the next query."
    ),
    1926: makeAlgorithmFlow(
      "Queue the entrance with distance 0 and mark it visited.",
      "Is there a maze cell left in the BFS queue?",
      "Explore its four open, unvisited neighbors at distance +1.",
      "If a dequeued cell is a border exit other than the entrance, return its distance.",
      "The queue empties without reaching an exit.",
      "Return -1 when no exit is reachable.",
      "↻ Explore the next distance layer."
    ),
    994: makeAlgorithmFlow(
      "Queue every rotten orange and count all fresh oranges.",
      "Are fresh oranges left and any newly rotten oranges to spread from?",
      "Process the current queue level; each adjacent fresh orange becomes rotten.",
      "Decrease fresh for each change and increment minutes after the level.",
      "No fresh orange remains or no more spread is possible.",
      "Return minutes if fresh is zero; otherwise return -1.",
      "↻ Spread rot for one more minute."
    ),
    215: makeAlgorithmFlow(
      "Set target index = nums.length - k and choose a pivot.",
      "Is the pivot's final partition index different from target?",
      "Partition values so smaller values are on one side and larger values on the other.",
      "Keep only the side containing target and partition again.",
      "The pivot is at target.",
      "Return nums[target], the kth largest value.",
      "↻ Narrow the search to the target's side."
    ),
    2336: makeAlgorithmFlow(
      "Track nextFresh, the smallest never-popped value, plus a min-heap/set of restored values.",
      "Is there a restored value smaller than nextFresh?",
      "If yes, pop and return the smallest restored value; otherwise return nextFresh and increment it.",
      "For addBack(num), store it only when num < nextFresh and it is not already stored.",
      "A popSmallest operation always has a value available.",
      "Return the smallest available value for each pop operation.",
      "↻ Handle the next operation."
    ),
    2542: makeAlgorithmFlow(
      "Sort indices by nums2 descending; create a min-heap and running sum for nums1.",
      "Are candidate indices left to process?",
      "Add this nums1 value; keep only the k largest nums1 values in the heap.",
      "When heap size is k, score sum(nums1) × current nums2 and update the best.",
      "Every nums2 threshold has been considered.",
      "Return the maximum subsequence score.",
      "↻ Add the next candidate threshold."
    ),
    2462: makeAlgorithmFlow(
      "Fill min-heaps with up to candidates workers from the left and right ends.",
      "Have fewer than k workers been hired?",
      "Hire the cheaper heap top; on a tie, choose the smaller original index.",
      "Add that worker's cost and refill from the same side if workers remain.",
      "k hires have been made.",
      "Return the total hiring cost.",
      "↻ Compare the next available candidates."
    ),
    374: makeAlgorithmFlow(
      "Set low = 1 and high = n.",
      "Is low <= high?",
      "Guess mid and read whether the secret is lower, higher, or equal.",
      "Move high to mid - 1 or low to mid + 1 according to the feedback.",
      "The guess matched the secret.",
      "Return mid.",
      "↻ Guess the middle of the remaining range."
    ),
    2300: makeAlgorithmFlow(
      "Sort potions in ascending order and set successfulPairs = 0.",
      "Are spells left to check?",
      "For this spell, binary-search the first potion where spell × potion >= success.",
      "Add the number of potions from that index to the end.",
      "Every spell has been processed.",
      "Return successfulPairs.",
      "↻ Find the threshold for the next spell."
    ),
    162: makeAlgorithmFlow(
      "Set low = 0 and high = nums.length - 1; treat outside neighbors as negative infinity.",
      "Are low and high different?",
      "Compare nums[mid] with nums[mid + 1].",
      "If the slope rises, keep the right half; otherwise keep the left half including mid.",
      "One candidate index remains.",
      "Return the remaining peak index.",
      "↻ Keep the half that must contain a peak."
    ),
    875: makeAlgorithmFlow(
      "Set the minimum speed to 1 and maximum speed to the largest pile.",
      "Is there a speed range left to test?",
      "Try mid speed and sum ceil(pile / mid) hours across all piles.",
      "If hours <= h, save mid and search slower; otherwise search faster.",
      "The range is exhausted after recording the smallest feasible speed.",
      "Return the minimum speed that finishes within h hours.",
      "↻ Halve the possible speed range."
    ),
    17: makeAlgorithmFlow(
      "Map each digit to letters and start with an empty path.",
      "Are there digits left at the current depth?",
      "Try each letter mapped from the current digit and append it to the path.",
      "Recurse to the next digit, then remove the letter to try its sibling.",
      "The path has one letter per input digit.",
      "Add the completed path to the answer; return all combinations.",
      "↻ Explore the next letter choice."
    ),
    216: makeAlgorithmFlow(
      "Start with next digit 1, an empty path, k picks, and target sum.",
      "Can another increasing digit be chosen without exceeding the target?",
      "Choose a digit, reduce picks and remaining sum, then recurse using only larger digits.",
      "Undo the choice; prune when too few digits remain or the sum is impossible.",
      "The path has k digits or no valid choice remains.",
      "Save a path only when k picks are used and remaining sum is zero; return all paths.",
      "↻ Try the next larger digit."
    ),
    1137: makeAlgorithmFlow(
      "Handle n = 0, 1, or 2 directly; initialize the first three Tribonacci values.",
      "Are there indices from 3 through n left?",
      "Compute next = first + second + third.",
      "Shift the three saved values forward.",
      "The nth value has been computed.",
      "Return the value for index n.",
      "↻ Compute the next Tribonacci number."
    ),
    746: makeAlgorithmFlow(
      "Use the first two costs as starting states (or zero when already at the top).",
      "Are there steps from index 2 onward?",
      "Set costToReachHere = cost[i] + min(cost to reach i-1, cost to reach i-2).",
      "Keep the latest two costs and move to the next step.",
      "All step costs have been processed.",
      "Return the cheaper cost of reaching the top from the final two steps.",
      "↻ Reuse the previous two minimum costs."
    ),
    198: makeAlgorithmFlow(
      "Set the best robbery amounts for the first two houses.",
      "Are there houses left to consider?",
      "Compare skipping this house with robbing it plus the best amount from two houses back.",
      "Save the larger amount and shift the two rolling states.",
      "Every house has been considered.",
      "Return the best amount without robbing adjacent houses.",
      "↻ Decide whether to rob or skip the next house."
    ),
    790: makeAlgorithmFlow(
      "Return n directly when n < 3; otherwise set dp[0] = 1, dp[1] = 1, and dp[2] = 2.",
      "Are there widths i from 3 through n left to compute?",
      "Use dp[i] = (2 × dp[i - 1] + dp[i - 3]) mod 1,000,000,007.",
      "Shift the three rolling values forward to represent dp[i - 3], dp[i - 2], and dp[i - 1].",
      "The board width n is fully processed.",
      "Return the number of tilings modulo 1,000,000,007.",
      "↻ Compute the next full-width tiling count."
    ),
    62: makeAlgorithmFlow(
      "Create a one-dimensional ways array; initialize the start cell to one path.",
      "Are there grid cells left in row-major order?",
      "For a non-first-column cell, add paths from the left to the paths from above.",
      "Keep the updated count in ways[column].",
      "The bottom-right cell has been processed.",
      "Return the path count stored for the destination.",
      "↻ Update the next grid cell."
    ),
    1143: makeAlgorithmFlow(
      "Create a DP table for prefixes of text1 and text2; empty-prefix values are zero.",
      "Are there character pairs left in the table?",
      "If characters match, use diagonal + 1; otherwise take the larger top or left value.",
      "Store the result for this pair of prefixes.",
      "The full prefix table has been filled.",
      "Return the bottom-right LCS length.",
      "↻ Fill the next DP cell."
    ),
    714: makeAlgorithmFlow(
      "Initialize cash (not holding) and hold (holding a share) states.",
      "Are there prices left to process?",
      "Update cash by possibly selling; update hold by possibly buying and paying the fee.",
      "Use the previous day's states for both transitions.",
      "The last price has been processed.",
      "Return cash, the best profit while not holding a share.",
      "↻ Apply both state transitions for the next price."
    ),
    72: makeAlgorithmFlow(
      "Initialize the first DP row and column as insertion/deletion counts.",
      "Are there character pairs left to compare?",
      "If characters match, copy the diagonal cost; otherwise add one to the cheapest insert, delete, or replace.",
      "Store the edit distance for the two current prefixes.",
      "The full DP table has been filled.",
      "Return the bottom-right edit distance.",
      "↻ Fill the next prefix-pair state."
    ),
    338: makeAlgorithmFlow(
      "Set bits[0] = 0.",
      "Are there values from 1 through n left?",
      "Use bits[i] = bits[i >> 1] + (i & 1).",
      "Store the count and advance i.",
      "Every number through n has been processed.",
      "Return the bits array.",
      "↻ Derive the next count from an already-computed smaller number."
    ),
    136: makeAlgorithmFlow(
      "Set result = 0.",
      "Are numbers left in the array?",
      "XOR the current number into result.",
      "Continue; each duplicated pair cancels because x XOR x = 0.",
      "All numbers have been combined.",
      "Return result, the unpaired number.",
      "↻ XOR the next number into the running result."
    ),
    1318: makeAlgorithmFlow(
      "Set flips = 0 and inspect the bits of a, b, and c.",
      "Are any relevant bits left?",
      "If c's bit is 1, a and b need at least one 1; if c's bit is 0, count every 1 in a and b.",
      "Add the required flips and shift to the next bit.",
      "All bits have been inspected.",
      "Return flips.",
      "↻ Evaluate the next bit position."
    ),
    208: makeAlgorithmFlow(
      "Start at the trie root for the requested insert, search, or prefix operation.",
      "Are characters left in the input word?",
      "Follow the matching child; create it for insert, or fail search/prefix if it is absent.",
      "Advance to the child for the next character.",
      "The word's characters have been consumed.",
      "For insert mark the final node as a word; for search check word-end, and for prefix return true.",
      "↻ Follow or create the next character edge."
    ),
    1268: makeAlgorithmFlow(
      "Sort products lexicographically and start with an empty prefix.",
      "Are search-word characters left?",
      "Append the next character and find products beginning with the prefix.",
      "Keep the first three matching products in sorted order.",
      "All characters have been used or no products match.",
      "Return the suggestion list for each prefix.",
      "↻ Extend the prefix by one character."
    ),
    435: makeAlgorithmFlow(
      "Sort intervals by end time; set lastEnd before the first interval.",
      "Are intervals left to inspect?",
      "Keep the interval if its start is at least lastEnd; otherwise count it as removed.",
      "When kept, update lastEnd to this interval's end.",
      "Every interval has been considered.",
      "Return the number removed: total intervals minus kept intervals.",
      "↻ Choose the next interval with the earliest ending time."
    ),
    452: makeAlgorithmFlow(
      "Sort balloons by their end coordinate and set arrows = 0.",
      "Are balloons left outside the current arrow's coverage?",
      "Shoot an arrow at the current balloon's end coordinate.",
      "Skip every balloon whose start is at or before that coordinate; then find the next uncovered balloon.",
      "All balloons are covered.",
      "Return arrows.",
      "↻ Place the next arrow at the earliest uncovered balloon's end."
    ),
    739: makeAlgorithmFlow(
      "Create a stack of unresolved day indices and a zero-filled answer array.",
      "Are days left to process?",
      "While today's temperature is warmer than the stack top, pop that day and write the day difference.",
      "Push today's index after resolving any colder days.",
      "No warmer future day exists for the remaining stack entries.",
      "Return the answer array; unresolved days keep value zero.",
      "↻ Process the next day's temperature."
    ),
    901: makeAlgorithmFlow(
      "Create a decreasing stack of price/span pairs.",
      "Has a new price arrived?",
      "Pop and add spans for all prior prices less than or equal to today's price.",
      "Push today's price with its combined span.",
      "The next call is made with a future price.",
      "Return the combined span for this call.",
      "↻ Apply the rule to each next price."
    )
  });
  const algorithmPlanFor = (number, title, pattern, idea) => {
    const plan = specificAlgorithms[number];
    if (!plan) throw new Error(`Missing problem-specific algorithm flow for ${number} — ${title}.`);
    return {
      start: `Start with ${title} input.`,
      ...plan,
      repeat: plan.repeat || "↻ Continue with the updated state until the input or search is complete."
    };
  };
  card.innerHTML = `
    <div class="modal-head">
      <div><h2 id="v2Title"></h2><div class="modal-note" id="v2Meta"></div><span class="v3-start-here">Start with Beginner Guide</span></div>
      <div class="modal-actions">
        <button class="modal-full-view" type="button" aria-label="Open full view" aria-pressed="false" title="Open full view">⛶</button>
        <button class="modal-close" type="button" aria-label="Close">Close</button>
      </div>
    </div>
    <div class="v4-tabs" role="tablist" aria-label="Problem view">
      <button type="button" class="v4-tab active" role="tab" aria-selected="true" data-view="explanation">Explanation</button>
      <button type="button" class="v4-tab" role="tab" aria-selected="false" data-view="solution">Solution</button>
      <button type="button" class="v4-tab" role="tab" aria-selected="false" data-view="code">Code</button>
      <button type="button" class="v4-tab" role="tab" aria-selected="false" data-view="telugu">తెలుగు</button>
      <button type="button" class="v4-tab" role="tab" aria-selected="false" data-view="algorithm">Algorithm</button>
    </div>
    <section class="v4-panel" data-view-panel="explanation">
    <div class="dg-slot" id="dgExplanation" hidden></div>
    <div class="v2-memory"><strong>How to remember</strong><p id="v2Remember"></p><p id="v2Idea"></p></div>
    <article class="v5-concepts">
      <h3>Concepts &amp; data structures</h3>
      <p class="v5-concept-note" id="v5ConceptNote"></p>
      <p><strong>Concepts involved:</strong> <span id="v5Concepts"></span></p>
      <p><strong>Data structure:</strong> <span id="v5DataStructure"></span></p>
      <p><strong>What it is / why it helps:</strong> <span id="v5DataStructureWhy"></span></p>
      <p><strong>Algorithm idea:</strong> <span id="v5AlgorithmConcept"></span></p>
    </article>
    <details class="v2-accordion"><summary>Beginner Guide: Why this problem?</summary><div class="v2-guide"><p><strong>Why it matters:</strong> <span id="v3Why"></span></p><p><strong>Think of it like:</strong> <span id="v3Analogy"></span></p><p><strong>Core idea in plain English:</strong> <span id="v3PlainIdea"></span></p><p><strong>Memory trick:</strong> <span id="v3Memory"></span></p></div></details>
    <details class="v2-accordion"><summary>Examples &amp; Walkthrough</summary><div class="v2-guide"><h3>Problem example</h3><p><strong>Input:</strong> <code id="v3Input"></code></p><p><strong>Expected output:</strong> <code id="v3Output"></code></p><p id="v3Walkthrough"></p><div id="v3ExtraExample"></div></div></details>
    <details class="v2-accordion"><summary>Cheat Sheet</summary><div class="v2-guide"><p><strong>Recognize:</strong> <span id="v2Recognize"></span></p><p><strong>Rule:</strong> <span id="v2Rule"></span></p><p><strong>Complexity:</strong> <span id="v2Cost"></span></p></div></details>
    <details class="v2-accordion"><summary>Step-by-Step</summary><ol class="v2-steps" id="v2Steps"></ol></details>
    </section>
    <section class="v4-panel" data-view-panel="solution" hidden>
      <p class="v4-intro">Compare three ways to solve it. <strong>O(n)</strong> means the work grows roughly with the number of items; <strong>O(n²)</strong> means it can grow much faster.</p>
      <p class="v4-note" id="v4ApproachScope" hidden></p>
      <div id="v4Approaches"></div>
      <p class="v4-note" id="v4ComplexityNote"></p>
    </section>
    <section class="v4-panel" data-view-panel="code" hidden>
      <p class="v4-intro">Best-efficiency JavaScript and Java solutions are included for all 75 problems. The first 9 also include brute-force and medium examples. Each snippet starts with a short explanation comment.</p>
      <div class="v4-code-tabs" role="tablist" aria-label="Code approach">
        <button type="button" class="v4-code-tab active" aria-selected="true" data-approach="brute">Brute Force</button>
        <button type="button" class="v4-code-tab" aria-selected="false" data-approach="better">Better (Medium)</button>
        <button type="button" class="v4-code-tab" aria-selected="false" data-approach="best">Best</button>
      </div>
      <div class="v2-solution">
        <div class="v2-tabs" role="tablist" aria-label="Code language">
          <button type="button" class="v2-tab active" role="tab" aria-selected="true" data-tab="js">JavaScript</button>
          <button type="button" class="v2-tab" role="tab" aria-selected="false" data-tab="java">Java</button>
        </div>
        <section class="v2-code-panel" data-panel="js" role="tabpanel">
          <pre class="code-view"><code id="v2Js"></code></pre>
          <button type="button" class="v2-copy" data-copy="v2Js">Copy JavaScript</button>
        </section>
        <section class="v2-code-panel" data-panel="java" role="tabpanel" hidden>
          <pre class="code-view"><code id="v2Java"></code></pre>
          <button type="button" class="v2-copy" data-copy="v2Java">Copy Java</button>
        </section>
      </div>
      <p class="v4-note" id="v4CodeNote"></p>
    </section>
    <section class="v4-panel" data-view-panel="telugu" hidden>
      <div class="v4-telugu">
        <h3>సమస్య అర్థం — తెలుగులో</h3>
        <p id="v4Telugu"></p>
        <h3>ఉదాహరణ + దశలవారీ వివరణ</h3>
        <p><strong>ఇన్‌పుట్:</strong> <code id="v4TeluguInput"></code></p>
        <p><strong>ఫలితం:</strong> <code id="v4TeluguOutput"></code></p>
        <div class="dg-slot" id="dgTelugu" hidden></div>
        <p id="v4TeluguDryRun"></p>
        <div id="v4TeluguExtra"></div>
        <h3>Logic ఎలా ఆలోచించాలి?</h3>
        <p id="v4TeluguPattern"></p>
        <p id="v4TeluguLogic"></p>
        <h3>Time &amp; Space Complexity</h3>
        <p id="v4TeluguTime"></p>
        <p id="v4TeluguSpace"></p>
        <p id="v4TeluguScope" class="v4-note" hidden></p>
        <button type="button" class="v4-telugu-code">JavaScript + Java కోడ్ చూడండి</button>
        <h3>గుర్తుంచుకునే చిట్కా</h3>
        <p id="v4TeluguMemory"></p>
      </div>
    </section>
    <section class="v4-panel" data-view-panel="algorithm" hidden>
      <h3 class="v5-algorithm-title">Step-by-step algorithm</h3>
      <p class="v5-algorithm-note" id="v5AlgorithmNote"></p>
      <div class="v5-efficiency">
        <strong>Best solution efficiency</strong>
        <p><b>Time:</b> <span id="v5Time"></span></p>
        <p><b>Extra space:</b> <span id="v5Space"></span></p>
      </div>
      <div class="v7-subtabs" role="tablist" aria-label="Algorithm views">
        <button type="button" class="v7-subtab active" role="tab" aria-selected="true" data-sub="visual">▶ Visual steps</button>
        <button type="button" class="v7-subtab" role="tab" aria-selected="false" data-sub="steps">Detailed steps</button>
        <button type="button" class="v7-subtab" role="tab" aria-selected="false" data-sub="dry">Dry-run table</button>
        <button type="button" class="v7-subtab" role="tab" aria-selected="false" data-sub="flow">Flowchart</button>
      </div>
      <div data-sub-panel="visual">
        <p class="v5-algorithm-note" id="v7VisualNote"></p>
        <div id="v7Stepper" class="v7-stepper">
          <div class="v7-step-controls">
            <button type="button" id="v7StepFirst" title="First step">⏮</button>
            <button type="button" id="v7StepPrev">◀ Prev</button>
            <button type="button" id="v7StepPlay">▶ Play</button>
            <button type="button" id="v7StepNext">Next ▶</button>
            <input type="range" id="v7StepRange" min="0" max="0" value="0" aria-label="Step">
            <span id="v7StepCount" class="v7-step-count"></span>
          </div>
          <div class="v7-step-head"><span class="v7-badge" id="v7StepBadge"></span><strong id="v7StepTitle"></strong></div>
          <p class="v7-step-text" id="v7StepText"></p>
          <div class="v7-stage dg-row" id="v7StepStage"></div>
          <div class="v7-lists" id="v7StepLists"></div>
          <div class="v7-vars" id="v7StepVars"></div>
          <p class="v7-legend"><span class="v7-key hi"></span> pointer / visited <span class="v7-key good"></span> current <span class="v7-key med"></span> changed in this step <span class="v7-key win"></span> window</p>
        </div>
        <p class="v5-algorithm-note" id="v7StepEmpty" hidden>A visual trace is not available for this example.</p>
      </div>
      <div data-sub-panel="flow" hidden>
      <p class="v5-algorithm-note">Flowchart of the best solution. <span class="v7-key fcs"></span> start / return <span class="v7-key fca"></span> action <span class="v7-key fcd"></span> decision <span class="v7-key fcl"></span> loop (follow "repeat" back up)</p>
      <div class="v7-flow" id="v7Flow"></div>
      <details class="v7-flow-summary"><summary>Quick summary</summary>
      <div class="v5-flowchart" role="group" aria-label="Algorithm flowchart">
        <div class="v5-flow-node start" role="group"><strong>START</strong><span id="v5Start"></span></div>
        <div class="v5-arrow" aria-hidden="true">↓</div>
        <div class="v5-flow-node setup" role="group"><strong>1. Set up</strong><span id="v5Setup"></span></div>
        <div class="v5-arrow" aria-hidden="true">↓</div>
        <div class="v5-flow-node decision" role="group"><strong>2. Check</strong><span id="v5Question"></span></div>
        <div class="v5-branches" role="group" aria-label="Decision paths">
          <div class="v5-branch yes" role="group"><strong id="v5YesLabel">YES · CONTINUE</strong><span id="v5Yes"></span><span id="v5Update"></span><small id="v5Repeat">↻ Repeat the check</small></div>
          <div class="v5-branch no" role="group"><strong id="v5NoLabel">NO · FINISH</strong><span id="v5No"></span><span id="v5Result"></span></div>
        </div>
      </div>
      </details>
      </div>
      <div data-sub-panel="steps" hidden>
        <p class="v5-algorithm-note">Every step of the best solution, in order, with the reason behind it.</p>
        <ol class="v7-steps" id="v7Steps"></ol>
      </div>
      <div data-sub-panel="dry" hidden>
        <p class="v5-algorithm-note" id="v7DryNote"></p>
        <div id="v7Dry"></div>
      </div>
    </section>
    `;

  const style = document.createElement("style");
  style.textContent = `
    #solutionModal{justify-content:flex-end;padding:0}
    #solutionModal .modal-card{height:100vh;max-height:100vh;width:min(1040px,88vw);border-radius:12px 0 0 12px;padding:20px;animation:v2-slide-in .18s ease-out}
    #solutionModal.full-view .modal-card{width:100vw;max-width:none;border-radius:0}
    .modal-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}
    .modal-full-view{font-size:20px;line-height:1;padding:8px 10px}
    @keyframes v2-slide-in{from{transform:translateX(24px);opacity:.7}to{transform:translateX(0);opacity:1}}
    #solutionModal .modal-card{overflow-x:hidden}
    .v2-memory,.v2-accordion,.v2-solution{margin:14px 0;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:var(--paper)}
    .v2-memory{padding:14px 16px}
    .v2-memory p{margin:8px 0 0;line-height:1.55}
    .v5-concepts{margin:14px 0;padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:9px;background:var(--paper);line-height:1.55}
    .v5-concepts h3{margin:0 0 10px;font-size:16px}
    .v5-concepts p{margin:8px 0}
    .v5-concept-note{color:var(--muted);font-size:12px}
    .v2-accordion summary{padding:12px 15px;background:var(--accentbg);color:var(--ink);font-weight:700;cursor:pointer}
    .v2-guide{padding:4px 15px 10px;line-height:1.55}
    .v2-guide p{margin:10px 0}
    .v2-guide h3{margin:12px 0 6px;font-size:14px}
    .v2-guide code{display:inline-block;padding:3px 6px;background:var(--bg);color:var(--ink);border-radius:5px;overflow-wrap:anywhere}
    #v3ExtraExample{margin-top:14px;padding-top:10px;border-top:1px solid var(--line)}
    .v3-start-here{display:inline-block;margin:8px 0;padding:5px 9px;border-radius:20px;background:var(--accentbg);color:var(--accent);font-weight:700}
    .v4-tabs{display:flex;gap:8px;margin:12px 0;border-bottom:1px solid var(--line)}
    .v4-tab{border:0;border-bottom:3px solid transparent;border-radius:7px 7px 0 0;background:transparent;color:var(--muted);font-weight:800;padding:11px 16px}
    .v4-tab.active{border-bottom-color:var(--accent);background:var(--accentbg);color:var(--accent)}
    .v4-panel[hidden]{display:none}
    .v4-intro{padding:10px 12px;border-radius:8px;background:var(--accentbg);line-height:1.55}
    .v4-note{padding:10px 12px;border-left:3px solid var(--med);background:var(--medbg);border-radius:4px;line-height:1.55}
    .v4-approach{margin:12px 0;padding:14px;border:1px solid var(--line);border-radius:9px;background:var(--paper)}
    .v4-approach h3{margin:0 0 8px;font-size:15px}
    .v4-approach p{margin:7px 0;line-height:1.55}
    .v4-complexity{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
    .v4-complexity div{padding:8px;background:var(--bg);border-radius:6px}
    .v4-complexity strong{display:block;color:var(--muted);font-size:11px;text-transform:uppercase}
    .v4-code-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}
    .v4-code-tab{font-weight:700}
    .v4-code-tab.active{background:var(--accent);color:#fff;border-color:var(--accent)}
    .v4-telugu{padding:16px;border:1px solid var(--line);border-radius:9px;line-height:1.8}
    .v4-telugu h3{margin:4px 0 6px;font-size:16px;color:var(--accent)}
    .v4-telugu p{margin:4px 0 18px;font-size:15px}
    .v4-telugu h4{margin:14px 0 5px}
    .v4-telugu code{display:inline-block;background:var(--bg);color:var(--ink);padding:3px 6px;border-radius:5px;overflow-wrap:anywhere}
    #v4TeluguDryRun,#v4TeluguLogic{white-space:pre-line}
    .dg-slot{margin:0 0 14px;padding:12px 14px;border:1px solid var(--line);border-radius:9px;background:var(--paper)}
    .dg-slot h3{margin:0 0 8px;font-size:15px;color:var(--accent)}
    .dg-row{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start;overflow-x:auto}
    .dg-figure{margin:0;display:flex;flex-direction:column;gap:4px}
    .dg-figure figcaption{font-size:12px;font-weight:700;color:var(--muted)}
    .dg-svg{max-width:100%;height:auto;overflow:visible}
    .dg-caption{margin:8px 0 0;font-size:13px;color:var(--ink)}
    .dg-text{fill:var(--ink);font:600 13px system-ui,Segoe UI,Arial,sans-serif}
    .dg-small{font-size:11px;font-weight:600}
    .dg-index{fill:var(--muted);font-size:10px;font-weight:500}
    .dg-head{fill:var(--accent);font-weight:700}
    .dg-node{fill:var(--paper);stroke:var(--ink);stroke-width:1.5}
    .dg-cell{fill:var(--paper);stroke:var(--line);stroke-width:1.5}
    .dg-hi{fill:var(--accentbg);stroke:var(--accent)}
    .dg-good{fill:var(--easybg);stroke:var(--easy)}
    .dg-med{fill:var(--medbg);stroke:var(--med)}
    .dg-bad{fill:#fde2e2;stroke:#c0392b}
    .dg-wall{fill:var(--muted);stroke:var(--line)}
    .dg-edge{stroke:var(--muted);stroke-width:1.6}
    .dg-edge-bad{stroke:#d64541;stroke-width:2.2}
    .dg-dashed{stroke-dasharray:4 3}
    .dg-arrowhead{fill:var(--muted)}
    .dg-arrowhead-bad{fill:#d64541}
    .dg-window{fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4}
    .dg-water{fill:#6fb3ff;opacity:.35}
    .dg-bar{fill:var(--muted);opacity:.55}
    .dg-bar-hi{fill:var(--accent)}
    .dg-shot{stroke:#d64541;stroke-width:2;stroke-dasharray:5 3}
    .dg-rotten,.dg-fresh,.dg-empty{fill:var(--paper);stroke:var(--line)}
    .dg-orange-fresh{fill:#f39c12}
    .dg-orange-rotten{fill:#7a5c2e}
    .dg-tile0{fill:#8fb8f0}.dg-tile1{fill:#9be0b8}.dg-tile2{fill:#ffd08a}
    .dg-tile-border{stroke:var(--ink);stroke-width:2}
    .dg-tile-frame{fill:none;stroke:var(--ink);stroke-width:2}
    .v4-telugu .dg-slot h3{margin-top:0}
    .v4-telugu-extra{padding-top:10px;border-top:1px solid var(--line);margin-top:12px}
    .v5-algorithm-title{margin:8px 0;font-size:18px}
    .v5-algorithm-note{color:var(--muted);line-height:1.55}
    .v5-efficiency{padding:12px 14px;margin:12px 0;border:1px solid var(--line);border-radius:9px;background:var(--accentbg);line-height:1.5}
    .v5-efficiency p{margin:5px 0}
    .v7-subtabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 12px;padding:4px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
    .v7-subtab{border:0;background:transparent;padding:7px 14px;border-radius:7px;font-weight:700;color:var(--muted);cursor:pointer}
    .v7-subtab.active{background:var(--paper);color:var(--accent);box-shadow:0 1px 3px rgba(0,0,0,.12)}
    .v7-stepper{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--paper);margin-bottom:18px}
    .v7-step-controls{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
    .v7-step-controls button{padding:6px 11px;border:1px solid var(--line);border-radius:7px;background:var(--paper);color:var(--ink);font-weight:700;cursor:pointer}
    .v7-step-controls button:disabled{opacity:.4;cursor:default}
    .v7-step-controls #v7StepPlay{background:var(--accent);color:var(--paper);border-color:var(--accent)}
    .v7-step-controls input[type=range]{flex:1;min-width:120px;width:auto;padding:0}
    .v7-step-count{font-weight:700;color:var(--muted);white-space:nowrap}
    .v7-step-head{display:flex;gap:8px;align-items:center}
    .v7-step-head strong{font-size:15px}
    .v7-step-text{margin:6px 0 10px;font-size:14px}
    .v7-stage{min-height:60px;padding:8px 0}
    .v7-lists{display:flex;flex-direction:column;gap:6px;margin:6px 0}
    .v7-list{display:flex;flex-wrap:wrap;align-items:center;gap:3px;padding:4px 6px;border-radius:7px}
    .v7-list-name{font:700 12px ui-monospace,Consolas,monospace;color:var(--accent);min-width:110px}
    .v7-list-cell{min-width:28px;padding:4px 7px;text-align:center;border:1px solid var(--ink);border-radius:4px;font:600 12px ui-monospace,Consolas,monospace;background:var(--paper)}
    .v7-list-empty{color:var(--muted);font-style:italic;font-size:12px}
    .v7-vars{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
    .v7-chip{padding:4px 9px;border:1px solid var(--line);border-radius:14px;font:12px ui-monospace,Consolas,monospace;background:var(--bg)}
    .v7-chip b{color:var(--accent)}
    .v7-changed{background:var(--medbg)!important;border-color:var(--med)!important}
    .v7-legend{margin:10px 0 0;font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .v7-key{display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid var(--line);margin-left:6px}
    .v7-key.hi{background:var(--accentbg);border-color:var(--accent)}.v7-key.good{background:var(--easybg);border-color:var(--easy)}.v7-key.med{background:var(--medbg);border-color:var(--med)}.v7-key.win{border:2px dashed var(--accent)}
    .v7-flow{overflow-x:auto;padding:10px 0 16px;border:1px solid var(--line);border-radius:10px;background:var(--paper);margin-bottom:14px;text-align:center}
    .v7-flow .dg-svg{max-width:none}
    .v7-flow-summary{margin-bottom:18px}
    .v7-flow-summary summary{cursor:pointer;font-weight:700;color:var(--muted);padding:6px 0}
    .fc-action{fill:var(--paper);stroke:var(--ink);stroke-width:1.4}
    .fc-start,.fc-end{fill:var(--easybg);stroke:var(--easy);stroke-width:1.6}
    .fc-decision{fill:var(--medbg);stroke:var(--med);stroke-width:1.6}
    .fc-loop{fill:var(--accentbg);stroke:var(--accent);stroke-width:1.6}
    .fc-line{stroke:var(--muted);stroke-width:1.6}
    .fc-text{font-size:12px;font-weight:600}
    .fc-label{fill:var(--muted);font-size:11px;font-weight:800}
    .v7-key.fcs{background:var(--easybg);border-color:var(--easy);border-radius:7px}.v7-key.fca{background:var(--paper);border-color:var(--ink)}.v7-key.fcd{background:var(--medbg);border-color:var(--med);transform:rotate(45deg) scale(.8)}.v7-key.fcl{background:var(--accentbg);border-color:var(--accent);transform:rotate(45deg) scale(.8)}
    .dg-done{fill:var(--bg);stroke:var(--muted);stroke-dasharray:3 2}
    .dg-pointer{fill:var(--accent);font-size:11px;font-weight:800}
    .v7-steps{margin:6px 0 22px;padding:0;list-style:none;counter-reset:v7}
    .v7-steps li{counter-increment:v7;position:relative;padding:9px 12px 9px 46px;margin:0 0 7px;border:1px solid var(--line);border-radius:9px;background:var(--paper);line-height:1.5}
    .v7-steps li::before{content:counter(v7);position:absolute;left:11px;top:8px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--paper);font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
    .v7-steps li strong{display:block;color:var(--ink);margin-bottom:2px}
    .v7-steps li span{color:var(--ink)}
    .v7-dry-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:9px;margin-bottom:20px}
    .v7-dry-table{width:100%;border-collapse:collapse;table-layout:auto;font-size:12.5px}
    .v7-dry-table th{position:static;background:var(--bg);text-align:left;padding:7px 9px;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
    .v7-dry-table td{padding:7px 9px;border-top:1px solid var(--line);vertical-align:top}
    .v7-dry-table td:first-child{color:var(--muted);font-weight:700;width:28px}
    .v7-dry-table td strong{display:block}
    .v7-badge{display:inline-block;padding:2px 7px;border-radius:12px;background:var(--accentbg);color:var(--accent);font-size:10.5px;font-weight:800;white-space:nowrap}
    .v7-state{font-family:ui-monospace,Consolas,monospace;font-size:11.5px;overflow-wrap:anywhere}
    .v7-state b{color:var(--accent);font-weight:700}
    .v5-flowchart{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 0 24px}
    .v5-flow-node,.v5-branch{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:min(100%,520px);min-height:64px;padding:12px 16px;text-align:center;border:1px solid var(--line);border-radius:14px;background:var(--paper);line-height:1.5}
    .v5-flow-node strong,.v5-branch strong{font-size:12px;letter-spacing:.04em}
    .v5-flow-node span,.v5-branch span{max-width:66ch}
    .v5-flow-node.start{background:#e5efff;border-color:#9bbcff;color:#1f4e9b}
    .v5-flow-node.setup{background:#fff5d8;border-color:#f1d98c}
    .v5-flow-node.decision{width:min(100%,440px);background:#fff0e8;border:1px dashed #e89a70}
    .v5-arrow{height:20px;color:var(--muted);font-size:20px;line-height:20px}
    .v5-branches{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;width:min(100%,620px);padding-top:18px}
    .v5-branches:before{content:"";position:absolute;top:0;left:50%;height:9px;border-left:1px solid var(--line)}
    .v5-branches:after{content:"";position:absolute;top:9px;left:25%;right:25%;border-top:1px solid var(--line)}
    .v5-branch{position:relative}
    .v5-branch:before{content:"";position:absolute;top:-10px;left:50%;height:10px;border-left:1px solid var(--line)}
    .v5-branch.yes{background:#e4f6e8;border-color:#9bd3a5}
    .v5-branch.no{background:#f2f5f9;border-color:#cbd5e1}
    .v5-branch small{margin-top:4px;color:var(--muted);font-weight:700}
    .v2-steps{padding:4px 20px 10px 40px;line-height:1.65}
    .v2-steps li{padding-left:4px;margin:5px 0}
    .v2-tabs{display:flex;gap:6px;padding:10px 12px 0;border-bottom:1px solid var(--line)}
    .v2-tab{border:0;border-radius:7px 7px 0 0;background:transparent;color:var(--muted);font-weight:700;padding:10px 14px}
    .v2-tab.active{background:var(--accent);color:#fff}
    .v2-code-panel{padding:12px}
    .v2-code-panel[hidden]{display:none}
    #solutionModal pre.code-view{margin:0;min-height:0;max-height:55vh;overflow:auto;background:#111827;color:#f3f4f6;padding:16px;border:1px solid #293548;border-radius:9px;white-space:pre}
    #solutionModal pre.code-view code{display:block;max-width:none;padding:0;background:transparent;color:inherit;border-radius:0;font:13px/1.65 Consolas,"Courier New",monospace;white-space:pre;word-break:normal;overflow-wrap:normal}
    .v2-copy{margin-top:10px}
    @media(max-width:600px){#solutionModal .modal-card{width:100vw;border-radius:0}.v5-branches{grid-template-columns:1fr;gap:10px;padding-top:0}.v5-branches:before,.v5-branches:after,.v5-branch:before{display:none}.v5-flow-node,.v5-branch{width:100%}}
  `;
  document.head.appendChild(style);

  const labStyle = document.createElement("style");
  labStyle.textContent = `
    .view-col{width:118px;min-width:118px}
    .row-actions{display:flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}
    .row-actions .view-btn,.row-actions .lab-btn{padding:5px 7px;font-size:12px}
    .lab-btn{border:1px solid #6d28d9;border-radius:6px;background:#fff;color:#5b21b6;font-weight:800;cursor:pointer}
    .lab-btn:hover{background:#f3e8ff}
    #labPanel{position:fixed;inset:0;z-index:1000;display:none;justify-content:flex-end;background:rgba(9,18,35,.58);font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;color:#172033}
    #labPanel.open{display:flex}
    #labPanel *{box-sizing:border-box}
    .lab-drawer{width:100vw;max-width:none;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:#f6f8fc;box-shadow:-14px 0 42px rgba(0,0,0,.24)}
    .lab-topbar{min-height:58px;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 16px;background:#111b2e;color:#f8fafc}
    .lab-brand,.lab-top-controls,.lab-speed{display:flex;align-items:center;gap:10px}
    .lab-brand{font-size:17px;font-weight:850}
    .lab-brand em{color:#c084fc;font-style:normal}
    .lab-brand-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:#6d28d9;color:white;font-weight:900}
    .lab-category{margin-left:8px;padding:6px 12px;border-radius:18px;background:#263f59;font-size:13px}
    .lab-speed{font-size:12px;color:#dbe4f3;white-space:nowrap}
    .lab-speed input{width:90px;accent-color:#a78bfa}
    .lab-close{width:36px;height:36px;border:1px solid #526078;border-radius:9px;background:#202d43;color:white;font-size:22px;cursor:pointer}
    .lab-layout{display:grid;grid-template-columns:280px minmax(0,1fr);flex:1;min-height:0}
    .lab-sidebar{display:flex;min-height:0;flex-direction:column;padding:16px 14px;background:#132037;color:#e8eef8;overflow:hidden}
    .lab-sidebar h3{flex:0 0 auto;margin:0 0 12px;font-size:18px}
    .lab-sidebar-label{flex:0 0 auto;padding:10px;border-radius:8px;background:#24344f;font-size:13px;font-weight:800}
    .lab-search-label{display:block;flex:0 0 auto;margin:12px 1px 5px;color:#cbd5e1;font-size:11px;font-weight:800}
    #labProblemSearch{width:100%;flex:0 0 auto;padding:9px 10px;border:1px solid #40516d;border-radius:7px;background:#0f1a2c;color:#f8fafc;font-size:12px}
    .lab-problem-list{display:grid;flex:1 1 auto;min-height:0;gap:4px;margin-top:10px;padding:0 5px 0 0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;scrollbar-color:#64748b #18263b;scrollbar-width:thin}
    .lab-problem-list::-webkit-scrollbar{width:7px}
    .lab-problem-list::-webkit-scrollbar-track{border-radius:8px;background:#18263b}
    .lab-problem-list::-webkit-scrollbar-thumb{border:1px solid #18263b;border-radius:8px;background:#64748b}
    .lab-side-problem{width:100%;padding:10px 9px;border:1px solid transparent;border-radius:8px;background:transparent;color:#e3eaf5;text-align:left;font-size:12px;font-weight:700;line-height:1.4;cursor:pointer}
    .lab-side-problem[hidden]{display:none}
    .lab-side-problem small{display:block;margin-top:3px;color:#aebbd0;font-size:11px}
    .lab-side-problem:hover{background:#24344f}
    .lab-side-problem.active{border-color:#8951ee;background:#6827e8;color:#fff}
    .lab-side-problem.active small{color:#ede9fe}
    .lab-sidebar-note{flex:0 0 auto;margin:10px 4px 0;padding-top:9px;border-top:1px solid #2d3d58;color:#aab8cf;font-size:11px;line-height:1.45}
    .lab-main{min-width:0;padding:14px 16px 18px;overflow:auto}
    .lab-title-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .lab-title-row h2{margin:5px 0;font-size:21px;line-height:1.2}
    .lab-title-row h2 small{font-size:14px;font-weight:600;color:#526078}
    .lab-problem-count,.lab-difficulty{display:inline-flex;align-items:center;padding:5px 10px;border-radius:16px;background:#ede9fe;color:#4c1d95;font-size:12px;font-weight:800}
    .lab-difficulty{background:#dcfce7;color:#166534}
    .lab-intro{margin:5px 0 12px;color:#344256;font-size:14px}
    .lab-overview{position:relative;display:grid;grid-template-columns:1fr 1.25fr .9fr;gap:10px;padding-top:30px}
    .lab-overview-toggle{position:absolute;top:0;right:0;display:grid;place-items:center;width:30px;height:26px;padding:0;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#334155;font-size:18px;line-height:1;cursor:pointer}
    .lab-overview-toggle:hover{border-color:#6d28d9;background:#f5f3ff;color:#5b21b6}
    .lab-overview-toggle:focus-visible{outline:2px solid #6d28d9;outline-offset:2px}
    .lab-card{min-width:0;padding:11px 13px;border:1px solid #d8e1f0;border-radius:10px;background:#fff;box-shadow:0 2px 6px rgba(35,63,103,.04)}
    .lab-card summary{display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;list-style:none;font-size:14px;font-weight:800;color:#172554}
    .lab-card summary::-webkit-details-marker{display:none}
    .lab-card[open] summary{margin-bottom:8px}
    .lab-card summary:focus-visible{outline:2px solid #6d28d9;outline-offset:3px;border-radius:3px}
    .lab-card p,.lab-card li{margin:5px 0;font-size:12px;line-height:1.5}
    .lab-example-picker{display:flex;gap:6px;margin:0 0 8px}
    .lab-example-picker[hidden]{display:none}
    .lab-example-picker button{padding:5px 9px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#334155;font-size:11px;font-weight:800;cursor:pointer}
    .lab-example-picker button[aria-pressed="true"]{border-color:#6d28d9;background:#ede9fe;color:#5b21b6}
    .lab-example-inputs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .lab-example-inputs[hidden],.lab-sample-input[hidden],.lab-board[hidden],.lab-result[hidden],.lab-generic-board[hidden]{display:none}
    .lab-sample-input{margin:5px 0;font-size:12px;line-height:1.5;overflow-wrap:anywhere}
    .lab-sample-input code{color:#172033;font-family:Consolas,monospace;white-space:pre-wrap}
    .lab-example-inputs label{display:block;color:#4b5563;font-size:11px;font-weight:750}
    .lab-example-inputs input{width:100%;margin-top:3px;padding:6px 7px;border:1px solid #cbd5e1;border-radius:6px;color:#111827;font:13px Consolas,monospace}
    .lab-expected{margin-top:7px!important;font-weight:750}
    .lab-expected output{color:#b91c1c;font:700 13px Consolas,monospace;overflow-wrap:anywhere}
    .lab-approach-list{padding-left:17px}
    .lab-tags{display:flex;flex-wrap:wrap;gap:5px}
    .lab-tags span{padding:4px 8px;border-radius:12px;background:#ede9fe;color:#4c1d95;font-size:11px;font-weight:750}
    .lab-tabs{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr 1fr;gap:5px;margin:12px 0 10px}
    .lab-tabs button{min-width:0;padding:9px 6px;border:1px solid #dce3ee;border-radius:8px;background:#fff;color:#243247;font-size:12px;font-weight:800;cursor:pointer}
    .lab-tabs button[aria-selected="true"]{border-color:#6d28d9;background:#6d28d9;color:#fff}
    .lab-tab-panel[hidden]{display:none}
    .lab-workspace{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(235px,.85fr);gap:10px;min-height:325px}
    .lab-canvas,.lab-step-log,.lab-content-card{min-width:0;padding:12px;border:1px solid #d9e2f0;border-radius:10px;background:#fff}
    .lab-canvas h3,.lab-step-log h3,.lab-content-card h3{margin:0 0 10px;font-size:15px;color:#172554}
    .lab-board{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(190px,.9fr);gap:10px;align-items:center}
    .lab-input-row{display:grid;grid-template-columns:58px 1fr;align-items:center;gap:6px;margin:10px 0}
    .lab-row-label{padding:8px 5px;border-radius:7px;background:#e0f2fe;color:#0c4a6e;text-align:center;font-size:12px;font-weight:850}
    .lab-input-row.word2 .lab-row-label{background:#fef3c7;color:#713f12}
    .lab-cells{display:flex;flex-wrap:wrap;gap:5px}
    .lab-char{display:flex;min-width:43px;flex-direction:column;align-items:center;gap:3px}
    .lab-char small{min-height:15px;color:#475569;font-size:10px;font-weight:700}
    .lab-char span{display:grid;place-items:center;width:43px;height:38px;border:1px solid #b9d1ec;border-radius:7px;background:#e8f4ff;color:#14243a;font:800 16px Consolas,monospace}
    .lab-input-row.word2 .lab-char span{border-color:#f5dc8e;background:#fff7d6}
    .lab-char.current span{border:2px solid #7c3aed;background:#f1eaff;box-shadow:0 0 0 2px rgba(124,58,237,.1)}
    .lab-current{padding:10px;border:1px solid #ddd6fe;border-radius:9px;background:#fbfaff}
    .lab-current h4{margin:0 0 8px;color:#5b21b6;font-size:14px}
    .lab-step-index{display:inline-block;margin-bottom:7px;padding:4px 9px;border-radius:12px;background:#ede9fe;color:#4c1d95;font-weight:850}
    .lab-current-line{margin:5px 0;color:#334155;font-size:12px}
    .lab-current-result{margin-top:8px;padding:8px;border-radius:7px;background:#dcfce7;color:#166534;font-size:12px;font-weight:800;overflow-wrap:anywhere}
    .lab-result{margin-top:10px;padding:9px 10px;border:1px solid #a7efc1;border-radius:8px;background:#e7fced}
    .lab-result strong{display:block;margin-bottom:6px;color:#166534;font-size:12px}
    .lab-result-cells{display:flex;flex-wrap:wrap;gap:5px}
    .lab-result-cells span{display:grid;place-items:center;width:35px;height:33px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#172033;font:750 15px Consolas,monospace}
    .lab-result-cells span.filled{border-color:#8b5cf6;background:#f1eaff}
    .lab-result-cells span.just-added{box-shadow:0 0 0 2px #8b5cf6}
    .lab-controls{display:flex;align-items:center;gap:7px;margin-top:10px}
    .lab-controls button{padding:7px 10px;border:0;border-radius:7px;background:#e2e8f0;color:#243247;font-weight:800;cursor:pointer}
    .lab-controls button.primary{background:#6d28d9;color:#fff}
    .lab-controls button.play{background:#16a34a;color:#fff}
    .lab-controls button:disabled{opacity:.45;cursor:not-allowed}
    .lab-step-count{margin-left:auto;padding:6px 9px;border-radius:14px;background:#eef2f7;font-size:12px;font-weight:800}
    .lab-step-log ol{display:grid;gap:5px;margin:0;padding:0;list-style:none}
    .lab-log-step{width:100%;padding:8px;border:1px solid transparent;border-radius:7px;background:transparent;color:#26344a;text-align:left;font-size:12px;line-height:1.4;cursor:pointer}
    .lab-log-step.active{border-color:#d8b4fe;background:#f3e8ff;color:#4c1d95;font-weight:800}
    .lab-final-output{margin-top:9px;padding:9px;border-radius:7px;background:#dcfce7;color:#166534;font-size:13px;font-weight:850;overflow-wrap:anywhere}
    .lab-generic-board{display:grid;grid-template-columns:1fr 1fr;gap:10px;min-height:180px}
    .lab-generic-data{padding:11px;border:1px solid #dbe3ef;border-radius:9px;background:#f8fafc}
    .lab-generic-data h4{margin:0 0 7px;color:#334155;font-size:12px}
    .lab-generic-data pre{max-height:150px;margin:0;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.5 Consolas,monospace}
    .lab-data-vars{display:grid;gap:7px;margin-top:8px}
    .lab-data-var{min-width:0;padding:7px;border:1px solid #dce5f1;border-radius:8px;background:#fff}
    .lab-data-name{margin-bottom:5px;color:#475569;font-size:10px;font-weight:850}
    .lab-data-cells{display:flex;flex-wrap:wrap;gap:4px}
    .lab-data-cell{display:flex;min-width:31px;flex-direction:column;align-items:center;gap:2px;padding:3px 4px;border:1px solid #d9e3f0;border-radius:5px;background:#f8fafc}
    .lab-data-cell small{color:#64748b;font-size:9px}
    .lab-data-cell span{max-width:170px;color:#1e293b;font:11px/1.35 Consolas,monospace;overflow-wrap:anywhere}
    .lab-state-card{grid-column:1/-1}
    .lab-trace-state{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:7px}
    .lab-state-value{min-width:0;padding:8px;border:1px solid #dbe3ef;border-radius:7px;background:#fff}
    .lab-state-value strong{display:block;margin-bottom:4px;color:#5b21b6;font-size:10px;text-transform:uppercase}
    .lab-state-value code{display:block;white-space:pre-wrap;overflow-wrap:anywhere;color:#1e293b;font:11px/1.45 Consolas,monospace}
    .lab-progress{height:5px;margin-top:8px;overflow:hidden;border-radius:8px;background:#e2e8f0}
    .lab-progress-fill{height:100%;width:0;border-radius:inherit;background:#7c3aed;transition:width .18s ease}
    .lab-generic-current{grid-column:1/-1}
    .lab-generic-current p{margin:7px 0;line-height:1.6}
    .lab-code-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .lab-code-block{min-width:0;overflow:auto;padding:12px;border-radius:9px;background:#111827;color:#f3f4f6}
    .lab-code-block h3{color:#ddd6fe}
    .lab-code-block pre{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.55 Consolas,monospace}
    .lab-flow-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px}
    .lab-flow-step{padding:12px 9px;border:1px solid #cbd5e1;border-radius:9px;background:#fff;text-align:center;font-size:12px;font-weight:700}
    .lab-flow-step strong{display:block;margin-bottom:6px;color:#5b21b6}
    .lab-stat-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .lab-stat{padding:14px;border:1px solid #ddd6fe;border-radius:9px;background:#faf8ff}
    .lab-stat strong{display:block;margin-bottom:5px;color:#5b21b6}
    .lab-content-card ul{line-height:1.8}
    @media(max-width:900px){.lab-layout{grid-template-columns:220px minmax(0,1fr)}.lab-sidebar{padding:12px 10px}.lab-overview{grid-template-columns:1fr 1fr}.lab-overview .lab-card:last-child{grid-column:1/-1}.lab-workspace{grid-template-columns:1fr}.lab-step-log{max-height:210px;overflow:auto}.lab-board{grid-template-columns:1fr 1fr}}
    @media(max-width:620px){.lab-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(150px,30vh) minmax(0,1fr)}.lab-sidebar{display:flex;padding:8px;border-bottom:1px solid #2d3d58}.lab-sidebar h3,.lab-sidebar-label,.lab-sidebar-note{display:none}#labProblemSearch{margin-top:0}.lab-search-label{margin:0 1px 4px}.lab-problem-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:6px;padding:0 4px 0 0}.lab-side-problem{padding:7px 6px;font-size:10px;line-height:1.3}.lab-side-problem small{font-size:9px}.lab-main{padding:10px}.lab-topbar{align-items:flex-start}.lab-brand{font-size:14px}.lab-category{display:none}.lab-speed input{width:55px}.lab-overview{grid-template-columns:1fr}.lab-overview .lab-card:last-child{grid-column:auto}.lab-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.lab-tabs button:first-child{grid-column:1/-1}.lab-board{grid-template-columns:1fr}.lab-code-grid{grid-template-columns:1fr}.lab-flow-steps{grid-template-columns:1fr}.lab-title-row h2{font-size:17px}}
  `;
  document.head.appendChild(labStyle);

  const labPanel = document.createElement("div");
  labPanel.id = "labPanel";
  labPanel.setAttribute("aria-hidden", "true");
  labPanel.innerHTML = `
    <div class="lab-drawer" role="dialog" aria-modal="true" aria-labelledby="labHeading">
      <header class="lab-topbar">
        <div class="lab-brand"><span class="lab-brand-icon">&lt;/&gt;</span><span>LeetCode 75 <em>Visual DSA Lab</em></span><span class="lab-category">Arrays &amp; Strings</span></div>
        <div class="lab-top-controls"><label class="lab-speed" for="labSpeed">Step Speed <input id="labSpeed" type="range" min="0.5" max="2" step="0.25" value="1"></label><span id="labSpeedValue">1×</span><button class="lab-close" type="button" aria-label="Close visualizer">×</button></div>
      </header>
      <div class="lab-layout">
        <aside class="lab-sidebar">
          <h3>🎯 LeetCode 75</h3>
          <div class="lab-sidebar-label">All Problem Visualizers</div>
          <label class="lab-search-label" for="labProblemSearch">Find by title or number</label>
          <input id="labProblemSearch" type="search" placeholder="Search problems">
          <div id="labProblemList" class="lab-problem-list"></div>
          <p class="lab-sidebar-note">Choose a problem to explore its sample, algorithm, code, and complexity.</p>
        </aside>
        <main class="lab-main">
          <div class="lab-title-row">
            <div><span id="labProblemCount" class="lab-problem-count">Problem 1 of 75</span><h2 id="labHeading">Merge Strings Alternately <small>(LC 1768)</small></h2></div>
            <span id="labDifficulty" class="lab-difficulty">✓ Easy</span>
          </div>
          <p id="labIntro" class="lab-intro">రెండు strings‌ను index వారీగా చూస్తాం. ప్రతి indexలో word1 అక్షరం, తర్వాత word2 అక్షరం ఫలితంలో చేర్చుతాం.</p>
          <div class="lab-overview">
            <button type="button" id="labOverviewToggle" class="lab-overview-toggle" aria-label="Expand all overview sections" aria-controls="labExampleDetails labApproachDetails labConceptsDetails" aria-expanded="false" title="Expand all overview sections">⌄</button>
            <details id="labExampleDetails" class="lab-card">
              <summary>📋 Example</summary>
              <div id="labExamplePicker" class="lab-example-picker" role="group" aria-label="Sample examples" hidden></div>
              <div id="labInterleaveInputs" class="lab-example-inputs">
                <label for="labWord1">word1<input id="labWord1" type="text" value="abc" autocomplete="off"></label>
                <label for="labWord2">word2<input id="labWord2" type="text" value="pqr" autocomplete="off"></label>
              </div>
              <p id="labSampleInput" class="lab-sample-input" hidden><strong>Input:</strong> <code id="labExampleInput"></code></p>
              <p class="lab-expected">Expected output: <output id="labExpected">apbqcr</output></p>
            </details>
            <details id="labApproachDetails" class="lab-card">
              <summary>💡 Approach</summary>
              <ul id="labApproachList" class="lab-approach-list"><li>Use index i to traverse both strings.</li><li>Add word1[i], then word2[i], when each exists.</li><li>If one word ends first, continue adding the other word.</li></ul>
            </details>
            <details id="labConceptsDetails" class="lab-card">
              <summary>🎯 Key Concepts</summary>
              <div id="labConceptTags" class="lab-tags"><span>String</span><span>Loop</span><span>Index</span><span>Two Pointers</span></div>
            </details>
          </div>
          <nav class="lab-tabs" role="tablist" aria-label="Lab learning views">
            <button type="button" role="tab" aria-selected="true" data-lab-tab="visualizer">▶ Visualizer (Step-by-Step)</button>
            <button type="button" role="tab" aria-selected="false" data-lab-tab="code">&lt;/&gt; Code (JS + Java)</button>
            <button type="button" role="tab" aria-selected="false" data-lab-tab="flowchart">Flowchart</button>
            <button type="button" role="tab" aria-selected="false" data-lab-tab="complexity">Complexity</button>
            <button type="button" role="tab" aria-selected="false" data-lab-tab="takeaways">Takeaways</button>
          </nav>
          <section class="lab-tab-panel" role="tabpanel" data-lab-panel="visualizer">
            <div class="lab-workspace">
              <section class="lab-canvas">
                <h3 id="labVisualTitle">Visual Execution</h3>
                <div id="labMergeBoard" class="lab-board">
                  <div>
                    <div class="lab-input-row"><strong class="lab-row-label">word1</strong><div id="labWord1Cells" class="lab-cells"></div></div>
                    <div class="lab-input-row word2"><strong class="lab-row-label">word2</strong><div id="labWord2Cells" class="lab-cells"></div></div>
                  </div>
                  <aside class="lab-current">
                    <h4>Current Step</h4>
                    <span id="labStepIndex" class="lab-step-index">i = 0</span>
                    <p id="labAddWord1" class="lab-current-line"></p>
                    <p id="labAddWord2" class="lab-current-line"></p>
                    <div class="lab-current-result">Result so far: <output id="labPartialResult"></output></div>
                  </aside>
                </div>
                <div id="labMergeResult" class="lab-result"><strong>Result (Merged String)</strong><div id="labResultCells" class="lab-result-cells"></div></div>
                <div id="labGenericBoard" class="lab-generic-board" hidden>
                  <section class="lab-generic-data"><h4>Sample Input</h4><pre id="labTraceInput"></pre><div id="labDataVisual" class="lab-data-vars" aria-label="Visualized input values"></div></section>
                  <section class="lab-generic-data"><h4>Sample Output</h4><pre id="labTraceOutput"></pre></section>
                  <section class="lab-generic-data lab-state-card"><h4>Live Algorithm State</h4><div id="labTraceState" class="lab-trace-state"></div></section>
                  <section class="lab-current lab-generic-current">
                    <h4 id="labGenericStepTitle">Current Step</h4>
                    <span id="labGenericStepLabel" class="lab-step-index">INPUT</span>
                    <p id="labGenericInstruction"></p>
                  </section>
                </div>
                <div class="lab-controls">
                  <button type="button" id="labPrev">◀ Prev</button>
                  <button type="button" id="labNext" class="primary">Next ▶</button>
                  <button type="button" id="labAuto" class="play">▶ Auto Play</button>
                  <button type="button" id="labReset">⟳ Reset</button>
                  <span id="labStepCount" class="lab-step-count">Step: 1 / 3</span>
                </div>
                <div class="lab-progress" role="progressbar" aria-label="Trace progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="labProgressFill" class="lab-progress-fill"></div></div>
              </section>
              <aside class="lab-step-log">
                <h3>☷ Step Log</h3>
                <ol id="labStepLog"></ol>
                <div id="labFinalOutput" class="lab-final-output">✓ Final Output: "apbqcr"</div>
              </aside>
            </div>
          </section>
          <section class="lab-tab-panel lab-content-card" role="tabpanel" data-lab-panel="code" hidden>
            <div class="lab-code-grid"><div class="lab-code-block"><h3>JavaScript</h3><pre id="labJsCode"></pre></div><div class="lab-code-block"><h3>Java</h3><pre id="labJavaCode"></pre></div></div>
          </section>
          <section class="lab-tab-panel lab-content-card" role="tabpanel" data-lab-panel="flowchart" hidden>
            <h3>Algorithm Flow</h3><div id="labFlowSteps" class="lab-flow-steps"></div>
          </section>
          <section class="lab-tab-panel lab-content-card" role="tabpanel" data-lab-panel="complexity" hidden>
            <h3>Complexity</h3><div class="lab-stat-grid"><div class="lab-stat"><strong>Time</strong><span id="labTimeComplexity">O(m + n) — each character is visited once.</span></div><div class="lab-stat"><strong>Extra space</strong><span id="labSpaceComplexity">O(m + n) — the merged output stores all characters.</span></div></div>
          </section>
          <section class="lab-tab-panel lab-content-card" role="tabpanel" data-lab-panel="takeaways" hidden>
            <h3>Key Takeaways</h3><ul id="labTakeaways"></ul>
          </section>
        </main>
      </div>
    </div>`;
  document.body.appendChild(labPanel);

  let labSteps = [];
  let labStepIndex = 0;
  let labTimer = null;
  let labReturnFocus = null;
  let labCurrentProblem = null;
  let labPreviousBodyOverflow = "";
  const labWord1Input = labPanel.querySelector("#labWord1");
  const labWord2Input = labPanel.querySelector("#labWord2");
  const labSpeedInput = labPanel.querySelector("#labSpeed");
  const labAutoButton = labPanel.querySelector("#labAuto");
  const labOverviewSections = Array.from(labPanel.querySelectorAll(".lab-overview details.lab-card"));
  const labOverviewToggle = labPanel.querySelector("#labOverviewToggle");
  const labUpdateOverviewToggle = () => {
    const allOpen = labOverviewSections.every(section => section.open);
    const label = allOpen ? "Collapse all overview sections" : "Expand all overview sections";
    labOverviewToggle.textContent = allOpen ? "⌃" : "⌄";
    labOverviewToggle.setAttribute("aria-label", label);
    labOverviewToggle.setAttribute("title", label);
    labOverviewToggle.setAttribute("aria-expanded", String(allOpen));
  };
  labOverviewToggle.addEventListener("click", () => {
    const openAll = !labOverviewSections.every(section => section.open);
    labOverviewSections.forEach(section => {
      section.open = openAll;
    });
    labUpdateOverviewToggle();
  });
  labOverviewSections.forEach(section => section.addEventListener("toggle", labUpdateOverviewToggle));
  labUpdateOverviewToggle();
  const labStopAuto = () => {
    if (labTimer !== null) {
      clearInterval(labTimer);
      labTimer = null;
    }
    labAutoButton.textContent = "▶ Auto Play";
  };
  const labInterleave = (word1, word2) => {
    let result = "";
    for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
      if (i < word1.length) result += word1[i];
      if (i < word2.length) result += word2[i];
    }
    return result;
  };
  const labRows = Array.from(document.querySelectorAll("tbody tr"));
  const labTitleFor = row => row.querySelector(".problem a").textContent.replace(/\s*↗\s*$/, "").trim();
  const labSplitTopLevel = value => {
    const parts = [];
    let start = 0;
    let depth = 0;
    let quote = "";
    let escaped = false;
    for (let index = 0; index < value.length; index++) {
      const character = value[index];
      if (quote) {
        if (escaped) escaped = false;
        else if (character === "\\") escaped = true;
        else if (character === quote) quote = "";
      } else if (character === "'" || character === '"') {
        quote = character;
      } else if (character === "[" || character === "(" || character === "{") {
        depth++;
      } else if (character === "]" || character === ")" || character === "}") {
        depth--;
      } else if (character === "," && depth === 0) {
        parts.push(value.slice(start, index).trim());
        start = index + 1;
      }
    }
    const last = value.slice(start).trim();
    if (last) parts.push(last);
    return parts;
  };
  const labParseInput = value => {
    const parts = labSplitTopLevel(value);
    const assignments = parts.map(part => {
      const separator = part.indexOf("=");
      return separator < 0
        ? null
        : { name: part.slice(0, separator).trim(), value: part.slice(separator + 1).trim() };
    });
    return assignments.length && assignments.every(Boolean)
      ? assignments
      : [{ name: "Input", value }];
  };
  const labParseValue = raw => {
    const value = raw.trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      const contents = value.slice(1, -1).trim();
      return contents ? labSplitTopLevel(contents).map(labParseValue) : [];
    }
    if (value.startsWith("{") && value.endsWith("}")) {
      const contents = value.slice(1, -1).trim();
      return Object.fromEntries(contents
        ? labSplitTopLevel(contents).map(field => {
            const separator = field.indexOf(":");
            return [field.slice(0, separator).trim().replace(/^['"]|['"]$/g, ""), labParseValue(field.slice(separator + 1))];
          })
        : []);
    }
    if (value.length >= 2 &&
        ((value[0] === "'" && value[value.length - 1] === "'") ||
         (value[0] === '"' && value[value.length - 1] === '"'))) {
      const contents = value.slice(1, -1);
      return value[0] === '"'
        ? JSON.parse(value)
        : contents.replace(/\\'/g, "'").replace(/\\\\/g, "\\");
    }
    if (value === "true") return true;
    if (value === "false") return false;
    if (value === "null") return null;
    if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
    return value;
  };
  const labParseValues = input => Object.fromEntries(
    labParseInput(input).map(({ name, value }) => [name, labParseValue(value)])
  );
  const labFormatValue = value => {
    if (value === Infinity) return "∞";
    if (value === -Infinity) return "-∞";
    if (value instanceof Set) return JSON.stringify(Array.from(value));
    if (value instanceof Map) return JSON.stringify(Array.from(value.entries()));
    if (typeof value === "string") return JSON.stringify(value);
    if (value === undefined) return "—";
    return JSON.stringify(value);
  };
  const labInputItems = value => {
    const trimmed = value.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      const inside = trimmed.slice(1, -1).trim();
      return inside ? labSplitTopLevel(inside) : ["(empty)"];
    }
    if (trimmed.length >= 2 &&
        ((trimmed[0] === "'" && trimmed[trimmed.length - 1] === "'") ||
         (trimmed[0] === '"' && trimmed[trimmed.length - 1] === '"'))) {
      const characters = Array.from(trimmed.slice(1, -1));
      return characters.length ? characters.map(character => character === " " ? "␠" : character) : ["(empty)"];
    }
    return [trimmed || "(empty)"];
  };
  const labRenderInputData = input => {
    const visual = labPanel.querySelector("#labDataVisual");
    visual.replaceChildren(...labParseInput(input).map(variable => {
      const item = document.createElement("section");
      item.className = "lab-data-var";
      const name = document.createElement("div");
      name.className = "lab-data-name";
      name.textContent = variable.name;
      const cells = document.createElement("div");
      cells.className = "lab-data-cells";
      const trimmedValue = variable.value.trim();
      const quotedString = trimmedValue.length >= 2 &&
        ((trimmedValue[0] === "'" && trimmedValue[trimmedValue.length - 1] === "'") ||
         (trimmedValue[0] === '"' && trimmedValue[trimmedValue.length - 1] === '"'));
      const indexedValue = trimmedValue.startsWith("[") || quotedString;
      labInputItems(variable.value).forEach((value, index) => {
        const cell = document.createElement("div");
        cell.className = "lab-data-cell";
        const position = document.createElement("small");
        position.textContent = indexedValue ? `[${index}]` : "";
        const content = document.createElement("span");
        content.textContent = value;
        content.title = value;
        cell.append(position, content);
        cells.appendChild(cell);
      });
      item.append(name, cells);
      return item;
    }));
  };
  const labReadStringArgument = (input, name) => {
    const match = input.match(new RegExp(`${name}\\s*=\\s*['"]([^'"]*)['"]`));
    return match ? match[1] : "";
  };
  const labSelectProblem = row => {
    const number = row.querySelector(".num").textContent.trim();
    const title = labTitleFor(row);
    const pattern = row.querySelector(".pattern").textContent.trim();
    const idea = row.querySelector(".idea").textContent.trim();
    let input = row.querySelector(".example code")?.textContent.trim() || "See problem statement";
    let output = row.querySelector(".output code")?.textContent.trim() || "See problem statement";
    switch (number) {
      case "2095":
        input = "head = [1,3,4,7,1,2,6]";
        output = "head = [1,3,4,1,2,6]";
        break;
      case "1448":
        input = "root = [3,1,4]";
        break;
    }
    const difficulty = row.cells[3].textContent.trim();
    const answer = solutions[number];
    if (!answer) throw new Error(`Missing Lab code for problem ${number} — ${title}.`);
    const algorithm = algorithmPlanFor(number, title, pattern, idea);
    const complexity = bestComplexities[number];
    if (!complexity) throw new Error(`Missing Lab complexity for problem ${number} — ${title}.`);
    const rowIndex = labRows.indexOf(row);
    const beginner = beginnerGuides[number] || {};
    const examples = [{ input, output }];
    if (beginner.extraInput && beginner.extraOutput) {
      examples.push({ input: beginner.extraInput, output: beginner.extraOutput });
    }
    labCurrentProblem = {
      number,
      title,
      pattern,
      idea,
      input,
      output,
      difficulty,
      answer,
      algorithm,
      complexity,
      rowIndex,
      examples,
      exampleIndex: 0
    };

    labPanel.querySelector(".lab-category").textContent = pattern;
    labPanel.querySelector("#labProblemCount").textContent = `Problem ${rowIndex + 1} of ${labRows.length}`;
    const heading = labPanel.querySelector("#labHeading");
    const problemNumber = document.createElement("small");
    problemNumber.textContent = `(LC ${number})`;
    heading.replaceChildren(document.createTextNode(`${title} `), problemNumber);
    labPanel.querySelector("#labDifficulty").textContent = `✓ ${difficulty}`;
    labPanel.querySelector("#labIntro").textContent = number === "1768"
      ? "రెండు strings‌ను index వారీగా చూస్తాం. ప్రతి indexలో word1 అక్షరం, తర్వాత word2 అక్షరం ఫలితంలో చేర్చుతాం."
      : `Core idea: ${idea}`;

    const isInterleave = number === "1768";
    labPanel.querySelector("#labInterleaveInputs").hidden = !isInterleave;
    labPanel.querySelector("#labSampleInput").hidden = isInterleave;
    const examplePicker = labPanel.querySelector("#labExamplePicker");
    examplePicker.replaceChildren(...examples.map((example, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `Example ${index + 1}`;
      button.setAttribute("aria-pressed", String(index === 0));
      button.addEventListener("click", () => labSetExample(index));
      return button;
    }));
    examplePicker.hidden = examples.length < 2;
    if (isInterleave) {
      labWord1Input.value = labReadStringArgument(input, "word1");
      labWord2Input.value = labReadStringArgument(input, "word2");
    } else {
      labPanel.querySelector("#labExampleInput").textContent = input;
    }

    const approachList = labPanel.querySelector("#labApproachList");
    const approachItems = isInterleave
      ? [
          "Use index i to traverse both strings.",
          "Add word1[i], then word2[i], when each exists.",
          "If one word ends first, continue adding the other word."
        ]
      : [algorithm.setup, algorithm.yes, algorithm.update, algorithm.result];
    approachList.replaceChildren(...approachItems.map(text => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));

    const tags = labPanel.querySelector("#labConceptTags");
    const conceptNames = isInterleave
      ? ["String", "Loop", "Index", "Two Pointers"]
      : [pattern, "Sample Trace", "JavaScript + Java"];
    tags.replaceChildren(...conceptNames.map(text => {
      const tag = document.createElement("span");
      tag.textContent = text;
      return tag;
    }));

    labPanel.querySelector("#labJsCode").textContent =
      `// Core idea: ${idea}\n${answer.js}`;
    labPanel.querySelector("#labJavaCode").textContent =
      `// Core idea: ${idea}\n${answer.java}`;
    const flowSteps = [
      ["START", algorithm.start],
      ["SET UP", algorithm.setup],
      ["CHECK", algorithm.question],
      [algorithm.yesLabel || "YES · CONTINUE", `${algorithm.yes} ${algorithm.update}`],
      [algorithm.noLabel || "NO · FINISH", algorithm.no],
      ["RETURN", algorithm.result]
    ];
    labPanel.querySelector("#labFlowSteps").replaceChildren(...flowSteps.map(([label, description]) => {
      const item = document.createElement("div");
      item.className = "lab-flow-step";
      const heading = document.createElement("strong");
      heading.textContent = label;
      item.append(heading, document.createTextNode(description));
      return item;
    }));

    const approachDetailsForProblem = approachDetails[number];
    const bestApproach = approachDetailsForProblem && approachDetailsForProblem[2];
    labPanel.querySelector("#labTimeComplexity").textContent = bestApproach
      ? `${complexity.time} — ${bestApproach.why}`
      : `${complexity.time} — time for the best solution.`;
    labPanel.querySelector("#labSpaceComplexity").textContent = bestApproach
      ? `${complexity.space} — ${bestApproach.why}`
      : `${complexity.space} — extra space for the best solution.`;
    const takeaways = [
      answer.remember || idea,
      `Pattern: ${pattern}.`,
      `Sample result: ${output}`
    ];
    labPanel.querySelector("#labTakeaways").replaceChildren(...takeaways.map(text => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    labPanel.querySelectorAll(".lab-side-problem").forEach(button => {
      const active = button.dataset.problemNumber === number;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const activeSidebarButton = labPanel.querySelector(`.lab-side-problem[data-problem-number="${number}"]`);
    if (activeSidebarButton && labPanel.classList.contains("open")) {
      activeSidebarButton.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    labBuildSteps();
  };
  const labRender = () => {
    if (!labCurrentProblem) return;
    const isInterleave = labCurrentProblem.number === "1768";
    const mergeBoard = labPanel.querySelector("#labMergeBoard");
    const mergeResult = labPanel.querySelector("#labMergeResult");
    const genericBoard = labPanel.querySelector("#labGenericBoard");
    mergeBoard.hidden = !isInterleave;
    mergeResult.hidden = !isInterleave;
    genericBoard.hidden = isInterleave;
    if (!isInterleave) {
      const step = labSteps[labStepIndex];
      labPanel.querySelector("#labVisualTitle").textContent = `Algorithm Trace — ${labCurrentProblem.title}`;
      labPanel.querySelector("#labExpected").textContent = labCurrentProblem.output;
      labPanel.querySelector("#labExampleInput").textContent = labCurrentProblem.input;
      labPanel.querySelector("#labTraceInput").textContent = labCurrentProblem.input;
      labPanel.querySelector("#labTraceOutput").textContent = labCurrentProblem.output;
      labRenderInputData(labCurrentProblem.input);
      labPanel.querySelector("#labGenericStepTitle").textContent =
        step ? `Step ${labStepIndex + 1}: ${step.title}` : "No trace steps";
      labPanel.querySelector("#labGenericStepLabel").textContent = step ? step.label : "DONE";
      labPanel.querySelector("#labGenericInstruction").textContent =
        step ? step.explanation : "The sample has no further algorithm steps.";
      const stateContainer = labPanel.querySelector("#labTraceState");
      const stateEntries = step ? Object.entries(step.state || {}) : [];
      stateContainer.replaceChildren(...stateEntries.map(([name, value]) => {
        const item = document.createElement("div");
        item.className = "lab-state-value";
        const label = document.createElement("strong");
        label.textContent = name;
        const content = document.createElement("code");
        content.textContent = labFormatValue(value);
        item.append(label, content);
        return item;
      }));
    } else {
    const word1 = labWord1Input.value;
    const word2 = labWord2Input.value;
    const fullResult = labInterleave(word1, word2);
    const step = labSteps[labStepIndex] || null;
    labPanel.querySelector("#labVisualTitle").textContent =
      `Visual Execution — word1 = "${word1}", word2 = "${word2}"`;
    labPanel.querySelector("#labExpected").textContent = fullResult;
    const renderWord = (container, word, className) => {
      container.replaceChildren(...Array.from(word, (character, index) => {
        const cell = document.createElement("span");
        cell.className = `lab-char ${className}${step && index === step.index ? " current" : ""}`;
        const position = document.createElement("small");
        position.textContent = `i = ${index}`;
        const value = document.createElement("span");
        value.textContent = character;
        cell.append(position, value);
        return cell;
      }));
    };
    renderWord(labPanel.querySelector("#labWord1Cells"), word1, "word1");
    renderWord(labPanel.querySelector("#labWord2Cells"), word2, "word2");
    const stepIndex = labPanel.querySelector("#labStepIndex");
    const addWord1 = labPanel.querySelector("#labAddWord1");
    const addWord2 = labPanel.querySelector("#labAddWord2");
    const partialResult = labPanel.querySelector("#labPartialResult");
    if (step) {
      stepIndex.textContent = `i = ${step.index}`;
      addWord1.textContent = step.word1Character === null
        ? `↪ word1 has no character at index ${step.index}.`
        : `✓ Add word1[${step.index}] = '${step.word1Character}'.`;
      addWord2.textContent = step.word2Character === null
        ? `↪ word2 has no character at index ${step.index}.`
        : `✓ Add word2[${step.index}] = '${step.word2Character}'.`;
      partialResult.textContent = `"${step.result}"`;
    } else {
      stepIndex.textContent = "No steps";
      addWord1.textContent = "Both words are empty.";
      addWord2.textContent = "There are no characters to append.";
      partialResult.textContent = '""';
    }
    const resultCells = labPanel.querySelector("#labResultCells");
    const resultSoFar = step ? step.result : "";
    const addedFrom = step ? step.resultStart : 0;
    const placeholders = Math.max(fullResult.length, 1);
    resultCells.replaceChildren(...Array.from({ length: placeholders }, (_, index) => {
      const cell = document.createElement("span");
      if (index < resultSoFar.length) {
        cell.textContent = resultSoFar[index];
        cell.classList.add("filled");
        if (index >= addedFrom) cell.classList.add("just-added");
      } else {
        cell.textContent = "";
        cell.setAttribute("aria-hidden", "true");
      }
      return cell;
    }));
    }
    const stepLog = labPanel.querySelector("#labStepLog");
    stepLog.replaceChildren(...labSteps.map((item, index) => {
      const entry = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = `lab-log-step${index === labStepIndex ? " active" : ""}`;
      button.setAttribute("aria-current", index === labStepIndex ? "step" : "false");
      if (isInterleave) {
        const additions = [];
        if (item.word1Character !== null) additions.push(`'${item.word1Character}'`);
        if (item.word2Character !== null) additions.push(`'${item.word2Character}'`);
        button.textContent = `i = ${item.index}: ${additions.join(" + ")} → "${item.result}"`;
      } else {
        button.textContent = `${index + 1}. ${item.title}`;
        button.title = item.explanation;
      }
      button.addEventListener("click", () => {
        labStopAuto();
        labStepIndex = index;
        labRender();
      });
      entry.appendChild(button);
      return entry;
    }));
    const output = labPanel.querySelector("#labFinalOutput");
    output.textContent = isInterleave
      ? `✓ Final Output: "${labInterleave(labWord1Input.value, labWord2Input.value)}"`
      : `✓ Sample Output: ${labCurrentProblem.output}`;
    labPanel.querySelector("#labStepCount").textContent = labSteps.length
      ? `Step: ${labStepIndex + 1} / ${labSteps.length}`
      : "Step: 0 / 0";
    const progress = labSteps.length ? Math.round(((labStepIndex + 1) / labSteps.length) * 100) : 0;
    labPanel.querySelector(".lab-progress").setAttribute("aria-valuenow", String(progress));
    labPanel.querySelector("#labProgressFill").style.width = `${progress}%`;
    labPanel.querySelector("#labPrev").disabled = !labSteps.length || labStepIndex === 0;
    labPanel.querySelector("#labNext").disabled = !labSteps.length || labStepIndex === labSteps.length - 1;
    labAutoButton.disabled = labSteps.length < 2;
  };
  const labBuildDetailedSteps = problem => {
    const values = labParseValues(problem.input);
    const steps = [];
    const add = (title, label, explanation, state) => {
      steps.push({ title, label, explanation, state });
    };
    const value = (...names) => {
      for (const name of names) if (values[name] !== undefined) return values[name];
      return undefined;
    };
    const array = (...names) => {
      const result = value(...names);
      return Array.isArray(result) ? result : [];
    };
    const text = (...names) => {
      const result = value(...names);
      return typeof result === "string" ? result : "";
    };
    const numeric = (name, fallback = 0) => {
      const result = Number(value(name));
      return Number.isFinite(result) ? result : fallback;
    };
    const finish = state => add("Return the sample result", "OUTPUT", `The trace result is ${problem.output}.`, state);
    const scanStart = (description, state) => add("Load the sample", "INPUT", description, state);
    const buildTree = levelOrder => {
      if (!levelOrder.length || levelOrder[0] === null) return null;
      const root = { value: levelOrder[0], left: null, right: null };
      const queue = [root];
      let index = 1;
      while (queue.length && index < levelOrder.length) {
        const node = queue.shift();
        if (index < levelOrder.length && levelOrder[index] !== null) {
          node.left = { value: levelOrder[index], left: null, right: null };
          queue.push(node.left);
        }
        index++;
        if (index < levelOrder.length && levelOrder[index] !== null) {
          node.right = { value: levelOrder[index], left: null, right: null };
          queue.push(node.right);
        }
        index++;
      }
      return root;
    };
    const treeLevels = root => {
      const levels = [];
      if (!root) return levels;
      let queue = [root];
      while (queue.length) {
        const level = [];
        const next = [];
        queue.forEach(node => {
          level.push(node.value);
          if (node.left) next.push(node.left);
          if (node.right) next.push(node.right);
        });
        levels.push(level);
        queue = next;
      }
      return levels;
    };
    const treePreorder = root => {
      const values = [];
      const visit = node => {
        if (!node) return;
        values.push(node.value);
        visit(node.left);
        visit(node.right);
      };
      visit(root);
      return values;
    };

    switch (problem.number) {
      case "1071": {
        const str1 = text("str1");
        const str2 = text("str2");
        const firstOrder = str1 + str2;
        const secondOrder = str2 + str1;
        const matches = firstOrder === secondOrder;
        scanStart("Compare both concatenation orders before looking for a shared repeating base.", {
          str1, str2, "str1 + str2": firstOrder, "str2 + str1": secondOrder, equal: matches
        });
        if (!matches) {
          finish({ sharedBase: false, result: "" });
          break;
        }
        let a = str1.length;
        let b = str2.length;
        add("Find the gcd of the lengths", "GCD", "Use Euclid's rule: replace (a, b) with (b, a % b) until b is zero.", { a, b, remainder: a % b });
        while (b !== 0) {
          const remainder = a % b;
          a = b;
          b = remainder;
          add("Update the gcd values", "GCD", `The remainder is ${remainder}; carry the pair forward.`, { a, b, remainder });
        }
        const base = str1.slice(0, a);
        add("Take the common prefix", "PREFIX", `The gcd is ${a}, so keep the first ${a} characters of str1.`, { gcd: a, prefix: base });
        finish({ gcd: a, result: base });
        break;
      }
      case "1431": {
        const candies = array("candies");
        const extra = numeric("extraCandies", numeric("extra"));
        const maximum = Math.max(...candies);
        const answers = [];
        scanStart("Find the current leader, then test each child independently.", { candies, extraCandies: extra, maximum, answers });
        candies.forEach((count, index) => {
          const after = count + extra;
          answers.push(after >= maximum);
          add(`Check child ${index + 1}`, "COMPARE", `${count} + ${extra} ${after >= maximum ? "reaches" : "does not reach"} the maximum ${maximum}.`, {
            index, candies: count, afterExtra: after, maximum, answers: [...answers]
          });
        });
        finish({ maximum, answers });
        break;
      }
      case "605": {
        const bed = array("flowerbed").slice();
        let remaining = numeric("n");
        scanStart("Scan left to right. A flower can be planted only when this plot and both neighbors are empty.", {
          flowerbed: bed, flowersNeeded: remaining, plantedAt: []
        });
        const plantedAt = [];
        for (let i = 0; i < bed.length && remaining > 0; i++) {
          const leftEmpty = i === 0 || bed[i - 1] === 0;
          const rightEmpty = i === bed.length - 1 || bed[i + 1] === 0;
          if (bed[i] === 0 && leftEmpty && rightEmpty) {
            bed[i] = 1;
            remaining--;
            plantedAt.push(i);
          }
          add(`Inspect plot ${i}`, "PLOT", `Plot ${i} is ${bed[i] ? "occupied" : "empty"}; left and right checks are ${leftEmpty} and ${rightEmpty}.`, {
            index: i, flowerbed: [...bed], plantedAt: [...plantedAt], flowersNeeded: remaining
          });
        }
        finish({ flowerbed: bed, flowersNeeded: remaining, canPlantAll: remaining === 0 });
        break;
      }
      case "345": {
        const original = text("s");
        const chars = Array.from(original);
        const vowels = new Set("aeiouAEIOU");
        let left = 0;
        let right = chars.length - 1;
        scanStart("Move two pointers inward. Skip consonants and swap only the vowels they find.", {
          characters: [...chars], left, right, result: chars.join("")
        });
        while (left < right) {
          while (left < right && !vowels.has(chars[left])) left++;
          while (left < right && !vowels.has(chars[right])) right--;
          if (left < right) {
            const leftValue = chars[left];
            chars[left] = chars[right];
            chars[right] = leftValue;
            add(`Swap vowel positions ${left} and ${right}`, "SWAP", `Exchange ${chars[right]} and ${chars[left]}; keep all consonants in place.`, {
              characters: [...chars], left, right, result: chars.join("")
            });
            left++;
            right--;
          }
        }
        finish({ result: chars.join(""), characters: chars });
        break;
      }
      case "151": {
        const sentence = text("s");
        const words = sentence.trim().split(/\s+/).filter(Boolean);
        const reversed = [];
        scanStart("Ignore repeated spaces, split the sentence into words, then read the words from right to left.", {
          sentence, words, nextWord: words[words.length - 1] || "", result: reversed
        });
        for (let i = words.length - 1; i >= 0; i--) {
          reversed.push(words[i]);
          add(`Take word "${words[i]}"`, "WORD", "Append this word with exactly one separating space.", {
            sourceWords: words, readIndex: i, resultWords: [...reversed], result: reversed.join(" ")
          });
        }
        finish({ result: reversed.join(" "), words: reversed });
        break;
      }
      case "238": {
        const nums = array("nums");
        const answer = Array(nums.length).fill(1);
        let prefix = 1;
        scanStart("First pass: store the product of values strictly to the left of each index.", {
          nums, answer, prefix
        });
        for (let i = 0; i < nums.length; i++) {
          answer[i] = prefix;
          prefix *= nums[i];
          add(`Prefix pass at index ${i}`, "PREFIX", `Write the left product, then include nums[${i}] in the running prefix.`, {
            index: i, current: nums[i], answer: [...answer], prefix
          });
        }
        let suffix = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
          answer[i] *= suffix;
          suffix *= nums[i];
          add(`Suffix pass at index ${i}`, "SUFFIX", `Multiply by the product strictly to the right; update the suffix for the next index.`, {
            index: i, current: nums[i], answer: [...answer], suffix
          });
        }
        finish({ answer });
        break;
      }
      case "334": {
        const nums = array("nums");
        let first = Infinity;
        let second = Infinity;
        let found = false;
        scanStart("Keep the smallest first value and smallest possible second value seen so far.", { nums, first, second, found });
        nums.forEach((current, index) => {
          let action;
          if (current <= first) {
            first = current;
            action = "new smallest first value";
          } else if (current <= second) {
            second = current;
            action = "new smallest second value";
          } else {
            found = true;
            action = "larger than both: triplet found";
          }
          add(`Inspect nums[${index}]`, "CANDIDATE", `${current} is a ${action}.`, { index, current, first, second, found });
        });
        finish({ first, second, found });
        break;
      }
      case "443": {
        const chars = array("chars").map(String);
        const compressed = [];
        scanStart("Read one complete run of equal characters at a time; write its character and count.", {
          chars, read: 0, write: 0, compressed
        });
        for (let read = 0; read < chars.length;) {
          const start = read;
          const character = chars[read];
          while (read < chars.length && chars[read] === character) read++;
          const count = read - start;
          compressed.push(character);
          if (count > 1) compressed.push(...String(count));
          add(`Compress run ${character.repeat(count)}`, "RUN", `The run has length ${count}; write ${character}${count > 1 ? ` and ${count}` : ""}.`, {
            run: chars.slice(start, read), read, write: compressed.length, compressed: [...compressed]
          });
        }
        finish({ compressed, length: compressed.length });
        break;
      }
      case "283": {
        const nums = array("nums").slice();
        let write = 0;
        scanStart("Move each non-zero value to the next write position; zeros naturally remain at the end.", {
          nums, read: 0, write
        });
        for (let read = 0; read < nums.length; read++) {
          const current = nums[read];
          if (current !== 0) {
            [nums[write], nums[read]] = [nums[read], nums[write]];
            write++;
          }
          add(`Read position ${read}`, "MOVE", `${current === 0 ? "Zero: leave it behind." : `Move ${current} to the next non-zero slot.`}`, {
            read, write, current, nums: [...nums]
          });
        }
        finish({ nums });
        break;
      }
      case "392": {
        const source = text("s");
        const target = text("t");
        let matched = 0;
        scanStart("Scan the target once. Advance the source pointer only when characters match.", {
          source, target, sourceIndex: matched, matched: source.slice(0, matched)
        });
        Array.from(target).forEach((character, index) => {
          const wanted = source[matched];
          const found = wanted === character;
          if (found) matched++;
          add(`Check target[${index}]`, "MATCH", `${found ? `Match ${character}; advance the source pointer.` : `${character} does not match the next needed character.`}`, {
            targetIndex: index, targetCharacter: character, nextSourceCharacter: source[matched] || "DONE", matched: source.slice(0, matched), sourceIndex: matched
          });
        });
        finish({ matched: matched === source.length, sourceIndex: matched, source });
        break;
      }
      case "11": {
        const heights = array("height");
        let left = 0;
        let right = heights.length - 1;
        let best = 0;
        scanStart("Start with the widest container. At each step, the shorter wall limits the water.", { heights, left, right, bestArea: best });
        while (left < right) {
          const area = Math.min(heights[left], heights[right]) * (right - left);
          best = Math.max(best, area);
          const moved = heights[left] < heights[right] ? "left" : "right";
          add(`Measure walls ${left} and ${right}`, "AREA", `Area = min(${heights[left]}, ${heights[right]}) × ${right - left} = ${area}; move the ${moved} pointer.`, {
            left, right, leftHeight: heights[left], rightHeight: heights[right], area, bestArea: best
          });
          if (moved === "left") left++;
          else right--;
        }
        finish({ bestArea: best, left, right });
        break;
      }
      case "1679": {
        const nums = array("nums").slice().sort((a, b) => a - b);
        const target = numeric("k");
        let left = 0;
        let right = nums.length - 1;
        let pairs = 0;
        scanStart("Sort the values and compare the smallest and largest remaining numbers.", { sortedNums: nums, target, left, right, pairs });
        while (left < right) {
          const sum = nums[left] + nums[right];
          if (sum === target) { pairs++; left++; right--; }
          else if (sum < target) left++;
          else right--;
          add("Compare the outer pair", "PAIR", `Their sum is ${sum}; ${sum === target ? "keep the pair" : sum < target ? "move left up" : "move right down"}.`, {
            leftValue: nums[Math.max(0, left - (sum <= target ? 1 : 0))], rightValue: nums[Math.min(nums.length - 1, right + (sum >= target ? 1 : 0))],
            left, right, pairs, sortedNums: nums
          });
        }
        finish({ pairs, target });
        break;
      }
      case "643": {
        const nums = array("nums");
        const k = numeric("k");
        let sum = nums.slice(0, k).reduce((total, current) => total + current, 0);
        let best = sum;
        scanStart(`Sum the first ${k} values to create the initial fixed-size window.`, { nums, k, window: nums.slice(0, k), sum, bestSum: best });
        for (let right = k; right < nums.length; right++) {
          const removed = nums[right - k];
          const added = nums[right];
          sum += added - removed;
          best = Math.max(best, sum);
          add(`Slide window to end at ${right}`, "WINDOW", `Remove ${removed}, add ${added}; the new sum is ${sum}.`, {
            left: right - k + 1, right, removed, added, sum, bestSum: best, average: best / k
          });
        }
        finish({ bestSum: best, maxAverage: best / k });
        break;
      }
      case "1456": {
        const s = text("s");
        const k = numeric("k");
        const isVowel = character => "aeiou".includes(character.toLowerCase());
        let count = Array.from(s.slice(0, k)).filter(isVowel).length;
        let best = count;
        scanStart("Count vowels in the first k-character window.", { s, k, window: s.slice(0, k), vowelCount: count, maximum: best });
        for (let right = k; right < s.length; right++) {
          if (isVowel(s[right - k])) count--;
          if (isVowel(s[right])) count++;
          best = Math.max(best, count);
          add(`Slide window to end at ${right}`, "WINDOW", `Drop '${s[right - k]}' and add '${s[right]}'; the window has ${count} vowels.`, {
            left: right - k + 1, right, window: s.slice(right - k + 1, right + 1), vowelCount: count, maximum: best
          });
        }
        finish({ maximumVowels: best });
        break;
      }
      case "1004": {
        const nums = array("nums");
        const k = numeric("k");
        let left = 0;
        let zeros = 0;
        let best = 0;
        scanStart("Grow a window while it contains at most k zeros; shrink from the left when needed.", { nums, k, left, zeros, bestLength: best });
        nums.forEach((current, right) => {
          if (current === 0) zeros++;
          while (zeros > k) if (nums[left++] === 0) zeros--;
          best = Math.max(best, right - left + 1);
          add(`Extend window to ${right}`, "WINDOW", `Window [${left}, ${right}] contains ${zeros} zero(s).`, {
            left, right, current, zeros, window: nums.slice(left, right + 1), bestLength: best
          });
        });
        finish({ bestLength: best });
        break;
      }
      case "1493": {
        const nums = array("nums");
        let left = 0;
        let zeros = 0;
        let bestWindow = 0;
        scanStart("Keep at most one zero in the window, then delete one element from the final length.", { nums, left, zeros, bestAfterDeletion: 0 });
        nums.forEach((current, right) => {
          if (current === 0) zeros++;
          while (zeros > 1) if (nums[left++] === 0) zeros--;
          bestWindow = Math.max(bestWindow, right - left + 1);
          add(`Extend window to ${right}`, "WINDOW", `The valid window is [${left}, ${right}]; subtract one for the required deletion.`, {
            left, right, current, zeros, window: nums.slice(left, right + 1), bestAfterDeletion: Math.max(0, bestWindow - 1)
          });
        });
        finish({ longestOnesAfterDeletion: Math.max(0, bestWindow - 1) });
        break;
      }
      case "1732": {
        const gain = array("gain");
        let altitude = 0;
        let highest = 0;
        scanStart("Start at altitude zero and apply each gain or loss in order.", { gain, altitude, highest });
        gain.forEach((change, index) => {
          altitude += change;
          highest = Math.max(highest, altitude);
          add(`Apply gain[${index}]`, "ALTITUDE", `Change ${change >= 0 ? "+" : ""}${change}; arrive at altitude ${altitude}.`, {
            index, change, altitude, highest
          });
        });
        finish({ highestAltitude: highest });
        break;
      }
      case "724": {
        const nums = array("nums");
        const total = nums.reduce((sum, current) => sum + current, 0);
        let leftSum = 0;
        let pivot = -1;
        scanStart("Compute the total once. At each index compare the left sum with the remaining right sum.", { nums, total, leftSum, pivot });
        nums.forEach((current, index) => {
          const rightSum = total - leftSum - current;
          if (leftSum === rightSum && pivot === -1) pivot = index;
          add(`Check index ${index}`, "PIVOT", `Left sum ${leftSum}; right sum ${rightSum}.`, {
            index, current, leftSum, rightSum, pivot
          });
          leftSum += current;
        });
        finish({ pivotIndex: pivot });
        break;
      }
      case "2215": {
        const nums1 = array("nums1");
        const nums2 = array("nums2");
        const set1 = new Set(nums1);
        const set2 = new Set(nums2);
        const onlyFirst = [...new Set(nums1.filter(item => !set2.has(item)))];
        const onlySecond = [...new Set(nums2.filter(item => !set1.has(item)))];
        scanStart("Build a set for each array, then keep values that the other set does not contain.", {
          nums1, nums2, set1: [...set1], set2: [...set2], result: [[], []]
        });
        add("Find values unique to nums1", "SET", "Filter nums1 against the nums2 set and remove duplicates.", {
          nums1, nums2Set: [...set2], result: [onlyFirst, []]
        });
        add("Find values unique to nums2", "SET", "Filter nums2 against the nums1 set and remove duplicates.", {
          nums1Set: [...set1], nums2, result: [onlyFirst, onlySecond]
        });
        finish({ distinctDifference: [onlyFirst, onlySecond] });
        break;
      }
      case "1207": {
        const arr = array("arr");
        const frequencies = new Map();
        arr.forEach((item, index) => {
          frequencies.set(item, (frequencies.get(item) || 0) + 1);
          add(`Count arr[${index}]`, "COUNT", `Value ${item} now appears ${frequencies.get(item)} time(s).`, {
            index, current: item, frequencies: Array.from(frequencies.entries())
          });
        });
        const counts = [...frequencies.values()];
        const uniqueCounts = new Set(counts);
        scanStart("The task is to verify that each distinct value has a different frequency.", {
          arr, frequencies: Array.from(frequencies.entries()), counts, unique: uniqueCounts.size === counts.length
        });
        finish({ frequencies: Array.from(frequencies.entries()), uniqueOccurrences: uniqueCounts.size === counts.length });
        break;
      }
      case "1657": {
        const word1 = text("word1");
        const word2 = text("word2");
        const count = word => Array.from(word).reduce((map, character) => map.set(character, (map.get(character) || 0) + 1), new Map());
        const counts1 = count(word1);
        const counts2 = count(word2);
        const sameLetters = counts1.size === counts2.size && [...counts1.keys()].every(character => counts2.has(character));
        const sameCounts = [...counts1.values()].sort((a, b) => a - b).join(",") === [...counts2.values()].sort((a, b) => a - b).join(",");
        scanStart("Compare the character sets, then compare the sorted frequency lists.", { word1, word2, counts1: [...counts1], counts2: [...counts2] });
        add("Compare available characters", "SET", `Same character set: ${sameLetters}.`, { letters1: [...counts1.keys()].sort(), letters2: [...counts2.keys()].sort(), sameLetters });
        add("Compare frequency shapes", "FREQUENCY", `Same sorted counts: ${sameCounts}.`, {
          frequencies1: [...counts1.values()].sort((a, b) => a - b),
          frequencies2: [...counts2.values()].sort((a, b) => a - b),
          sameCounts
        });
        finish({ closeStrings: sameLetters && sameCounts });
        break;
      }
      case "2352": {
        const grid = array("grid");
        const rowKeys = grid.map(row => JSON.stringify(row));
        const columnKeys = grid.map((_, column) => JSON.stringify(grid.map(row => row[column])));
        const matches = [];
        scanStart("Serialize every row and column in order, then compare each pair.", { grid, rowKeys, columnKeys, equalPairs: [] });
        rowKeys.forEach((row, i) => columnKeys.forEach((column, j) => {
          if (row === column) matches.push([i, j]);
          add(`Compare row ${i} with column ${j}`, "PAIR", `${row === column ? "They match." : "They differ."}`, {
            row: i, column: j, rowValues: grid[i], columnValues: grid.map(line => line[j]), equalPairs: [...matches]
          });
        }));
        finish({ equalPairs: matches, count: matches.length });
        break;
      }
      case "2390": {
        const s = text("s");
        const stack = [];
        scanStart("Read left to right. A star removes the most recent character that is still in the stack.", { s, stack });
        Array.from(s).forEach((character, index) => {
          const removed = character === "*" ? stack.pop() || "" : "";
          if (character !== "*") stack.push(character);
          add(`Process character ${index}`, character === "*" ? "POP" : "PUSH", character === "*" ? `The star removes '${removed}'.` : `Push '${character}' onto the stack.`, {
            index, character, removed: removed || "none", stack: [...stack], result: stack.join("")
          });
        });
        finish({ stack, result: stack.join("") });
        break;
      }
      case "735": {
        const asteroids = array("asteroids");
        const stack = [];
        scanStart("Move left to right. A collision is possible only when a positive asteroid meets a negative one.", { asteroids, stack });
        asteroids.forEach((asteroid, index) => {
          let alive = true;
          while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) {
            const previous = stack[stack.length - 1];
            if (previous < -asteroid) {
              stack.pop();
              add(`Collision at asteroid ${index}`, "COLLISION", `${previous} is smaller, so it explodes; ${asteroid} keeps moving.`, { index, asteroid, stack: [...stack], alive });
            } else if (previous === -asteroid) {
              stack.pop();
              alive = false;
              add(`Collision at asteroid ${index}`, "BOTH EXPLODE", `${previous} and ${asteroid} have equal size.`, { index, asteroid, stack: [...stack], alive });
            } else {
              alive = false;
              add(`Collision at asteroid ${index}`, "ASTEROID STOPS", `${previous} is larger, so ${asteroid} explodes.`, { index, asteroid, stack: [...stack], alive });
            }
          }
          if (alive) stack.push(asteroid);
          add(`Finish asteroid ${index}`, "STACK", `${alive ? "It survives and stays on the stack." : "It does not survive."}`, { index, asteroid, stack: [...stack] });
        });
        finish({ survivors: stack });
        break;
      }
      case "394": {
        const encoded = text("s");
        const countStack = [];
        const stringStack = [];
        let current = "";
        let count = 0;
        scanStart("Digits build a repeat count; '[' saves the current text; ']' expands the inner section.", {
          encoded, count, current, countStack, stringStack
        });
        Array.from(encoded).forEach((character, index) => {
          if (/\d/.test(character)) count = count * 10 + Number(character);
          else if (character === "[") {
            countStack.push(count);
            stringStack.push(current);
            current = "";
            count = 0;
          } else if (character === "]") {
            const repeat = countStack.pop() || 0;
            current = (stringStack.pop() || "") + current.repeat(repeat);
          } else current += character;
          add(`Read '${character}'`, character === "[" ? "PUSH" : character === "]" ? "EXPAND" : "READ", "Update the repeat-count and string stacks from the current character.", {
            index, character, count, current, countStack: [...countStack], stringStack: [...stringStack]
          });
        });
        finish({ decoded: current });
        break;
      }
      case "933": {
        const times = Array.from(problem.input.matchAll(/ping\((-?\d+)\)/g), match => Number(match[1]));
        const queue = [];
        scanStart("For each ping time, remove timestamps older than t - 3000 and count the remaining queue.", {
          windowStart: null, queue, pings: times
        });
        times.forEach((time, index) => {
          queue.push(time);
          while (queue.length && queue[0] < time - 3000) queue.shift();
          add(`Ping at t = ${time}`, "QUEUE", `Keep timestamps in [${time - 3000}, ${time}].`, {
            index, time, window: `[${time - 3000}, ${time}]`, queue: [...queue], count: queue.length
          });
        });
        finish({ finalCount: queue.length, queue });
        break;
      }
      case "649": {
        const senate = text("senate");
        const radiant = [];
        const dire = [];
        Array.from(senate).forEach((party, index) => (party === "R" ? radiant : dire).push(index));
        scanStart("Keep each senator's index in their party queue. The earlier senator bans the opponent and returns next round.", {
          senate, radiant: [...radiant], dire: [...dire], rounds: []
        });
        const rounds = [];
        while (radiant.length && dire.length) {
          const r = radiant.shift();
          const d = dire.shift();
          if (r < d) {
            radiant.push(r + senate.length);
            rounds.push(`R${r} bans D${d}`);
          } else {
            dire.push(d + senate.length);
            rounds.push(`D${d} bans R${r}`);
          }
          add("Resolve the next two senators", "QUEUE", rounds[rounds.length - 1], {
            radiant: [...radiant], dire: [...dire], rounds: [...rounds]
          });
        }
        finish({ winner: radiant.length ? "Radiant" : "Dire", radiant, dire, rounds });
        break;
      }
      case "2095": {
        const list = Array.from(problem.input.matchAll(/\d+/g), match => Number(match[0]));
        const valuesList = list.length ? list : [1, 3, 4, 7, 1, 2];
        const middle = Math.floor(valuesList.length / 2);
        scanStart("Use slow and fast pointers. Fast moves two links for each one link moved by slow.", {
          list: valuesList, slowIndex: 0, fastIndex: 0, middleIndex: null
        });
        for (let slow = 0, fast = 0; fast < valuesList.length - 1; slow++, fast += 2) {
          add("Advance slow and fast", "POINTERS", `slow is at index ${slow}; fast moves from ${fast} to ${Math.min(fast + 2, valuesList.length - 1)}.`, {
            slowIndex: slow, slowValue: valuesList[slow], fastIndex: Math.min(fast + 2, valuesList.length - 1), list: valuesList
          });
        }
        const result = valuesList.filter((_, index) => index !== middle);
        add("Unlink the middle node", "DELETE", `Remove index ${middle}, containing ${valuesList[middle]}.`, { middleIndex: middle, removed: valuesList[middle], list: result });
        finish({ list: result });
        break;
      }
      case "328": {
        const list = Array.from(problem.input.matchAll(/\d+/g), match => Number(match[0]));
        const odd = [];
        const even = [];
        scanStart("Keep two chains: nodes at odd positions and nodes at even positions.", { list, oddPositions: odd, evenPositions: even });
        list.forEach((node, index) => {
          (index % 2 === 0 ? odd : even).push(node);
          add(`Place node at position ${index + 1}`, "RELINK", `Append ${node} to the ${index % 2 === 0 ? "odd" : "even"}-position chain.`, {
            position: index + 1, node, oddPositions: [...odd], evenPositions: [...even]
          });
        });
        finish({ oddThenEven: odd.concat(even) });
        break;
      }
      case "206": {
        const list = Array.from(problem.input.matchAll(/\d+/g), match => Number(match[0]));
        let previous = null;
        scanStart("Reverse one link at a time: save next, point current backward, then advance.", {
          original: list, previous, current: list[0], remaining: list.slice(1)
        });
        list.forEach((current, index) => {
          previous = current;
          add(`Reverse link ${index + 1}`, "RELINK", `Point ${current} back to the reversed prefix.`, {
            previous: list.slice(0, index + 1).reverse(), current: list[index + 1] ?? null, remaining: list.slice(index + 1)
          });
        });
        finish({ reversedList: list.slice().reverse() });
        break;
      }
      case "2130": {
        const list = Array.from(problem.input.matchAll(/\d+/g), match => Number(match[0]));
        let maximum = 0;
        scanStart("Pair the first node with the last, then move both pointers inward.", { list, left: 0, right: list.length - 1, maximum });
        for (let left = 0, right = list.length - 1; left < right; left++, right--) {
          const sum = list[left] + list[right];
          maximum = Math.max(maximum, sum);
          add(`Pair positions ${left} and ${right}`, "TWIN SUM", `${list[left]} + ${list[right]} = ${sum}.`, {
            left, right, pair: [list[left], list[right]], sum, maximum
          });
        }
        finish({ maximumTwinSum: maximum });
        break;
      }
      case "104": {
        const root = buildTree([3, 9, 20, null, null, 15, 7]);
        let queue = root ? [root] : [];
        let depth = 0;
        scanStart("Use breadth-first search. Each full queue layer is one tree level.", { tree: treeLevels(root), queue: queue.map(node => node.value), depth });
        while (queue.length) {
          const current = queue;
          queue = [];
          depth++;
          current.forEach(node => {
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
          });
          add(`Visit tree level ${depth}`, "BFS", `This level contains ${current.map(node => node.value).join(", ")}.`, {
            level: depth, visited: current.map(node => node.value), nextQueue: queue.map(node => node.value), maximumDepth: depth
          });
        }
        finish({ maximumDepth: depth });
        break;
      }
      case "872": {
        const tree1 = buildTree([3, 5, 1, 6, 2, 9, 8, null, null, 7, 4]);
        const tree2 = buildTree([3, 5, 1, 6, 7, 4, 2, null, null, null, null, null, null, 9, 8]);
        const leaves = root => {
          const result = [];
          const visit = node => {
            if (!node) return;
            if (!node.left && !node.right) result.push(node.value);
            else { visit(node.left); visit(node.right); }
          };
          visit(root);
          return result;
        };
        const leaves1 = leaves(tree1);
        const leaves2 = leaves(tree2);
        scanStart("Depth-first search reads only leaves, from left to right, in each tree.", {
          tree1: treeLevels(tree1), tree2: treeLevels(tree2), leaves1: [], leaves2: []
        });
        leaves1.forEach((leaf, index) => add(`Read tree 1 leaf ${index + 1}`, "LEAF", `Append leaf value ${leaf}.`, {
          tree: 1, leaf, leaves1: leaves1.slice(0, index + 1), leaves2: []
        }));
        leaves2.forEach((leaf, index) => add(`Read tree 2 leaf ${index + 1}`, "LEAF", `Append leaf value ${leaf}.`, {
          tree: 2, leaf, leaves1, leaves2: leaves2.slice(0, index + 1)
        }));
        finish({ leaves1, leaves2, sameSequence: JSON.stringify(leaves1) === JSON.stringify(leaves2) });
        break;
      }
      case "1448": {
        const root = buildTree([3, 1, 4]);
        let goodCount = 0;
        const visit = (node, pathMaximum) => {
          if (!node) return;
          const good = node.value >= pathMaximum;
          if (good) goodCount++;
          add(`Visit node ${node.value}`, "DFS", `${node.value} is ${good ? "at least" : "below"} the path maximum ${pathMaximum === -Infinity ? "before root" : pathMaximum}.`, {
            node: node.value, pathMaximum: pathMaximum === -Infinity ? "none" : pathMaximum, good, goodNodesSoFar: goodCount
          });
          const nextMaximum = Math.max(pathMaximum, node.value);
          visit(node.left, nextMaximum);
          visit(node.right, nextMaximum);
        };
        scanStart("On each root-to-node path, count a node when it is at least as large as every earlier value.", {
          tree: treeLevels(root), goodNodesSoFar: 0
        });
        visit(root, -Infinity);
        finish({ goodNodes: goodCount });
        break;
      }
      case "437": {
        const root = buildTree([10, 5, -3, 3, 2, null, 11, 3, -2, null, 1]);
        const target = 8;
        const prefixCounts = new Map([[0, 1]]);
        let pathCount = 0;
        const visit = (node, prefix) => {
          if (!node) return;
          const sum = prefix + node.value;
          const matches = prefixCounts.get(sum - target) || 0;
          pathCount += matches;
          prefixCounts.set(sum, (prefixCounts.get(sum) || 0) + 1);
          add(`Visit node ${node.value}`, "PREFIX SUM", `Path sum is ${sum}; ${matches} earlier prefix(es) make a path of ${target}.`, {
            node: node.value, prefixSum: sum, neededPrefix: sum - target, pathsFound: pathCount,
            prefixCounts: [...prefixCounts.entries()]
          });
          visit(node.left, sum);
          visit(node.right, sum);
          prefixCounts.set(sum, prefixCounts.get(sum) - 1);
        };
        scanStart(`Count downward paths whose values add to ${target}. Prefix sums let each node check matching earlier sums.`, {
          tree: treeLevels(root), target, prefixCounts: [[0, 1]], pathsFound: 0
        });
        visit(root, 0);
        finish({ target, pathsFound: pathCount });
        break;
      }
      case "1372": {
        const root = buildTree([1, 1, null, null, 1]);
        let best = 0;
        const visit = (node, leftLength, rightLength) => {
          if (!node) return;
          best = Math.max(best, leftLength, rightLength);
          add(`Visit node ${node.value}`, "ZIGZAG", "A left edge continues from the parent's right path; a right edge continues from its left path.", {
            node: node.value, leftPath: leftLength, rightPath: rightLength, best
          });
          visit(node.left, rightLength + 1, 0);
          visit(node.right, 0, leftLength + 1);
        };
        scanStart("Track the longest alternating left-right path arriving at each node.", { tree: treeLevels(root), best });
        visit(root, 0, 0);
        finish({ longestZigZagEdges: best });
        break;
      }
      case "236": {
        const root = buildTree([3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]);
        const paths = (target, node = root, path = []) => {
          if (!node) return null;
          const next = [...path, node.value];
          if (node.value === target) return next;
          return paths(target, node.left, next) || paths(target, node.right, next);
        };
        const pathP = paths(5) || [];
        const pathQ = paths(1) || [];
        let lca = null;
        for (let i = 0; i < Math.min(pathP.length, pathQ.length) && pathP[i] === pathQ[i]; i++) lca = pathP[i];
        scanStart("Find the path from the root to each requested node. Their last shared node is the LCA.", {
          tree: treeLevels(root), p: 5, q: 1, pathP: [], pathQ: []
        });
        pathP.forEach((node, index) => add(`Trace path to p: ${node}`, "PATH", "Follow the root-to-node branch.", {
          target: "p", path: pathP.slice(0, index + 1), pathQ: [], sharedPrefix: pathP.slice(0, index + 1)
        }));
        pathQ.forEach((node, index) => add(`Trace path to q: ${node}`, "PATH", "Compare this path with the path to p.", {
          target: "q", path: pathQ.slice(0, index + 1), pathP, commonPrefix: pathQ.slice(0, Math.min(index + 1, pathP.length))
        }));
        finish({ pathP, pathQ, lowestCommonAncestor: lca });
        break;
      }
      case "199":
      case "1161": {
        const levelOrder = problem.number === "199"
          ? [1, 2, 3, null, 5, null, 4]
          : [1, 7, 0, 7, -8, null, null];
        const root = buildTree(levelOrder);
        let queue = root ? [root] : [];
        const rightView = [];
        const sums = [];
        scanStart("Breadth-first search processes one complete level at a time.", { tree: treeLevels(root), queue: queue.map(node => node.value) });
        let levelNumber = 0;
        while (queue.length) {
          const level = queue;
          queue = [];
          const valuesAtLevel = level.map(node => node.value);
          level.forEach(node => {
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
          });
          if (problem.number === "199") rightView.push(valuesAtLevel[valuesAtLevel.length - 1]);
          else sums.push(valuesAtLevel.reduce((sum, item) => sum + item, 0));
          add(`Finish level ${levelNumber}`, problem.number === "199" ? "RIGHT VIEW" : "LEVEL SUM", problem.number === "199"
            ? `The last node seen from this level is ${valuesAtLevel[valuesAtLevel.length - 1]}.`
            : `Add ${valuesAtLevel.join(" + ")} to get ${sums[sums.length - 1]}.`, {
            level: levelNumber, nodes: valuesAtLevel, nextQueue: queue.map(node => node.value),
            rightView: [...rightView], levelSums: [...sums]
          });
          levelNumber++;
        }
        finish(problem.number === "199"
          ? { rightSideView: rightView }
          : { levelSums: sums, maximumLevel: sums.indexOf(Math.max(...sums)) + 1 });
        break;
      }
      case "700":
      case "450": {
        const root = buildTree(problem.number === "700" ? [4, 2, 7, 1, 3] : [5, 3, 6, 2, 4, null, 7]);
        const target = problem.number === "700" ? 2 : 3;
        const path = [];
        let node = root;
        while (node) {
          path.push(node.value);
          if (node.value === target) break;
          node = target < node.value ? node.left : node.right;
        }
        scanStart(problem.number === "700"
          ? "Compare the target with each BST node; go left when smaller and right when larger."
          : "Search by BST order, then replace a two-child node with its inorder successor.", {
            tree: treeLevels(root), target, path: []
          });
        path.forEach((valueAtNode, index) => add(`Compare at node ${valueAtNode}`, "BST SEARCH", `${target} ${target < valueAtNode ? "<" : target > valueAtNode ? ">" : "="} ${valueAtNode}; ${target < valueAtNode ? "go left" : target > valueAtNode ? "go right" : "target found"}.`, {
          target, path: path.slice(0, index + 1), current: valueAtNode
        }));
        if (problem.number === "700") {
          finish({ target, found: node ? node.value : null, searchPath: path });
        } else {
          const successor = 4;
          finish({ deleted: target, inorderSuccessor: successor, resultingTree: [[5], [4, 6], [2, null, null, 7]] });
        }
        break;
      }
      case "841": {
        const rooms = array("rooms");
        const visited = new Set([0]);
        const stack = [0];
        scanStart("Start in room 0. Every key found opens another room to visit.", { rooms, stack, visited: [...visited] });
        while (stack.length) {
          const room = stack.pop();
          for (const key of rooms[room] || []) {
            if (!visited.has(key)) {
              visited.add(key);
              stack.push(key);
            }
          }
          add(`Explore room ${room}`, "DFS", `Use its keys to add newly reachable rooms to the stack.`, {
            currentRoom: room, keys: rooms[room] || [], stack: [...stack], visited: [...visited].sort((a, b) => a - b)
          });
        }
        finish({ visitedRooms: [...visited].sort((a, b) => a - b), allRoomsReachable: visited.size === rooms.length });
        break;
      }
      case "547": {
        const matrix = array("isConnected");
        const visited = new Set();
        let provinces = 0;
        scanStart("Treat each city as a graph node. Start a DFS for each city not already reached.", {
          connections: matrix, visited: [], provinces
        });
        for (let city = 0; city < matrix.length; city++) {
          if (visited.has(city)) continue;
          provinces++;
          const stack = [city];
          const component = [];
          visited.add(city);
          while (stack.length) {
            const current = stack.pop();
            component.push(current);
            matrix[current].forEach((connected, next) => {
              if (connected && !visited.has(next)) { visited.add(next); stack.push(next); }
            });
            add(`Explore city ${current}`, "DFS", `Follow every connection not visited yet in province ${provinces}.`, {
              current, stack: [...stack], currentProvince: component, provinces, visited: [...visited].sort((a, b) => a - b)
            });
          }
        }
        finish({ provinces });
        break;
      }
      case "1466": {
        const connections = value("Connections", "connections") || [[0, 1], [1, 3], [2, 3], [4, 0]];
        const roads = Array.isArray(connections) ? connections : [[0, 1], [1, 3], [2, 3], [4, 0]];
        const count = Math.max(5, ...roads.flat()) + 1;
        const graph = Array.from({ length: count }, () => []);
        roads.forEach(([from, to]) => {
          graph[from].push([to, 1]);
          graph[to].push([from, 0]);
        });
        const visited = new Set([0]);
        const queue = [0];
        const reversed = [];
        scanStart("Root the undirected road graph at city 0. A road pointing away from the root must be reversed.", {
          roads, queue, visited: [0], reversals: 0
        });
        while (queue.length) {
          const city = queue.shift();
          for (const [next, needsReverse] of graph[city]) {
            if (visited.has(next)) continue;
            visited.add(next);
            queue.push(next);
            if (needsReverse) reversed.push([city, next]);
            add(`Travel from city ${city} to ${next}`, "BFS", needsReverse ? "This road points away from 0, so count one reversal." : "This road already points toward 0.", {
              city, next, queue: [...queue], visited: [...visited].sort((a, b) => a - b), reversed: [...reversed], reversals: reversed.length
            });
          }
        }
        finish({ reversals: reversed.length, roadsToReverse: reversed });
        break;
      }
      case "399": {
        const graph = new Map();
        const addEdge = (from, to, ratio) => {
          if (!graph.has(from)) graph.set(from, []);
          graph.get(from).push([to, ratio]);
        };
        [["a", "b"], ["b", "c"]].forEach(([from, to], index) => {
          const ratio = [2, 3][index];
          addEdge(from, to, ratio);
          addEdge(to, from, 1 / ratio);
        });
        const visited = new Set();
        const path = [];
        const search = (current, target, product) => {
          if (current === target) return product;
          visited.add(current);
          path.push(current);
          for (const [next, weight] of graph.get(current) || []) {
            if (!visited.has(next)) {
              const found = search(next, target, product * weight);
              if (found !== null) return found;
            }
          }
          path.pop();
          return null;
        };
        scanStart("Store each equation in both directions: a/b = 2 also means b/a = 1/2.", {
          graph: [...graph.entries()], query: "a / c", path: [], product: 1
        });
        const ratio = search("a", "c", 1);
        add("Follow the query path", "DFS", "Multiply edge ratios along a → b → c.", {
          query: "a / c", path: ["a", "b", "c"], edgeRatios: [2, 3], product: ratio
        });
        finish({ query: "a / c", ratio });
        break;
      }
      case "1926": {
        const parsedMaze = array("maze");
        const maze = parsedMaze.length ? parsedMaze.map(row => [...row]) : [["+", "+", "+"], [".", ".", "."], ["+", "+", "+"]];
        const parsedEntrance = array("entrance");
        const entrance = parsedEntrance.length === 2 ? parsedEntrance : [1, 0];
        const queue = [[entrance[0], entrance[1], 0]];
        const visited = new Set([entrance.join(",")]);
        scanStart("Run breadth-first search from the entrance through open cells. The first border cell reached is the nearest exit.", {
          maze, entrance, queue: [[...entrance, 0]], visited: [entrance]
        });
        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        let distance = -1;
        while (queue.length && distance < 0) {
          const [row, column, stepsTaken] = queue.shift();
          for (const [dr, dc] of directions) {
            const nr = row + dr;
            const nc = column + dc;
            if (nr < 0 || nc < 0 || nr >= maze.length || nc >= maze[0].length || maze[nr][nc] !== "." || visited.has(`${nr},${nc}`)) continue;
            visited.add(`${nr},${nc}`);
            if (nr === 0 || nc === 0 || nr === maze.length - 1 || nc === maze[0].length - 1) {
              distance = stepsTaken + 1;
              add("Reach an exit cell", "EXIT", `The exit at [${nr}, ${nc}] is ${distance} step(s) from the entrance.`, {
                current: [nr, nc], distance, queue: queue.map(([r, c, d]) => [r, c, d]), visited: [...visited].map(cell => cell.split(",").map(Number))
              });
              break;
            }
            queue.push([nr, nc, stepsTaken + 1]);
          }
          if (distance < 0) add(`Expand cell [${row}, ${column}]`, "BFS", "Add unvisited open neighbors to the queue.", {
            current: [row, column], distance: stepsTaken, queue: queue.map(([r, c, d]) => [r, c, d]), visited: [...visited].map(cell => cell.split(",").map(Number))
          });
        }
        finish({ shortestExitDistance: distance });
        break;
      }
      case "994": {
        const grid = array("grid").map(row => [...row]);
        const queue = [];
        let fresh = 0;
        grid.forEach((row, r) => row.forEach((cell, c) => {
          if (cell === 2) queue.push([r, c, 0]);
          if (cell === 1) fresh++;
        }));
        scanStart("Put every initially rotten orange in the queue. Each BFS layer is one minute.", {
          grid, rottenQueue: queue.map(([r, c]) => [r, c]), freshRemaining: fresh, minutes: 0
        });
        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        let minutes = 0;
        while (queue.length) {
          const [r, c, time] = queue.shift();
          minutes = Math.max(minutes, time);
          for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;
            if (!grid[nr] || grid[nr][nc] !== 1) continue;
            grid[nr][nc] = 2;
            fresh--;
            queue.push([nr, nc, time + 1]);
          }
          add(`Spread from [${r}, ${c}]`, "BFS / MINUTE", `Adjacent fresh oranges become rotten after ${time + 1} minute(s).`, {
            current: [r, c], minute: time, grid: grid.map(row => [...row]), queue: queue.map(([qr, qc, qt]) => [qr, qc, qt]), freshRemaining: fresh
          });
        }
        finish({ minutes: fresh === 0 ? minutes : -1, freshRemaining: fresh, grid });
        break;
      }
      case "215": {
        const nums = array("nums");
        const k = numeric("k", 1);
        const sorted = nums.slice().sort((a, b) => b - a);
        scanStart(`Keep the largest values in descending order; the kth value is position ${k}.`, { nums, k, candidates: [] });
        const candidates = [];
        sorted.forEach((current, index) => {
          candidates.push(current);
          add(`Select rank ${index + 1}`, "TOP K", `Keep ${current} in descending order.`, { sortedCandidates: [...candidates], kthSoFar: candidates[k - 1] ?? "not selected" });
        });
        finish({ descending: candidates, kthLargest: candidates[k - 1] });
        break;
      }
      case "2336": {
        const addedBack = new Set();
        let next = 1;
        const popped = [];
        scanStart("Track the next untouched positive integer and any smaller values returned with addBack.", {
          nextUnused: next, addedBack: [], popped
        });
        const operations = Array.from(problem.input.matchAll(/(addBack|popSmallest)\((\d*)\)/g), match => ({
          name: match[1], value: match[2] ? Number(match[2]) : null
        }));
        operations.forEach(operation => {
          if (operation.name === "addBack") {
            if (operation.value < next) addedBack.add(operation.value);
          } else {
            const smallestAdded = addedBack.size ? Math.min(...addedBack) : Infinity;
            const result = smallestAdded < next ? smallestAdded : next++;
            addedBack.delete(result);
            popped.push(result);
          }
          add(operation.name === "addBack" ? `Add ${operation.value} back` : "Pop the smallest value", "SET / POINTER", "Update the returned-value set or advance the untouched-number pointer.", {
            nextUnused: next, addedBack: [...addedBack].sort((a, b) => a - b), popped: [...popped]
          });
        });
        finish({ popped, nextUnused: next, addedBack: [...addedBack] });
        break;
      }
      case "2542": {
        const nums1 = array("nums1");
        const nums2 = array("nums2");
        const k = numeric("k", 1);
        const pairs = nums1.map((first, index) => [nums2[index], first]).sort((a, b) => b[0] - a[0]);
        const minHeap = [];
        let sum = 0;
        let best = 0;
        scanStart("Sort pairs by nums2 descending. Keep up to k nums1 values in a min-heap; score = sum × current minimum nums2.", {
          pairs, k, minHeap, sum, bestScore: best
        });
        pairs.forEach(([minimum, number], index) => {
          minHeap.push(number);
          minHeap.sort((a, b) => a - b);
          sum += number;
          if (minHeap.length > k) sum -= minHeap.shift();
          if (minHeap.length === k) best = Math.max(best, sum * minimum);
          add(`Consider pair ${index + 1}`, "HEAP", `Add nums1 value ${number}; use ${minimum} as the minimum nums2 in this candidate set.`, {
            pair: [number, minimum], minHeap: [...minHeap], sum, score: minHeap.length === k ? sum * minimum : 0, bestScore: best
          });
        });
        finish({ maximumScore: best });
        break;
      }
      case "2462": {
        const costs = array("costs");
        const k = numeric("k", 1);
        const candidates = numeric("candidates", 1);
        let left = 0;
        let right = costs.length - 1;
        const leftPool = [];
        const rightPool = [];
        while (leftPool.length < candidates && left <= right) leftPool.push(left++);
        while (rightPool.length < candidates && left <= right) rightPool.push(right--);
        let total = 0;
        const hired = [];
        scanStart("Keep candidate windows at both ends. Hire the cheaper available worker, then refill from that side.", {
          costs, leftCandidates: leftPool.map(index => [index, costs[index]]),
          rightCandidates: rightPool.map(index => [index, costs[index]]), nextLeft: left, nextRight: right, total
        });
        for (let round = 0; round < k; round++) {
          const leftIndex = leftPool.slice().sort((a, b) => costs[a] - costs[b] || a - b)[0];
          const rightIndex = rightPool.slice().sort((a, b) => costs[a] - costs[b] || a - b)[0];
          const takeLeft = rightIndex === undefined || (leftIndex !== undefined && costs[leftIndex] <= costs[rightIndex]);
          const pool = takeLeft ? leftPool : rightPool;
          const chosen = takeLeft ? leftIndex : rightIndex;
          if (chosen === undefined) break;
          pool.splice(pool.indexOf(chosen), 1);
          total += costs[chosen];
          hired.push([chosen, costs[chosen]]);
          if (takeLeft && left <= right) leftPool.push(left++);
          if (!takeLeft && left <= right) rightPool.push(right--);
          add(`Hire worker ${round + 1}`, "GREEDY / HEAP", `Choose index ${chosen} with cost ${costs[chosen]} from the ${takeLeft ? "left" : "right"} candidate window.`, {
            hired: [...hired], totalCost: total,
            leftCandidates: leftPool.map(index => [index, costs[index]]),
            rightCandidates: rightPool.map(index => [index, costs[index]])
          });
        }
        finish({ hired, totalCost: total });
        break;
      }
      case "374": {
        const n = numeric("n", 10);
        const hidden = numeric("hidden", 6);
        let low = 1;
        let high = n;
        scanStart("Binary search the inclusive range. The guess API tells whether the hidden number is higher or lower.", {
          low, high, hiddenNumber: hidden
        });
        while (low <= high) {
          const middle = Math.floor((low + high) / 2);
          const comparison = middle === hidden ? "correct" : middle < hidden ? "too low" : "too high";
          if (comparison === "correct") {
            add(`Guess ${middle}`, "GUESS", "The API reports that the guess is correct.", { low, high, middle, comparison });
            break;
          }
          if (middle < hidden) low = middle + 1;
          else high = middle - 1;
          add(`Guess ${middle}`, "GUESS", `The guess is ${comparison}; discard half the range.`, { low, high, middle, comparison });
        }
        finish({ pickedNumber: hidden });
        break;
      }
      case "2300": {
        const spells = array("spells");
        const potions = array("potions").slice().sort((a, b) => a - b);
        const success = numeric("success");
        const answers = [];
        scanStart("Sort potions. For each spell, binary-search the first potion that reaches the success product.", {
          spells, sortedPotions: potions, success, answers
        });
        spells.forEach((spell, spellIndex) => {
          let low = 0;
          let high = potions.length;
          while (low < high) {
            const mid = Math.floor((low + high) / 2);
            if (spell * potions[mid] >= success) high = mid;
            else low = mid + 1;
          }
          answers.push(potions.length - low);
          add(`Search for spell ${spell}`, "BINARY SEARCH", `The first successful potion is at sorted index ${low}; ${answers[spellIndex]} potion(s) work.`, {
            spell, success, firstValidIndex: low, sortedPotions: potions, successfulPairs: answers[spellIndex], answers: [...answers]
          });
        });
        finish({ successfulPairs: answers });
        break;
      }
      case "162": {
        const nums = array("nums");
        let low = 0;
        let high = nums.length - 1;
        scanStart("Compare the middle value with its right neighbor. The rising side contains a peak.", { nums, low, high });
        while (low < high) {
          const mid = Math.floor((low + high) / 2);
          if (nums[mid] > nums[mid + 1]) high = mid;
          else low = mid + 1;
          add(`Inspect middle index ${mid}`, "BINARY SEARCH", `The slope points ${nums[mid] > nums[mid + 1] ? "left/down, keep the left half" : "right/up, keep the right half"}.`, {
            low, high, middle: mid, middleValue: nums[mid], nextValue: nums[mid + 1], remainingRange: nums.slice(low, high + 1)
          });
        }
        finish({ peakIndex: low, peakValue: nums[low] });
        break;
      }
      case "875": {
        const piles = array("piles");
        const hours = numeric("h");
        let low = 1;
        let high = Math.max(...piles);
        scanStart("Binary-search eating speed. For each speed, sum ceil(pile / speed) hours.", { piles, hours, low, high });
        while (low < high) {
          const speed = Math.floor((low + high) / 2);
          const needed = piles.reduce((sum, pile) => sum + Math.ceil(pile / speed), 0);
          if (needed <= hours) high = speed;
          else low = speed + 1;
          add(`Try speed ${speed}`, "BINARY SEARCH", `This speed needs ${needed} hours, against the limit ${hours}.`, {
            speed, hoursNeeded: needed, hoursLimit: hours, low, high
          });
        }
        finish({ minimumSpeed: low, piles, hours });
        break;
      }
      case "17": {
        const digits = text("digits");
        const letters = { "2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz" };
        let combinations = [""];
        scanStart("Start with an empty prefix. For each digit, append each letter mapped to that digit.", { digits, combinations });
        Array.from(digits).forEach((digit, index) => {
          combinations = combinations.flatMap(prefix => Array.from(letters[digit] || "", character => prefix + character));
          add(`Expand digit ${digit}`, "COMBINATIONS", `Append ${letters[digit] || "no letters"} to each existing prefix.`, {
            digit, position: index, combinations: [...combinations]
          });
        });
        finish({ combinations });
        break;
      }
      case "216": {
        const k = numeric("k");
        const target = numeric("n");
        const combinations = [];
        const chosen = [];
        const search = (start, remaining) => {
          if (chosen.length === k) {
            if (remaining === 0) combinations.push([...chosen]);
            add("Check a complete choice", "BACKTRACK", `Remaining total is ${remaining}; ${remaining === 0 ? "save it" : "discard it"}.`, {
              chosen: [...chosen], remaining, combinations: [...combinations]
            });
            return;
          }
          for (let number = start; number <= 9; number++) {
            if (number > remaining) break;
            chosen.push(number);
            add(`Choose ${number}`, "CHOOSE", `Add ${number}; remaining target becomes ${remaining - number}.`, { chosen: [...chosen], remaining: remaining - number });
            search(number + 1, remaining - number);
            chosen.pop();
            add(`Backtrack from ${number}`, "UNDO", "Remove the last choice and try the next number.", { chosen: [...chosen], remaining });
          }
        };
        scanStart(`Choose ${k} distinct numbers from 1–9 that add to ${target}.`, { k, target, chosen, combinations });
        search(1, target);
        finish({ combinations });
        break;
      }
      case "1137": {
        const n = numeric("n");
        const sequence = [0, 1, 1];
        scanStart("Start with T0 = 0, T1 = 1, T2 = 1. Each next value is the previous three added together.", { sequence: sequence.slice(0, Math.min(3, n + 1)), nextIndex: 3 });
        for (let i = 3; i <= n; i++) {
          sequence[i] = sequence[i - 1] + sequence[i - 2] + sequence[i - 3];
          add(`Compute T${i}`, "DYNAMIC PROGRAMMING", `${sequence[i - 1]} + ${sequence[i - 2]} + ${sequence[i - 3]} = ${sequence[i]}.`, { sequence: sequence.slice(0, i + 1), index: i, value: sequence[i] });
        }
        finish({ sequence: sequence.slice(0, n + 1), tribonacci: sequence[n] });
        break;
      }
      case "746": {
        const cost = array("cost");
        const dp = Array(cost.length + 1).fill(0);
        scanStart("You may start on step 0 or 1 for free. For each later step, choose the cheaper previous landing.", { cost, dp: [0, 0] });
        for (let i = 2; i <= cost.length; i++) {
          dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
          add(`Reach step ${i}`, "DP", `min(${dp[i - 1]} + ${cost[i - 1]}, ${dp[i - 2]} + ${cost[i - 2]}) = ${dp[i]}.`, {
            step: i, oneStepCost: dp[i - 1] + cost[i - 1], twoStepCost: dp[i - 2] + cost[i - 2], dp: dp.slice(0, i + 1)
          });
        }
        finish({ dp, minimumCost: dp[cost.length] });
        break;
      }
      case "198": {
        const nums = array("nums");
        let twoBack = 0;
        let oneBack = 0;
        scanStart("At each house, compare skipping it with robbing it plus the best amount from two houses back.", { nums, twoBack, oneBack });
        nums.forEach((money, index) => {
          const best = Math.max(oneBack, twoBack + money);
          twoBack = oneBack;
          oneBack = best;
          add(`Decide at house ${index}`, "DP", `Skip = previous best; rob = ${twoBack} + ${money}; keep ${best}.`, {
            index, money, bestIfSkip: twoBack, bestIfRob: twoBack + money, twoBack, bestThroughHere: oneBack
          });
        });
        finish({ maximumMoney: oneBack });
        break;
      }
      case "790": {
        const n = numeric("n");
        const dp = [1, 1, 2];
        scanStart("For this tiling recurrence, dp[n] = 2 × dp[n−1] + dp[n−3].", { n, dp: dp.slice(0, Math.min(n + 1, 3)) });
        for (let i = 3; i <= n; i++) {
          dp[i] = (2 * dp[i - 1] + dp[i - 3]) % 1000000007;
          add(`Fill dp[${i}]`, "DP", `2 × ${dp[i - 1]} + ${dp[i - 3]} = ${dp[i]}.`, { index: i, dp: dp.slice(0, i + 1) });
        }
        finish({ dp: dp.slice(0, n + 1), tilings: dp[n] });
        break;
      }
      case "62": {
        const m = numeric("m");
        const n = numeric("n");
        const dp = Array(m).fill(0).map(() => Array(n).fill(1));
        scanStart("The first row and column have one path. Every other cell is paths from above plus paths from the left.", { rows: m, columns: n, dp: dp.map(row => [...row]) });
        for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) {
          dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
          add(`Fill cell [${r}, ${c}]`, "DP GRID", `${dp[r - 1][c]} from above + ${dp[r][c - 1]} from left = ${dp[r][c]}.`, {
            cell: [r, c], fromAbove: dp[r - 1][c], fromLeft: dp[r][c - 1], dp: dp.map(row => [...row])
          });
        }
        finish({ dp, paths: dp[m - 1][n - 1] });
        break;
      }
      case "1143": {
        const first = text("text1");
        const second = text("text2");
        const dp = Array(first.length + 1).fill(0).map(() => Array(second.length + 1).fill(0));
        scanStart("Build a prefix table. Matching characters extend the diagonal; otherwise keep the larger neighbor.", { text1: first, text2: second, dp: dp.map(row => [...row]) });
        for (let i = 1; i <= first.length; i++) {
          for (let j = 1; j <= second.length; j++) {
            dp[i][j] = first[i - 1] === second[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
          }
          add(`Fill row for '${first[i - 1]}'`, "DP TABLE", "Compare this character with every prefix of text2.", {
            character: first[i - 1], row: dp[i], text2: second, longestSoFar: dp[i][second.length]
          });
        }
        finish({ dp, longestCommonSubsequence: dp[first.length][second.length] });
        break;
      }
      case "714": {
        const prices = array("prices");
        const fee = numeric("fee");
        let cash = 0;
        let hold = -prices[0];
        scanStart("Track cash when not holding stock and hold when holding one. Buying and selling pay the fee once.", { prices, fee, cash, hold });
        prices.slice(1).forEach((price, offset) => {
          const previousCash = cash;
          const previousHold = hold;
          cash = Math.max(previousCash, previousHold + price - fee);
          hold = Math.max(previousHold, previousCash - price);
          add(`Process price ${price}`, "DP / STOCK", "Choose whether to keep cash or sell; choose whether to keep the share or buy.", {
            day: offset + 1, price, cash, hold, previousCash, previousHold
          });
        });
        finish({ maximumProfit: cash, cash, hold });
        break;
      }
      case "72": {
        const word1 = text("word1");
        const word2 = text("word2");
        const dp = Array(word1.length + 1).fill(0).map(() => Array(word2.length + 1).fill(0));
        for (let i = 0; i <= word1.length; i++) dp[i][0] = i;
        for (let j = 0; j <= word2.length; j++) dp[0][j] = j;
        scanStart("Each cell is the edit distance between prefixes. Initialize empty-prefix costs, then fill rows.", {
          word1, word2, dp: dp.map(row => [...row])
        });
        for (let i = 1; i <= word1.length; i++) {
          for (let j = 1; j <= word2.length; j++) {
            dp[i][j] = word1[i - 1] === word2[j - 1]
              ? dp[i - 1][j - 1]
              : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
          }
          add(`Fill row for '${word1[i - 1]}'`, "EDIT DP", "A mismatch chooses the cheapest insert, delete, or replace operation.", {
            character: word1[i - 1], row: dp[i], word2, editDistanceSoFar: dp[i][word2.length]
          });
        }
        finish({ dp, minimumEdits: dp[word1.length][word2.length] });
        break;
      }
      case "338": {
        const n = numeric("n");
        const bits = Array(n + 1).fill(0);
        scanStart("Use the number with its last bit removed: bits[i] = bits[i >> 1] + (i & 1).", { n, bits: [0] });
        for (let i = 1; i <= n; i++) {
          bits[i] = bits[i >> 1] + (i & 1);
          add(`Count bits in ${i}`, "BIT DP", `${i} >> 1 is ${i >> 1}; low bit is ${i & 1}.`, { number: i, binary: i.toString(2), bitsInHalf: bits[i >> 1], lowBit: i & 1, counts: bits.slice(0, i + 1) });
        }
        finish({ bitCounts: bits });
        break;
      }
      case "136": {
        const nums = array("nums");
        let xor = 0;
        scanStart("XOR cancels equal pairs because x ^ x = 0; the single value remains.", { nums, xor });
        nums.forEach((current, index) => {
          xor ^= current;
          add(`XOR nums[${index}]`, "XOR", `Running result becomes ${xor}.`, { index, current, xor, processed: nums.slice(0, index + 1) });
        });
        finish({ singleNumber: xor });
        break;
      }
      case "1318": {
        const a = numeric("a");
        const b = numeric("b");
        const c = numeric("c");
        let flips = 0;
        scanStart("At each bit, compare a | b with c. If c needs 1, at least one input bit must become 1; if c is 0, every input 1 must be cleared.", {
          a, b, c, binaryA: a.toString(2), binaryB: b.toString(2), binaryC: c.toString(2), flips
        });
        for (let bit = 0; bit < 32; bit++) {
          const bitA = (a >> bit) & 1;
          const bitB = (b >> bit) & 1;
          const bitC = (c >> bit) & 1;
          const needed = bitC ? (bitA | bitB ? 0 : 1) : bitA + bitB;
          flips += needed;
          if (bitA || bitB || bitC) add(`Check bit ${bit}`, "BIT", `Inputs are ${bitA}, ${bitB}; target is ${bitC}; flips needed here: ${needed}.`, {
            bit, bitA, bitB, bitC, flipsSoFar: flips
          });
        }
        finish({ minimumFlips: flips });
        break;
      }
      case "208": {
        const inserted = [];
        const searchWord = "apple";
        const prefix = "app";
        const trie = {};
        scanStart("A trie stores words one character at a time; each branch is a shared prefix.", { inserted, trie: "empty" });
        for (let i = 0; i < searchWord.length; i++) {
          inserted.push(searchWord[i]);
          add(`Insert '${searchWord.slice(0, i + 1)}'`, "TRIE", `Create or follow the '${searchWord[i]}' edge at this depth.`, {
            word: searchWord, depth: i + 1, prefix: searchWord.slice(0, i + 1), path: inserted.join("")
          });
        }
        add("Search for apple", "SEARCH", "Every character edge exists and the final node marks a complete word.", {
          word: searchWord, pathFound: true, isWord: true, result: true
        });
        add("Check prefix app", "PREFIX", "The path exists; a prefix does not need to end at a complete word.", {
          prefix, pathFound: true, result: true
        });
        finish({ searchApple: true, startsWithApp: true });
        break;
      }
      case "1268": {
        const products = array("products").slice().sort();
        const searchWord = text("searchWord");
        const suggestions = [];
        scanStart("Sort products once. Extend the search prefix one character at a time and take the first three matches.", {
          products, searchWord, suggestions
        });
        for (let i = 1; i <= searchWord.length; i++) {
          const prefix = searchWord.slice(0, i);
          const matches = products.filter(product => product.startsWith(prefix)).slice(0, 3);
          suggestions.push(matches);
          add(`Search prefix "${prefix}"`, "TRIE / PREFIX", `${matches.length} suggestion(s) match this prefix.`, {
            prefix, matchingProducts: products.filter(product => product.startsWith(prefix)), topSuggestions: matches, suggestions: [...suggestions]
          });
        }
        finish({ suggestions });
        break;
      }
      case "435":
      case "452": {
        const intervals = array(problem.number === "435" ? "intervals" : "points").map(interval => [...interval]).sort((a, b) => a[1] - b[1]);
        const selected = [];
        let end = -Infinity;
        let removed = 0;
        scanStart(problem.number === "435"
          ? "Sort by end time. Keep a non-overlapping interval; remove one that starts before the last kept end."
          : "Sort by end coordinate. Shoot an arrow at the first interval's end; it covers every overlapping interval.", {
            sortedIntervals: intervals, selected, end, removed
          });
        intervals.forEach((interval, index) => {
          if (problem.number === "435") {
            if (interval[0] >= end) { selected.push(interval); end = interval[1]; }
            else removed++;
          } else if (index === 0 || interval[0] > end) {
            selected.push(interval);
            end = interval[1];
          }
          add(`Consider interval [${interval[0]}, ${interval[1]}]`, problem.number === "435" ? "GREEDY" : "ARROW", problem.number === "435"
            ? (selected.includes(interval) ? "It does not overlap the last kept interval." : "It overlaps, so remove this interval.")
            : (selected.includes(interval) ? `Place an arrow at ${end}.` : `The existing arrow at ${end} also covers it.`), {
            current: interval, selected: [...selected], end, removed, arrows: selected.length
          });
        });
        finish(problem.number === "435"
          ? { removed, kept: selected }
          : { arrows: selected.length, arrowPositions: selected.map(interval => interval[1]) });
        break;
      }
      case "739": {
        const temperatures = array("temperatures");
        const answer = Array(temperatures.length).fill(0);
        const stack = [];
        scanStart("Keep unresolved day indices in a decreasing-temperature stack. A warmer day resolves earlier days.", {
          temperatures, answer, stack
        });
        temperatures.forEach((temperature, day) => {
          while (stack.length && temperatures[stack[stack.length - 1]] < temperature) {
            const previous = stack.pop();
            answer[previous] = day - previous;
            add(`Resolve day ${previous}`, "MONOTONIC STACK", `${temperature}° is warmer than ${temperatures[previous]}°; wait ${day - previous} day(s).`, {
              day, temperature, resolvedDay: previous, wait: answer[previous], stack: [...stack], answer: [...answer]
            });
          }
          stack.push(day);
          add(`Push day ${day}`, "STACK", `Day ${day} is still waiting for a warmer temperature.`, {
            day, temperature, stack: [...stack], unresolvedTemperatures: stack.map(index => temperatures[index]), answer: [...answer]
          });
        });
        finish({ answer, unresolvedDays: stack });
        break;
      }
      case "901": {
        const prices = array("prices");
        const stack = [];
        const spans = [];
        scanStart("For each price, pop previous prices that are less than or equal to it and add their spans.", {
          prices, stack, spans
        });
        prices.forEach((price, day) => {
          let span = 1;
          while (stack.length && stack[stack.length - 1][0] <= price) span += stack.pop()[1];
          stack.push([price, span]);
          spans.push(span);
          add(`Process price ${price}`, "MONOTONIC STACK", `Combine consecutive earlier prices no greater than ${price}; today's span is ${span}.`, {
            day, price, poppedAndCombinedSpan: span - 1, stack: stack.map(pair => [...pair]), spans: [...spans]
          });
        });
        finish({ spans, stack });
        break;
      }
      default:
        return null;
    }
    return steps;
  };
  const labBuildSteps = () => {
    labStopAuto();
    if (!labCurrentProblem) return;
    if (labCurrentProblem.number !== "1768") {
      const detailedSteps = labBuildDetailedSteps(labCurrentProblem);
      if (!detailedSteps || !detailedSteps.length) {
        throw new Error(`Missing detailed visualizer trace for problem ${labCurrentProblem.number}.`);
      }
      labSteps = detailedSteps;
      labStepIndex = 0;
      labRender();
      return;
    }
    const word1 = labWord1Input.value;
    const word2 = labWord2Input.value;
    let result = "";
    labSteps = Array.from({ length: Math.max(word1.length, word2.length) }, (_, index) => {
      const resultStart = result.length;
      const word1Character = index < word1.length ? word1[index] : null;
      const word2Character = index < word2.length ? word2[index] : null;
      if (word1Character !== null) result += word1Character;
      if (word2Character !== null) result += word2Character;
      return { index, word1Character, word2Character, resultStart, result };
    });
    labStepIndex = 0;
    labRender();
  };
  const labSetExample = index => {
    const example = labCurrentProblem.examples[index];
    if (!example) throw new RangeError(`Unknown example ${index + 1} for problem ${labCurrentProblem.number}.`);
    labCurrentProblem.exampleIndex = index;
    labCurrentProblem.input = example.input;
    labCurrentProblem.output = example.output;
    labPanel.querySelectorAll("#labExamplePicker button").forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    if (labCurrentProblem.number === "1768") {
      labWord1Input.value = labReadStringArgument(example.input, "word1");
      labWord2Input.value = labReadStringArgument(example.input, "word2");
    }
    labBuildSteps();
  };
  const labStartAuto = () => {
    labStopAuto();
    if (labSteps.length < 2) return;
    if (labStepIndex === labSteps.length - 1) labStepIndex = 0;
    labRender();
    labAutoButton.textContent = "❚❚ Pause";
    labTimer = setInterval(() => {
      if (labStepIndex >= labSteps.length - 1) {
        labStopAuto();
        return;
      }
      labStepIndex++;
      labRender();
      labAutoButton.textContent = "❚❚ Pause";
    }, 1000 / Number(labSpeedInput.value));
  };
  const labClose = () => {
    labStopAuto();
    labPanel.classList.remove("open");
    labPanel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = labPreviousBodyOverflow;
    if (labReturnFocus) labReturnFocus.focus();
  };
  const labOpen = (row, trigger) => {
    labReturnFocus = trigger;
    labPreviousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    labPanel.querySelectorAll("[data-lab-tab]").forEach(tab => {
      tab.setAttribute("aria-selected", String(tab.dataset.labTab === "visualizer"));
    });
    labPanel.querySelectorAll("[data-lab-panel]").forEach(panel => {
      panel.hidden = panel.dataset.labPanel !== "visualizer";
    });
    labPanel.classList.add("open");
    labPanel.setAttribute("aria-hidden", "false");
    labSelectProblem(row);
    labPanel.querySelector(".lab-close").focus();
  };
  const labProblemList = labPanel.querySelector("#labProblemList");
  labRows.forEach((row, index) => {
    const number = row.querySelector(".num").textContent.trim();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lab-side-problem";
    button.dataset.problemNumber = number;
    button.dataset.searchText = `${number} ${labTitleFor(row)} ${row.querySelector(".pattern").textContent}`.toLowerCase();
    button.append(document.createTextNode(`${index + 1}. ${labTitleFor(row)}`));
    const idLabel = document.createElement("small");
    idLabel.textContent = `(LC ${number})`;
    button.appendChild(idLabel);
    button.addEventListener("click", () => {
      labPanel.querySelectorAll("[data-lab-tab]").forEach(tab => {
        tab.setAttribute("aria-selected", String(tab.dataset.labTab === "visualizer"));
      });
      labPanel.querySelectorAll("[data-lab-panel]").forEach(panel => {
        panel.hidden = panel.dataset.labPanel !== "visualizer";
      });
      labSelectProblem(row);
    });
    labProblemList.appendChild(button);
  });
  labPanel.querySelector(".lab-close").addEventListener("click", labClose);
  labPanel.querySelector("#labProblemSearch").addEventListener("input", event => {
    const query = event.currentTarget.value.trim().toLowerCase();
    const numericQuery = /^\d+$/.test(query);
    labPanel.querySelectorAll(".lab-side-problem").forEach(button => {
      button.hidden = query.length > 0 && (numericQuery
        ? button.dataset.problemNumber !== query
        : !button.dataset.searchText.includes(query));
    });
  });
  labPanel.addEventListener("click", event => {
    if (event.target === labPanel) labClose();
  });
  labPanel.addEventListener("keydown", event => {
    if (event.key === "Escape") labClose();
  });
  labPanel.querySelectorAll("[data-lab-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      labPanel.querySelectorAll("[data-lab-tab]").forEach(item => {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
      });
      labPanel.querySelectorAll("[data-lab-panel]").forEach(panel => {
        panel.hidden = panel.dataset.labPanel !== tab.dataset.labTab;
      });
    });
  });
  labWord1Input.addEventListener("input", labBuildSteps);
  labWord2Input.addEventListener("input", labBuildSteps);
  labPanel.querySelector("#labPrev").addEventListener("click", () => {
    labStopAuto();
    if (labStepIndex > 0) labStepIndex--;
    labRender();
  });
  labPanel.querySelector("#labNext").addEventListener("click", () => {
    labStopAuto();
    if (labStepIndex < labSteps.length - 1) labStepIndex++;
    labRender();
  });
  labAutoButton.addEventListener("click", () => {
    if (labTimer !== null) labStopAuto();
    else labStartAuto();
  });
  labPanel.querySelector("#labReset").addEventListener("click", labBuildSteps);
  labSpeedInput.addEventListener("input", () => {
    labPanel.querySelector("#labSpeedValue").textContent = `${labSpeedInput.value}×`;
    if (labTimer !== null) labStartAuto();
  });
  if (labRows.length) labSelectProblem(labRows[0]);

  const close = () => {
    modal.classList.remove("open");
    modal.classList.remove("full-view");
    modal.setAttribute("aria-hidden", "true");
    const fullViewButton = card.querySelector(".modal-full-view");
    fullViewButton.setAttribute("aria-pressed", "false");
    fullViewButton.setAttribute("aria-label", "Open full view");
    fullViewButton.title = "Open full view";
  };
  card.querySelector(".modal-close").addEventListener("click", close);
  card.querySelector(".modal-full-view").addEventListener("click", event => {
    const button = event.currentTarget;
    const expanded = !modal.classList.contains("full-view");
    modal.classList.toggle("full-view", expanded);
    button.setAttribute("aria-pressed", String(expanded));
    button.setAttribute("aria-label", expanded ? "Exit full view" : "Open full view");
    button.title = expanded ? "Exit full view" : "Open full view";
  });
  modal.addEventListener("click", event => { if (event.target === modal) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
  let activeNumber = "";
  let activeIdea = "";
  let activeCodeApproach = "brute";
  let activeCodeLanguage = "js";
  const renderCode = () => {
    const answer = solutions[activeNumber];
    const selected = activeCodeApproach === "best"
      ? answer
      : approachCode[activeNumber] && approachCode[activeNumber][activeCodeApproach];
    card.querySelector("#v2Js").textContent = withCodeComments((selected && selected.js) ||
      `// ${activeCodeApproach} JavaScript example is not available for this problem yet.\n// Core idea: ${activeIdea}`, activeNumber);
    card.querySelector("#v2Java").textContent = withCodeComments((selected && selected.java) ||
      `// ${activeCodeApproach} Java example is not available for this problem yet.\n// Core idea: ${activeIdea}`, activeNumber);
    card.querySelector("#v4CodeNote").textContent = selected && selected.js && selected.java
      ? "Complete JavaScript and Java code for this approach."
      : "This approach does not have a separate implementation here. Choose Best for the complete solution.";
    card.querySelectorAll(".v2-code-panel").forEach(panel => {
      panel.hidden = panel.dataset.panel !== activeCodeLanguage;
    });
  };
  card.querySelectorAll(".v4-code-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      activeCodeApproach = tab.dataset.approach;
      card.querySelectorAll(".v4-code-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      renderCode();
    });
  });
  card.querySelector(".v4-telugu-code").addEventListener("click", () => {
    card.querySelector('.v4-tab[data-view="code"]').click();
  });
  card.querySelectorAll(".v4-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      card.querySelectorAll(".v4-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".v4-panel").forEach(panel => {
        panel.hidden = panel.dataset.viewPanel !== tab.dataset.view;
      });
    });
  });
  card.querySelectorAll(".v2-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      activeCodeLanguage = tab.dataset.tab;
      card.querySelectorAll(".v2-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".v2-code-panel").forEach(panel => {
        panel.hidden = panel.dataset.panel !== tab.dataset.tab;
      });
      renderCode();
    });
  });

  card.addEventListener("click", async event => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const code = card.querySelector(`#${button.dataset.copy}`).textContent;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied";
      setTimeout(() => { button.textContent = button.dataset.copy === "v2Js" ? "Copy JavaScript" : "Copy Java"; }, 1200);
    } catch (error) {
      button.textContent = "Copy unavailable";
    }
  });

  document.querySelectorAll(".view-btn").forEach(button => {
    const freshButton = button.cloneNode(true);
    button.replaceWith(freshButton);
    freshButton.addEventListener("click", () => {
      const row = freshButton.closest("tr");
      const number = row.querySelector(".num").textContent.trim();
      const title = row.querySelector(".problem a").textContent.replace(/[↗â†—].*$/, "").trim();
      const idea = row.querySelector(".idea").textContent.trim();
      const answer = solutions[number];
      const hasAlternativeCode = Boolean(approachCode[number]);
      activeNumber = number;
      activeIdea = idea;
      activeCodeApproach = hasAlternativeCode ? "brute" : "best";
      activeCodeLanguage = "js";
      const approaches = approachDetails[number] || genericApproaches(row.querySelector(".pattern").textContent.trim());
      const guide = guides[number] || {
        recognize: `Look for the ${row.querySelector(".pattern").textContent.trim()} pattern.`,
        rule: idea,
        cost: "Check the problem constraints to confirm time and space requirements.",
        steps: [
          `Restate the task: ${idea}`,
          `Name the pattern: ${row.querySelector(".pattern").textContent.trim()}.`,
          `Trace the sample input one item or decision at a time.`,
          `Check that your final value matches the sample output, then test an edge case.`
        ]
      };
      const beginner = beginnerGuides[number] || {};
      const pattern = row.querySelector(".pattern").textContent.trim();
      const concepts = problemConcepts[number] || conceptsForPattern(pattern, idea);
      card.querySelector("#v5ConceptNote").textContent = problemConcepts[number]
        ? "Problem-specific concept notes."
        : "Pattern-based guidance for this problem; confirm the exact data structure and steps against the problem statement.";
      card.querySelector("#v5Concepts").textContent = concepts.concepts;
      card.querySelector("#v5DataStructure").textContent = concepts.structure;
      card.querySelector("#v5DataStructureWhy").textContent = concepts.explanation;
      card.querySelector("#v5AlgorithmConcept").textContent = concepts.algorithm;
      const algorithm = algorithmPlanFor(number, title, pattern, idea);
      card.querySelector("#v5AlgorithmNote").textContent =
        "Problem-specific steps tuned to this solution. Follow the decision branches and repeat cue.";
      card.querySelector("#v5Time").textContent = bestComplexities[number].time;
      card.querySelector("#v5Space").textContent = bestComplexities[number].space;
      ["Start", "Setup", "Question", "Yes", "Update", "No", "Result"].forEach(step => {
        card.querySelector(`#v5${step}`).textContent = algorithm[step.toLowerCase()];
      });
      card.querySelector("#v5YesLabel").textContent = algorithm.yesLabel || "YES · CONTINUE";
      card.querySelector("#v5NoLabel").textContent = algorithm.noLabel || "NO · FINISH";
      card.querySelector("#v5Repeat").textContent = algorithm.repeat || "↻ Repeat the check";
      const exampleInput = row.querySelector(".example code")?.textContent.trim() || "See problem statement";
      const exampleOutput = row.querySelector(".output code")?.textContent.trim() || "See problem statement";
      renderAlgorithmDetails(card, number, exampleInput, exampleOutput);
      card.querySelector("#v2Title").textContent = `${number} — ${title}`;
      card.querySelector("#v2Meta").textContent = row.querySelector(".pattern").textContent.trim();
      card.querySelector("#v2Remember").textContent = answer && answer.remember
        ? answer.remember
        : `Recall the pattern: ${row.querySelector(".pattern").textContent.trim()}. ${idea}`;
      card.querySelector("#v2Idea").textContent = `Core idea: ${idea}`;
      card.querySelector("#v3Why").textContent = beginner.why || `This problem is practice for the ${pattern} pattern. ${patternWhy[pattern] || "Learning this pattern gives you a reusable way to approach similar problems."}`;
      card.querySelector("#v3Analogy").textContent = beginner.analogy || `Think of the input as real objects and the ${pattern} pattern as the simple rule you apply to them.`;
      card.querySelector("#v3PlainIdea").textContent = idea;
      card.querySelector("#v3Memory").textContent = answer && answer.remember
        ? answer.remember
        : `Say the pattern out loud: "${pattern}". Then explain how it turns the input into the answer.`;
      card.querySelector("#v3Input").textContent = exampleInput;
      card.querySelector("#v3Output").textContent = exampleOutput;
      card.querySelector("#v3Walkthrough").textContent = beginner.walkthrough || `Use the rule "${idea}" to transform this input into the expected output. Trace one value or step at a time, then compare your result.`;
      const extraExample = card.querySelector("#v3ExtraExample");
      if (beginner.extraInput) {
        extraExample.innerHTML = "<h3>One more example</h3><p><strong>Input:</strong> <code></code></p><p><strong>Expected output:</strong> <code></code></p><p></p>";
        const codes = extraExample.querySelectorAll("code");
        codes[0].textContent = beginner.extraInput;
        codes[1].textContent = beginner.extraOutput;
        extraExample.querySelectorAll("p")[2].textContent = beginner.extraWalkthrough;
      } else {
        extraExample.textContent = "Tip: change one input value at a time and predict the result before running the solution.";
      }
      card.querySelector("#v2Recognize").textContent = guide.recognize;
      card.querySelector("#v2Rule").textContent = guide.rule;
      card.querySelector("#v2Cost").textContent = guide.cost;
      const steps = card.querySelector("#v2Steps");
      steps.replaceChildren(...guide.steps.map(step => {
        const item = document.createElement("li");
        item.textContent = step;
        return item;
      }));
      card.querySelector("#v2Js").textContent = answer
        ? answer.js
        : `// Complete JavaScript solution for this problem is not included in this v4 build yet.\n// Core idea: ${idea}`;
      card.querySelector("#v2Java").textContent = answer
        ? answer.java
        : `// Complete Java solution for this problem is not included in this v4 build yet.\n// Core idea: ${idea}`;
      const approachContainer = card.querySelector("#v4Approaches");
      approachContainer.replaceChildren(...approaches.map(approach => {
        const section = document.createElement("article");
        section.className = "v4-approach";
        const heading = document.createElement("h3");
        heading.textContent = approach.name;
        const description = document.createElement("p");
        description.textContent = approach.idea;
        const metrics = document.createElement("div");
        metrics.className = "v4-complexity";
        [["Time complexity", approach.time], ["Space complexity", approach.space]].forEach(([label, value]) => {
          const item = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = label;
          const detail = document.createElement("span");
          detail.textContent = value;
          item.append(title, detail);
          metrics.appendChild(item);
        });
        const why = document.createElement("p");
        why.innerHTML = `<strong>Why this cost:</strong> `;
        why.append(document.createTextNode(approach.why));
        section.append(heading, description, metrics, why);
        return section;
      }));
      card.querySelector("#v4ComplexityNote").textContent = approachDetails[number]
        ? "These time and space estimates describe the approaches above. Space complexity includes helper storage and excludes the required output unless noted."
        : "For this problem, these are general approach patterns—not verified problem-specific solutions or exact Big-O proofs. Check the problem constraints and count the loops, recursion, and stored data in the chosen implementation.";
      const needsApproachReview = !approachDetails[number];
      card.querySelector("#v4ApproachScope").hidden = !needsApproachReview;
      card.querySelector("#v4ApproachScope").textContent =
        "General guidance only: these are three common strategy shapes, not verified solutions for this exact problem. Their Big-O ranges are examples, not exact complexity claims.";
      renderProblemDiagrams(card.querySelector("#dgExplanation"), number, "en");
      renderProblemDiagrams(card.querySelector("#dgTelugu"), number, "te");
      card.querySelector("#v4Telugu").textContent = teluguGuides[number] ||
        `ఈ సమస్యలో ఇచ్చిన ఇన్‌పుట్‌ను పరిశీలించి సరైన ఫలితాన్ని కనుక్కోవాలి. ముందుగా చిన్న ఉదాహరణను చేతితో చేసి, ప్రతి దశలో సమాధానం ఎలా మారుతుందో చూడండి.`;
      card.querySelector("#v4TeluguInput").textContent = exampleInput;
      card.querySelector("#v4TeluguOutput").textContent = exampleOutput;
      card.querySelector("#v4TeluguDryRun").textContent = teluguDryRuns[number] ||
        "ఇన్‌పుట్‌ను ఒక్కో దశగా పరిశీలించండి. ప్రతి దశలో నియమాన్ని వర్తింపజేసి, చివరి ఫలితాన్ని పై ఫలితంతో పోల్చండి.";
      const teluguExtra = card.querySelector("#v4TeluguExtra");
      if (beginner.extraInput) {
        teluguExtra.replaceChildren();
        teluguExtra.className = "v4-telugu-extra";
        const heading = document.createElement("h4");
        heading.textContent = "మరో చిన్న ఉదాహరణ";
        const input = document.createElement("p");
        input.textContent = `ఇన్‌పుట్: ${beginner.extraInput}`;
        const output = document.createElement("p");
        output.textContent = `ఫలితం: ${beginner.extraOutput}`;
        const explanation = document.createElement("p");
        explanation.textContent = teluguExtraDryRuns[number] || "ఈ ఉదాహరణను కూడా ఒక్కో దశగా చేసి, ప్రతి మార్పు తర్వాత ఫలితాన్ని గమనించండి.";
        teluguExtra.append(heading, input, output, explanation);
      } else {
        teluguExtra.replaceChildren();
        teluguExtra.className = "";
      }
      card.querySelector("#v4TeluguPattern").textContent = patternTelugu[pattern] ||
        "ఇచ్చిన డేటాను క్రమంగా పరిశీలించి, అవసరమైన సమాచారాన్ని గుర్తుంచుకుని సమాధానాన్ని తయారు చేయండి.";
      card.querySelector("#v4TeluguLogic").textContent = teluguLogic[number] || teluguGuides[number] ||
        "మొదట inputలోని విలువలను క్రమంగా చూడండి. అవసరమైన సమాచారాన్ని గుర్తుంచుకుని, నియమం సరిపడినప్పుడు సమాధానాన్ని నవీకరించండి.";
      const bestComplexity = approachDetails[number] && approachDetails[number][2];
      const knownComplexity = bestComplexities[number];
      const complexityReason = teluguComplexityWhy[number];
      card.querySelector("#v4TeluguTime").textContent = bestComplexity
        ? `సమయ సంక్లిష్టత (Time): ${bestComplexity.time}. ${complexityReason ? complexityReason[0] : ""}`
        : `సమయ సంక్లిష్టత (Time): ${knownComplexity.time}. ${complexityReason ? complexityReason[0] : ""}`;
      card.querySelector("#v4TeluguSpace").textContent = bestComplexity
        ? `స్థల సంక్లిష్టత (Space): ${bestComplexity.space}. ${complexityReason ? complexityReason[1] : ""}`
        : `స్థల సంక్లిష్టత (Space): ${knownComplexity.space}. ${complexityReason ? complexityReason[1] : ""}`;
      card.querySelector("#v4TeluguScope").hidden = Boolean(teluguGuides[number]);
      card.querySelector("#v4TeluguScope").textContent =
        "గమనిక: ఈ సమస్యకు ప్రత్యేక Telugu వివరణ ఇంకా లేదు; pattern ఆధారిత సాధారణ వివరణ చూపిస్తున్నాం.";
      card.querySelector("#v4TeluguMemory").textContent = teluguMemory[number] ||
        `గుర్తుంచుకునే విధానం: "${pattern}" పద్ధతిని గుర్తించండి. తర్వాత చిన్న ఉదాహరణను దశలవారీగా చేసి, ప్రతి దశలో సమాధానం ఎలా మారుతుందో చెప్పండి.`;
      activeCodeApproach = hasAlternativeCode ? "brute" : "best";
      activeCodeLanguage = "js";
      card.querySelectorAll(".v4-code-tab").forEach(tab => {
        const hidden = tab.dataset.approach !== "best" && !hasAlternativeCode;
        const active = tab.dataset.approach === activeCodeApproach;
        tab.hidden = hidden;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".v2-tab").forEach((tab, index) => {
        const active = index === 0;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      renderCode();
      card.querySelectorAll(".v4-tab").forEach((tab, index) => {
        const active = index === 0;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".v4-panel").forEach(panel => {
        panel.hidden = panel.dataset.viewPanel !== "explanation";
      });
      card.querySelectorAll("details").forEach((item, index) => { item.open = index === 0; });
      card.querySelectorAll(".v2-tab").forEach((tab, index) => {
        const active = index === 0;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".v2-code-panel").forEach(panel => { panel.hidden = panel.dataset.panel !== "js"; });
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelectorAll(".view-btn").forEach(viewButton => {
    const row = viewButton.closest("tr");
    const number = row.querySelector(".num").textContent.trim();
    const title = row.querySelector(".problem a").textContent.replace(/\s*↗\s*$/, "").trim();
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const labButton = document.createElement("button");
    labButton.type = "button";
    labButton.className = "lab-btn";
    labButton.textContent = "Lab";
    labButton.setAttribute("aria-label", `Open visualizer for ${title}`);
    labButton.title = `Open the Lab visualizer for ${title}`;
    viewButton.parentNode.insertBefore(actions, viewButton);
    actions.append(viewButton, labButton);
    labButton.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      labOpen(row, labButton);
    });
  });
})();

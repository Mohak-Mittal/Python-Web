---
title: "reverse()"
type: python-method
level: 2
topic: 9
tags: [reverse]
---

## 1. What is it?

**`reverse()` reverses the order of the items in the list, in place. It returns `None`.**

```python
x = [1, 2, 3]
x.reverse()
print(x)
```

Output:

```text
[3, 2, 1]
```

---

## 2. Why does it exist?

Reversing is common for display, processing from the end and some algorithms.

---

## 3. When should I use it?

Use `reverse()` to change the list. Use `reversed(x)` for a lazy view, or `x[::-1]` for a reversed copy.

---

## 4. How does it work?

```python
x = ["a", "b", "c"]
x.reverse()                   # in place
y = x[::-1]                   # new list
for item in reversed(x):      # iterator
    print(item)
```

### Not sorting

`reverse()` only flips the current order. It does not sort descending.

```python
nums = [3, 1, 2]
nums.reverse()
print(nums)                   # [2, 1, 3]
```

### Returns `None`

```python
r = [1, 2].reverse()
print(r)                      # None
```

---

## 5. Syntax and rules

```text
list.reverse()
```

---

## 6. Parameters and return values

No parameters. Returns `None`.

---

## 7. My practical examples

### Example 1: Basic

```python
letters = list("abc")
letters.reverse()
print("".join(letters))
```

### Example 2: Palindrome

```python
s = list("level")
t = s[:]
t.reverse()
print(s == t)
```

### Example 3: Copy reversed

```python
original = [1, 2, 3]
print(original[::-1], original)
```

### Example 4: Practice

Reverse the words of a sentence.

---

## 8. Common mistakes

### Mistake 1: `x = x.reverse()`

Gives `None`.

### Mistake 2: Expecting descending sort.

### Mistake 3: Reversing a tuple or string

They have no `reverse()`.

---

## 9. Edge cases

### 1. O(n) and in place.

### 2. Aliases see the change.

### 3. Empty and one-item lists are unchanged.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| reversed() | Iterator |
| Slicing [ | -1] :: Reversed copy |
| sort(reverse=True) | Descending sort |
| deque.reverse() | Same name |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can reverse in place or by copy.
- [ ] I know it does not sort.

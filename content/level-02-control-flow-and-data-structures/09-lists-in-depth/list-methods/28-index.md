---
title: "index()"
type: python-method
level: 2
topic: 9
tags: [index]
---

## 1. What is it?

**`index()` returns the position of the first item equal to a value. It raises `ValueError` if the value is not found.**

```python
x = ["a", "b", "c", "b"]
print(x.index("b"))
```

Output:

```text
1
```

---

## 2. Why does it exist?

You sometimes need the position of a known item to read, change or slice around it.

---

## 3. When should I use it?

Use it when the item should be in the list. Use `in` first or handle the error if it might be missing.

---

## 4. How does it work?

```python
nums = [10, 20, 30, 20]
print(nums.index(20))          # 1
print(nums.index(20, 2))       # 3 (search from index 2)
print(nums.index(20, 2, 4))    # 3
# nums.index(99)               # ValueError
```

### All positions

```python
print([i for i, n in enumerate(nums) if n == 20])    # [1, 3]
```

### Safe

```python
pos = nums.index(30) if 30 in nums else -1
```

---

## 5. Syntax and rules

```text
list.index(value[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `value` | Item to find |
| `start`, `end` | Optional search range |

Returns an `int`. Raises `ValueError` if missing.

---

## 7. My practical examples

### Example 1: Position of a name

```python
print(["Asha", "Ravi"].index("Ravi"))
```

### Example 2: Replace an item

```python
x = [1, 2, 3]
x[x.index(2)] = 20
print(x)
```

### Example 3: All matches

```python
print([i for i, c in enumerate("banana") if c == "a"])
```

### Example 4: Practice

Find the position of the largest number in a list.

---

## 8. Common mistakes

### Mistake 1: Not handling `ValueError`.

### Mistake 2: Expecting all positions.

### Mistake 3: Using `index` as a yes/no test.

---

## 9. Edge cases

### 1. Uses `==` comparison.

### 2. O(n) search.

### 3. Tuples and strings have `index` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| count() | How many |
| in | Membership |
| enumerate() | Positions of all matches |
| str.find() | String version with -1 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find positions safely.
- [ ] I can find all matches.

---
title: "remove()"
type: python-method
level: 2
topic: 9
tags: [remove]
---

## 1. What is it?

**`remove()` deletes the first item equal to a given value.**

```python
x = ["a", "b", "a"]
x.remove("a")
print(x)
```

Output:

```text
['b', 'a']
```

---

## 2. Why does it exist?

When you know the value but not its position, `remove` deletes it directly.

---

## 3. When should I use it?

Use it to delete one known value. Use `pop` or `del` for positions, and a comprehension to remove all matches.

---

## 4. How does it work?

```python
nums = [5, 7, 5, 9]
nums.remove(5)
print(nums)                 # [7, 5, 9]
# nums.remove(100)          # ValueError: list.remove(x): x not in list
```

### Safe version

```python
if 100 in nums:
    nums.remove(100)
```

### Remove all matches

```python
nums = [n for n in nums if n != 5]
```

### Only the first match, left to right

Uses `==` comparison to find the item.

---

## 5. Syntax and rules

```text
list.remove(value)
```

---

## 6. Parameters and return values

`value` is the item to delete. Returns `None`. Raises `ValueError` if not found.

---

## 7. My practical examples

### Example 1: Delete a name

```python
names = ["Asha", "Ravi", "Meena"]
names.remove("Ravi")
print(names)
```

### Example 2: Remove all

```python
x = [1, 2, 1, 3]
while 1 in x:
    x.remove(1)
print(x)
```

### Example 3: Try/except

```python
try:
    [1, 2].remove(9)
except ValueError:
    print("not in list")
```

### Example 4: Practice

Remove every occurrence of a word from a list of words.

---

## 8. Common mistakes

### Mistake 1: Removing a missing value

`ValueError`.

### Mistake 2: Expecting all matches removed.

### Mistake 3: Removing while iterating.

---

## 9. Edge cases

### 1. Uses `==`, so `1` removes `True`.

### 2. O(n) search plus shifting.

### 3. Returns `None`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pop() | Remove by index and get the item |
| del | Delete by index or slice |
| clear() | Remove everything |
| Removing Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `remove` safely.
- [ ] I can remove all matches.

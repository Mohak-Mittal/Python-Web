---
title: "extend()"
type: python-method
level: 2
topic: 9
tags: [extend]
---

## 1. What is it?

**`extend()` adds all items from an iterable to the end of the list, in place.**

```python
x = [1, 2]
x.extend([3, 4])
print(x)
```

Output:

```text
[1, 2, 3, 4]
```

---

## 2. Why does it exist?

It merges many items without creating a new list.

---

## 3. When should I use it?

Use it to add several items, join another list, or add the characters of a string.

---

## 4. How does it work?

```python
x = [1]
x.extend((2, 3))            # tuple
x.extend(range(4, 6))       # range
x.extend("ab")              # characters
print(x)                    # [1, 2, 3, 4, 5, 'a', 'b']
```

### Compared with `append`

```python
a = [1]; a.append([2, 3])   # [1, [2, 3]]
b = [1]; b.extend([2, 3])   # [1, 2, 3]
```

### Same as `+=`

```python
x += [9]
```

---

## 5. Syntax and rules

```text
list.extend(iterable)
```

---

## 6. Parameters and return values

`iterable` is any iterable. Returns `None`.

---

## 7. My practical examples

### Example 1: Merge

```python
a, b = [1, 2], [3, 4]
a.extend(b)
print(a)
```

### Example 2: From a generator

```python
nums = []
nums.extend(n * n for n in range(4))
print(nums)
```

### Example 3: Words from lines

```python
words = []
for line in ["a b", "c d e"]:
    words.extend(line.split())
print(words)
```

### Example 4: Practice

Collect all items from a list of lists into one list using `extend`.

---

## 8. Common mistakes

### Mistake 1: Passing a non-iterable

`x.extend(5)` raises `TypeError`.

### Mistake 2: Expecting a return value.

### Mistake 3: Extending with a string by accident.

---

## 9. Edge cases

### 1. `x.extend(x)` doubles the list.

### 2. Order of items is kept.

### 3. Works with any iterable, including files.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| append() | One item |
| List Concatenation | `+` and `+=` |
| itertools.chain | Lazy joining |
| insert() | At a position |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can extend with lists, tuples and generators.
- [ ] I avoid the string trap.

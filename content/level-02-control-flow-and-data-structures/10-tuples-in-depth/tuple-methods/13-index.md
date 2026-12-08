---
title: "index()"
type: python-method
level: 2
topic: 10
tags: [index]
---

## 1. What is it?

**`index()` returns the position of the first item equal to a value. It raises `ValueError` if the value is missing.**

```python
t = ("a", "b", "c", "b")
print(t.index("b"))
```

Output:

```text
1
```

---

## 2. Why does it exist?

Finding where an item sits helps with slicing and lookups in fixed data.

---

## 3. When should I use it?

Use it when the value should be present. Check with `in` if it might be missing.

---

## 4. How does it work?

```python
t = (10, 20, 30, 20)
print(t.index(20))         # 1
print(t.index(20, 2))      # 3   (start at index 2)
print(t.index(20, 2, 4))   # 3   (search t[2:4])
# t.index(99)              # ValueError: tuple.index(x): x not in tuple
```

### Safe version

```python
pos = t.index(30) if 30 in t else -1
```

### All positions

```python
print([i for i, v in enumerate(t) if v == 20])
```

---

## 5. Syntax and rules

```text
tuple.index(value[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `value` | Item to find |
| `start`, `end` | Optional range |

Returns an `int`. Raises `ValueError` if missing.

---

## 7. My practical examples

### Example 1: Weekday number

```python
days = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
print(days.index("Wed"))
```

### Example 2: Slice after a marker

```python
t = ("start", 1, 2, "end", 3)
print(t[t.index("start") + 1 : t.index("end")])
```

### Example 3: Handle missing

```python
try:
    (1, 2).index(5)
except ValueError:
    print("not found")
```

### Example 4: Practice

Find the index of the largest item of a tuple.

---

## 8. Common mistakes

### Mistake 1: Not handling `ValueError`.

### Mistake 2: Expecting all positions.

### Mistake 3: Using it as a membership test.

---

## 9. Edge cases

### 1. First match only.

### 2. Uses `==`.

### 3. O(n).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| count() | How many |
| List index() | Same method |
| in | Membership |
| enumerate() | All positions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find positions in tuples.
- [ ] I handle the missing case.

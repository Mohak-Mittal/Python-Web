---
title: "Tuple Indexing"
type: python-concept
level: 2
topic: 10
tags: [tuple-indexing]
---

## 1. What is it?

**Tuple indexing reads one item by its position, exactly like lists. Tuples cannot be changed.**

```python
t = ("a", "b", "c")
print(t[0], t[-1])
```

Output:

```text
a c
```

---

## 2. Why does it exist?

Items in a tuple are found by position, and the position tells you what the item means (for example, `(x, y)`).

---

## 3. When should I use it?

Use indexing to read specific fields. Prefer unpacking or named tuples when positions have meaning.

---

## 4. How does it work?

```python
t = (10, 20, 30)
print(t[0])        # 10
print(t[-1])       # 30
print(t[1:])       # (20, 30)  (slice gives a tuple)
# t[0] = 99        # TypeError: 'tuple' object does not support item assignment
# t[5]             # IndexError
```

### Nested tuples

```python
rec = ("Asha", (21, "Delhi"))
print(rec[1][1])    # Delhi
```

### Search

```python
print(t.index(20), t.count(10))
```

---

## 5. Syntax and rules

```text
my_tuple[index]
my_tuple[start:stop:step]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Fields

```python
person = ("Asha", 21)
print(person[0], person[1])
```

### Example 2: Last item

```python
print((1, 2, 3)[-1])
```

### Example 3: Out of range

```python
try:
    (1, 2)[5]
except IndexError as e:
    print(e)
```

### Example 4: Practice

Read the third item of a five-item tuple using positive and negative indexes.

---

## 8. Common mistakes

### Mistake 1: Trying to assign to an index.

### Mistake 2: Using an index equal to the length.

### Mistake 3: Using many magic indexes

Unpack or use named tuples.

---

## 9. Edge cases

### 1. Slices return tuples.

### 2. Negative indexes work.

### 3. Empty tuple has no valid index.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Indexing | Same rules |
| Tuple Slicing | Ranges |
| Named Tuples | Named fields |
| Tuple Immutability | No assignment |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can index tuples.
- [ ] I know they are read-only.

---
title: "Iterable Unpacking"
type: python-concept
level: 2
topic: 7
tags: [iterable-unpacking]
---

## 1. What is it?

**Iterable unpacking assigns the items of an iterable to several names at once.**

```python
a, b, c = [10, 20, 30]
print(a, b, c)
```

Output:

```text
10 20 30
```

---

## 2. Why does it exist?

It replaces repeated indexing (`x[0]`, `x[1]`) with a clear one-line assignment.

---

## 3. When should I use it?

Use it for tuples returned by functions, loops over pairs, swapping values, and splitting data.

---

## 4. How does it work?

The number of names must match the number of items, unless you use `*`.

```python
first, second = (1, 2)
x, y = "ab"                    # characters
for name, mark in [("A", 90), ("B", 80)]:
    print(name, mark)
```

### Swap

```python
a, b = 1, 2
a, b = b, a
```

### Starred name collects extras

```python
first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)
```

Output:

```text
1 [2, 3, 4] 5
```

The starred name is always a list (possibly empty).

### In calls (spreading)

```python
nums = [1, 2, 3]
print(*nums)                  # 1 2 3

def add(a, b, c):
    return a + b + c
print(add(*nums))

d1, d2 = {"a": 1}, {"b": 2}
print({**d1, **d2})
```

### Ignore values

```python
name, _, city = ("Asha", 21, "Delhi")
```

---

## 5. Syntax and rules

```text
a, b = iterable
a, *rest = iterable
*init, last = iterable
```

Only one starred name per assignment.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Min and max

```python
def bounds(nums):
    return min(nums), max(nums)

low, high = bounds([4, 1, 9])
print(low, high)
```

### Example 2: Head and tail

```python
head, *tail = "python"
print(head, tail)
```

### Example 3: Dictionary items

```python
for key, value in {"a": 1, "b": 2}.items():
    print(key, value)
```

### Example 4: Practice

Split `"2025-08-05"` into year, month and day integers using unpacking.

---

## 8. Common mistakes

### Mistake 1: Wrong count

`ValueError: too many values to unpack`.

### Mistake 2: Two starred names

`SyntaxError`.

### Mistake 3: Unpacking a dict directly

Gives keys only.

---

## 9. Edge cases

### 1. Works with any iterable, including generators.

### 2. `*` with nothing left gives `[]`.

### 3. A single name with comma

`a, = [5]` unpacks one item.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Nested Unpacking | Unpack inside unpack |
| Tuple Packing/Unpacking | Tuple view |
| *args / **kwargs | Functions |
| zip() | Often unpacked in loops |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack with `*`.
- [ ] I can spread arguments with `*` and `**`.

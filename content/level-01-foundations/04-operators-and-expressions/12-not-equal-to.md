---
title: "Not Equal To (!=)"
type: python-operator
level: 1
topic: 4
tags: [not-equal-to]
---

## 1. What is it?

**`!=` checks whether two values are not equal.**

```python
print(5 != 3)      # True
print(5 != 5)      # False
```

---

## 2. Why does it exist?

Sometimes you ask the opposite question: "is this different from that?" `!=` is the direct way.

---

## 3. When should I use it?

Use it to detect changes, to exclude values, and to continue a loop until something happens.

---

## 4. How does it work?

### Examples

```python
print("a" != "b")         # True
print([1, 2] != [1, 2])   # False
print(1 != 1.0)           # False
print(None != 0)          # True
```

### Loop until a match

```python
answer = ""
while answer != "yes":
    answer = input("Type yes: ")
```

### Same as `not ==`

```python
x = 4
print(x != 5)
print(not (x == 5))
```

Both give `True`.

### Custom classes

By default `!=` is the opposite of `__eq__`. You rarely need `__ne__`.

---

## 5. Syntax and rules

```text
a != b
```

`<>` from old Python 2 is not valid.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Filter

```python
nums = [1, 2, 3, 2, 4]
print([n for n in nums if n != 2])
```

Output:

```text
[1, 3, 4]
```

### Example 2: Detect a change

```python
old, new = "v1", "v2"
if old != new:
    print("Updated")
```

### Example 3: Not None

```python
value = 0
print(value is not None)
```

### Example 4: Practice

Ask for numbers until the user types `0`, summing the values.

---

## 8. Common mistakes

### Mistake 1: Writing `<>`

Removed in Python 3.

### Mistake 2: Writing `!x`

Python uses `not x`.

### Mistake 3: Using `!= None`

Prefer `is not None`.

---

## 9. Edge cases

### 1. `nan != nan` is `True`

Unusual but correct.

### 2. Chaining works but is confusing

`1 != 2 != 1` is `True`.

### 3. Different types are usually not equal

`1 != "1"`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| == Equal To | Opposite |
| is not | Identity version |
| not | Logical negation |
| __ne__ | Special method |
| Comparison Operators | The group |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `!=` in loops and filters.
- [ ] I know `<>` is gone.
- [ ] I use `is not None` for None checks.

---
title: "Tuple Packing"
type: python-concept
level: 2
topic: 10
tags: [tuple-packing]
---

## 1. What is it?

**Tuple packing means putting several values together into one tuple, usually by separating them with commas.**

```python
point = 3, 4
print(point)
```

Output:

```text
(3, 4)
```

---

## 2. Why does it exist?

It lets you group related values into one object that can be returned, stored or passed around easily.

---

## 3. When should I use it?

Use packing to return several values from a function, group related data and build keys.

---

## 4. How does it work?

```python
t = 1, 2, 3                    # packing
name_and_age = "Asha", 21

def min_max(nums):
    return min(nums), max(nums)    # packs two values

result = min_max([3, 1, 4])
print(result, type(result))        # (1, 4) <class 'tuple'>
```

### Packing with `*`

```python
a = [1, 2]
t = (*a, 3, 4)                     # (1, 2, 3, 4)
```

### Multiple assignment is pack + unpack

```python
x, y = 1, 2
x, y = y, x
```

---

## 5. Syntax and rules

```text
t = a, b, c
t = (a, b, c)
t = (*iterable, c)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Return pair

```python
def divide(a, b):
    return a // b, a % b

print(divide(17, 5))
```

Output:

```text
(3, 2)
```

### Example 2: Group data

```python
student = "Ravi", 90, "A"
print(student)
```

### Example 3: Star

```python
head = ("a", "b")
print((*head, "c"))
```

### Example 4: Practice

Write a function that returns the sum, product and average of a list as one tuple.

---

## 8. Common mistakes

### Mistake 1: Forgetting the comma for one item.

### Mistake 2: Expecting a list from a multi-return.

### Mistake 3: Packing too many values

Use a named tuple or dataclass.

---

## 9. Edge cases

### 1. Brackets are optional except for empty tuples and in some calls.

### 2. A trailing comma is allowed.

### 3. Packing creates a new tuple each time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Unpacking | The reverse |
| Multiple Assignment | Uses both |
| Named Tuples | Named fields |
| return | Multiple values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pack values into tuples.
- [ ] I can return multiple values.

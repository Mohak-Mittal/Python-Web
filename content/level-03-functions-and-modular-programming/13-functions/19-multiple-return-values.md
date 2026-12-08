---
title: "Multiple Return Values"
type: python-concept
level: 3
topic: 13
tags: [multiple-return-values]
---

## 1. What is it?

**A function can return several values at once by separating them with commas. Python packs them into a tuple.**

```python
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 1, 9])
print(low, high)
```

Output:

```text
1 9
```

---

## 2. Why does it exist?

Some tasks naturally produce more than one result (quotient and remainder, status and message).

---

## 3. When should I use it?

Use it for a small, fixed number of related results. For many fields, return a dict, a named tuple or a dataclass.

---

## 4. How does it work?

```python
def divide(a, b):
    return a // b, a % b

result = divide(17, 5)
print(result, type(result))      # (3, 2) <class 'tuple'>
q, r = divide(17, 5)             # unpack
print(q, r)
```

### Ignore parts

```python
q, _ = divide(17, 5)
```

### Named results

```python
from collections import namedtuple
Stats = namedtuple("Stats", "low high mean")

def stats(nums):
    return Stats(min(nums), max(nums), sum(nums) / len(nums))

s = stats([2, 4, 6])
print(s.high, s.mean)
```

### Built-in example

```python
print(divmod(17, 5))             # (3, 2)
```

---

## 5. Syntax and rules

```text
return a, b, c
x, y, z = function()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Coordinates

```python
def move(x, y):
    return x + 1, y + 2
print(move(0, 0))
```

### Example 2: Success flag

```python
def parse(text):
    if text.isdigit():
        return True, int(text)
    return False, None
print(parse("42"), parse("x"))
```

### Example 3: Dict result

```python
def summary(nums):
    return {"n": len(nums), "total": sum(nums)}
print(summary([1, 2]))
```

### Example 4: Practice

Write a function that returns the sum, product and average of a list.

---

## 8. Common mistakes

### Mistake 1: Wrong unpack count.

### Mistake 2: Returning too many unnamed values.

### Mistake 3: Forgetting it is a tuple.

---

## 9. Edge cases

### 1. Brackets are optional.

### 2. A one-item tuple needs a trailing comma.

### 3. Named tuples make results self-explanatory.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Packing | Why it works |
| Tuple Unpacking | Taking it apart |
| Named Tuples | Named results |
| return Statement | Basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can return and unpack several values.
- [ ] I know when to use named results.

---
title: "Logical Errors"
type: python-concept
level: 4
topic: 18
tags: [logical-errors]
---

## 1. What is it?

**A logical error is a bug where the program runs without any error message but gives the wrong result.**

```python
def average(a, b):
    return a + b / 2      # should be (a + b) / 2

print(average(10, 20))    # prints 20.0, expected 15.0
```

---

## 2. Why does it exist?

Python cannot know what you meant. If the code is valid, it does exactly what it says.

---

## 3. When should I use it?

You find them by testing, printing, debugging and reviewing.

---

## 4. How does it work?

### Common causes

- Wrong operator precedence (missing brackets).
- Off-by-one errors in loops and slices.
- Wrong condition (`>` instead of `>=`).
- Using the wrong variable.
- Wrong algorithm or misunderstanding the problem.
- Mutating data unexpectedly.

### Finding them

1. **Test** with known answers.
2. **Print** intermediate values.
3. **Debug** with `pdb` or an IDE debugger.
4. **Assert** assumptions:

```python
def average(a, b):
    result = (a + b) / 2
    assert min(a, b) <= result <= max(a, b)
    return result
```

5. **Write unit tests** so bugs stay fixed.

### Off-by-one example

```python
for i in range(1, 5):          # prints 1..4, not 1..5
    print(i)
```

### Rubber duck debugging

Explain the code line by line to someone (or a rubber duck).

---

## 5. Syntax and rules

```text
no exception, wrong output
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Precedence

```python
a, b = 10, 20
print(a + b / 2)
print((a + b) / 2)
```

### Example 2: Off by one

```python
items = ["a", "b", "c"]
print(items[:len(items) - 1])
print(items[:len(items)])
```

### Example 3: Test

```python
def is_even(n):
    return n % 2 == 0
assert is_even(4) and not is_even(5)
print("tests pass")
```

### Example 4: Practice

Find and fix the logic error in a function that is supposed to return the maximum of a list.

---

## 8. Common mistakes

### Mistake 1: Assuming no error means correct.

### Mistake 2: Not testing edge cases.

### Mistake 3: Changing code randomly instead of debugging.

---

## 9. Edge cases

### 1. Floating-point rounding can look like a logic error.

### 2. Unit tests protect against regressions.

### 3. Type hints can reveal some logic mistakes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Syntax Errors | Grammar |
| Runtime Errors | Exceptions |
| assert | Check assumptions |
| Testing (Level 10) | Unit tests |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can spot and fix logic errors.
- [ ] I test with known answers.

---
title: "Short-Circuit Evaluation"
type: python-concept
level: 1
topic: 4
tags: [short-circuit-evaluation]
---

## 1. What is it?

**Short-circuit evaluation means Python stops evaluating a logical expression as soon as the result is known.**

```python
print(False and 1/0)     # False  (1/0 never runs)
print(True or 1/0)       # True   (1/0 never runs)
```

---

## 2. Why does it exist?

It saves time and prevents errors: you can check a condition first and only then run code that depends on it.

---

## 3. When should I use it?

Use it as a guard (`x and x.attr`), for defaults (`a or b`) and to avoid expensive work.

---

## 4. How does it work?

### The rules

- `A and B`: if `A` is falsy, the result is `A` and `B` is skipped.
- `A or B`: if `A` is truthy, the result is `A` and `B` is skipped.

### Guard example

```python
items = []
if items and items[0] > 5:
    print("big first item")
else:
    print("empty or small")
```

`items[0]` would fail on an empty list, but it never runs.

### Skipped function calls

```python
def check():
    print("check called")
    return True

print(False and check())     # check is not called
print(True and check())      # check is called
print(True or check())       # check is not called
```

### Also in other places

- `any()` and `all()` stop at the first decisive item.
- Conditional expression evaluates only one branch.

```python
print(any(x > 2 for x in [1, 3, 5]))   # stops after 3
```

### Bitwise operators do NOT short-circuit

```python
print(False & check())      # check is called
```

---

## 5. Syntax and rules

```text
a and b
a or b
b if a else c
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Safe division

```python
x, y = 10, 0
print(y != 0 and x / y > 2)
```

Output:

```text
False
```

### Example 2: Default

```python
name = ""
print(name or "Guest")
```

### Example 3: Cheap test first

```python
def slow_check():
    print("slow")
    return True

user_ok = False
print(user_ok and slow_check())
```

### Example 4: Practice

Write a condition that checks a dictionary key exists and its value is above 10, without raising `KeyError`.

---

## 8. Common mistakes

### Mistake 1: Putting essential side effects on the right side

They may not run.

### Mistake 2: Using `&` / `|` for guards

They evaluate both sides.

### Mistake 3: Order of conditions

Put the guard first.

---

## 9. Edge cases

### 1. Returns operands

`0 or []` returns `[]`.

### 2. Walrus inside short-circuit

`x and (y := f())` may leave `y` unset.

### 3. Chained comparisons also short-circuit

`a < b < c` stops if `a < b` is false.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| and / or | Short-circuit operators |
| any() / all() | Short-circuit functions |
| Guard clause | Check first, then act |
| Conditional Expressions | Evaluate one branch |
| Bitwise operators | No short-circuit |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use short-circuit as a guard.
- [ ] I know which operators short-circuit.
- [ ] I can predict skipped calls.

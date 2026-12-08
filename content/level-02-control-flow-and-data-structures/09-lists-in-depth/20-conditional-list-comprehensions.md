---
title: "Conditional List Comprehensions"
type: python-concept
level: 2
topic: 9
tags: [conditional-list-comprehension]
---

## 1. What is it?

**A conditional list comprehension adds an `if` to filter items, or uses a conditional expression to change them.**

```python
evens = [n for n in range(10) if n % 2 == 0]
print(evens)
```

Output:

```text
[0, 2, 4, 6, 8]
```

---

## 2. Why does it exist?

Filtering and transforming at the same time is a very common task.

---

## 3. When should I use it?

Use a trailing `if` to **keep** only some items. Use `a if cond else b` in the expression to **change** items.

---

## 4. How does it work?

### Filter (trailing `if`)

```python
words = ["apple", "fig", "banana"]
print([w for w in words if len(w) > 3])      # ['apple', 'banana']
```

### Transform with if-else (in the expression)

```python
nums = [3, -1, 4, -5]
print([n if n > 0 else 0 for n in nums])     # [3, 0, 4, 0]
```

Notice the position: `if` **after** the loop filters; `if-else` **before** the loop transforms.

### Both

```python
print([n * n for n in range(10) if n % 3 == 0])     # [0, 9, 36, 81]
print(["even" if n % 2 == 0 else "odd" for n in range(4) if n != 1])
```

### Several conditions

```python
print([n for n in range(30) if n % 2 == 0 if n % 3 == 0])     # [0, 6, 12, 18, 24]
print([n for n in range(30) if n % 2 == 0 and n % 3 == 0])    # same
```

---

## 5. Syntax and rules

```text
[expr for x in it if condition]
[a if condition else b for x in it]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Positives

```python
print([n for n in [-2, 3, -1, 8] if n > 0])
```

### Example 2: Clean strings

```python
print([s.strip() for s in [" a ", "", " b"] if s.strip()])
```

### Example 3: Replace negatives

```python
print([abs(n) for n in [-2, 3]])
```

### Example 4: Practice

From a list of names keep only those that start with a capital letter and make them upper case.

---

## 8. Common mistakes

### Mistake 1: Putting if-else after the loop

Syntax error.

### Mistake 2: Putting a plain `if` before the loop.

### Mistake 3: Too many conditions in one line.

---

## 9. Edge cases

### 1. Multiple `if`s work like `and`.

### 2. The filter is applied before the expression.

### 3. Conditional expressions need `else`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Basics |
| Conditional Expressions | `a if c else b` |
| filter() | Functional alternative |
| Truth-Value Testing | Conditions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can filter and transform in comprehensions.
- [ ] I remember the two `if` positions.

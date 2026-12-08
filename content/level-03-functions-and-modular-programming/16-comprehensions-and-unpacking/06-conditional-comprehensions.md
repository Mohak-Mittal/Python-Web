---
title: "Conditional Comprehensions"
type: python-concept
level: 3
topic: 16
tags: [conditional-comprehensions]
---

## 1. What is it?

**Conditional comprehensions add a filter (`if` at the end) or a choice between values (`a if cond else b` at the start).**

```python
nums = [1, -2, 3, -4]
print([n for n in nums if n > 0])
print([n if n > 0 else 0 for n in nums])
```

Output:

```text
[1, 3]
[1, 0, 3, 0]
```

---

## 2. Why does it exist?

Filtering and transforming at the same time is a common job.

---

## 3. When should I use it?

Use a trailing `if` to **keep** items, and an `if-else` expression to **change** items.

---

## 4. How does it work?

### Position matters

| Goal | Form |
|---|---|
| Filter | `[x for x in items if cond]` |
| Transform by condition | `[a if cond else b for x in items]` |
| Both | `[a if c1 else b for x in items if c2]` |

```python
print([n * n for n in range(10) if n % 3 == 0])             # [0, 9, 36, 81]
print(["even" if n % 2 == 0 else "odd" for n in range(4)])  # ['even', 'odd', 'even', 'odd']
print([n for n in range(20) if n % 2 == 0 if n % 3 == 0])   # [0, 6, 12, 18]
```

### Chained `if`s work as `and`

### Walrus to avoid repeating calculations

```python
data = [1, 5, 8]
print([y for x in data if (y := x * x) > 20])
```

### Clarity

Long conditions should be moved to a named function.

---

## 5. Syntax and rules

```text
[expr for x in it if cond]
[a if cond else b for x in it]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Keep positives

```python
print([n for n in [3, -1, 4] if n > 0])
```

### Example 2: Replace negatives

```python
print([max(n, 0) for n in [3, -1, 4]])
```

### Example 3: Labels

```python
print([f"{n}:{'big' if n > 5 else 'small'}" for n in [2, 9]])
```

### Example 4: Practice

Convert a list of marks to `"pass"` or `"fail"`, but only for marks that are not `None`.

---

## 8. Common mistakes

### Mistake 1: Putting `if-else` after the loop.

### Mistake 2: Putting a plain `if` before the loop.

### Mistake 3: Overlong conditions.

---

## 9. Edge cases

### 1. Multiple `if` clauses mean `and`.

### 2. Filter happens before the expression.

### 3. `else` is required for the conditional expression.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Basics |
| Conditional Expressions (Level 02) | `a if c else b` |
| filter() | Functional alternative |
| Walrus Operator | Reuse values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can filter and transform in comprehensions.
- [ ] I remember both `if` positions.

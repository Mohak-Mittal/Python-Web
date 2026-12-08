---
title: "Set Comprehensions"
type: python-concept
level: 3
topic: 16
tags: [set-comprehensions]
---

## 1. What is it?

**A set comprehension builds a set in one expression: `{expression for item in iterable}`. Duplicates disappear automatically.**

```python
print({n % 3 for n in range(10)})
```

Output:

```text
{0, 1, 2}
```

---

## 2. Why does it exist?

When you need unique results from a transformation, a set comprehension does it in one step.

---

## 3. When should I use it?

Use it for unique values, fast membership sets and mathematical sets.

---

## 4. How does it work?

```python
words = ["Apple", "apple", "FIG", "fig"]
print({w.lower() for w in words})               # {'apple', 'fig'} (order not guaranteed)
print({len(w) for w in words})                  # {5, 3}
print({c for c in "hello" if c in "aeiou"})     # {'e', 'o'}
```

### Compared with a list

```python
[x % 3 for x in range(6)]        # [0, 1, 2, 0, 1, 2]
{x % 3 for x in range(6)}        # {0, 1, 2}
```

### Empty set

`{}` is an empty **dict**; use `set()`. A comprehension with no matches gives `set()`.

### Items must be hashable

```python
# {[1] for _ in range(2)}        # TypeError
```

---

## 5. Syntax and rules

```text
{expression for item in iterable}
{expression for item in iterable if condition}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unique lengths

```python
print({len(w) for w in "to be or not to be".split()})
```

### Example 2: Unique letters

```python
print(sorted({c for c in "mississippi"}))
```

### Example 3: Squares mod 7

```python
print(sorted({n * n % 7 for n in range(7)}))
```

### Example 4: Practice

Collect the unique first letters of a list of names.

---

## 8. Common mistakes

### Mistake 1: Confusing with a dict comprehension (no colon).

### Mistake 2: Expecting order.

### Mistake 3: Using unhashable items.

---

## 9. Edge cases

### 1. Result is a `set`.

### 2. `frozenset(...)` makes an immutable one.

### 3. Duplicates vanish silently.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Sets in Depth (Level 02) | The type |
| Dictionary Comprehensions | With keys |
| List Comprehensions | Ordered |
| frozenset | Immutable set |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write set comprehensions.
- [ ] I know items must be hashable.

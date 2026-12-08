---
title: "Set Creation"
type: python-concept
level: 2
topic: 12
tags: [set-creation]
---

## 1. What is it?

**Set creation means making a set: an unordered collection of unique items, written with curly braces.**

```python
colours = {"red", "green", "blue"}
numbers = set([1, 2, 2, 3])
print(numbers)
```

Output:

```text
{1, 2, 3}
```

---

## 2. Why does it exist?

Sets remove duplicates and test membership very fast.

---

## 3. When should I use it?

Use a set for unique items, fast `in` checks, and maths-like operations.

---

## 4. How does it work?

```python
a = {1, 2, 3}                    # literal
b = set("hello")                 # from an iterable -> {'h', 'e', 'l', 'o'}
c = set([1, 1, 2])               # {1, 2}
d = {x * x for x in range(4)}    # comprehension
e = set()                        # EMPTY set (not {})
```

Rules:

- Items must be hashable (numbers, strings, tuples).
- No duplicates, no order, no indexing.
- Sets are mutable (`frozenset` is the immutable version).

---

## 5. Syntax and rules

```text
{a, b, c}
set(iterable)
{expr for x in iterable}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Remove duplicates

```python
print(set([3, 1, 3, 2]))
```

### Example 2: Letters

```python
print(sorted(set("banana")))
```

### Example 3: Count unique

```python
print(len(set("mississippi")))
```

Output:

```text
4
```

### Example 4: Practice

Create a set of the unique words in a sentence.

---

## 8. Common mistakes

### Mistake 1: Using `{}` for an empty set.

### Mistake 2: Putting lists inside a set.

### Mistake 3: Expecting order.

---

## 9. Edge cases

### 1. Sets can hold mixed hashable types.

### 2. Order may vary between runs for strings.

### 3. `set()` of a dict gives its keys.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Empty Sets | `set()` |
| Set Uniqueness | No duplicates |
| frozenset | Immutable set |
| Set Comprehensions | Build with loops |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create sets in several ways.
- [ ] I know `{}` is a dict.

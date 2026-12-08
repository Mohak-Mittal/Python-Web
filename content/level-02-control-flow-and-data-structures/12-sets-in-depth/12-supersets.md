---
title: "Supersets"
type: python-concept
level: 2
topic: 12
tags: [supersets]
---

## 1. What is it?

**A superset test checks whether a set contains every item of another set.**

```python
a = {1, 2, 3}
b = {1, 2}
print(a >= b)
print(a > b)
print(a.issuperset(b))
```

Output:

```text
True
True
True
```

---

## 2. Why does it exist?

It is the reverse view of subsets: "does this group cover all of that group?".

---

## 3. When should I use it?

Use it to check that a set covers all required items.

---

## 4. How does it work?

| Expression | Meaning |
|---|---|
| `a >= b` or `a.issuperset(b)` | `a` contains all items of `b` |
| `a > b` | proper superset |

```python
print({1, 2} >= {1, 2})       # True
print({1, 2} > {1, 2})        # False
print({1} >= set())           # True
```

`a >= b` is the same as `b <= a`.

```python
have = {"pen", "book", "bag"}
need = {"pen", "book"}
print(have >= need)
```

---

## 5. Syntax and rules

```text
a >= b      a > b
a.issuperset(iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Skills

```python
print({"python", "sql", "git"} >= {"python", "sql"})
```

### Example 2: Alphabet

```python
import string
print(set("thequickbrownfoxjumpsoverthelazydog") >= set(string.ascii_lowercase))
```

Output:

```text
True
```

### Example 3: Practice

Check whether a word can be built from the letters of another word.

---

## 8. Common mistakes

### Mistake 1: Mixing up `>=` and `<=`.

### Mistake 2: Forgetting equal sets pass `>=`.

### Mistake 3: Using lists with operators.

---

## 9. Edge cases

### 1. Everything is a superset of the empty set.

### 2. `>` is strict.

### 3. `issuperset` accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| issuperset() | Method note |
| Subsets | Reverse |
| Disjoint Sets | No overlap |
| Union | Always a superset of both |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test supersets.
- [ ] I can convert between subset and superset forms.

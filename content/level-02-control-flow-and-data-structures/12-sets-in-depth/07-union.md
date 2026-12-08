---
title: "Union"
type: python-concept
level: 2
topic: 12
tags: [union]
---

## 1. What is it?

**Union combines two sets: all items that are in either set (or both).**

```python
a = {1, 2, 3}
b = {3, 4}
print(a | b)
print(a.union(b))
```

Output:

```text
{1, 2, 3, 4}
{1, 2, 3, 4}
```

---

## 2. Why does it exist?

Merging groups without duplicates is a basic set operation.

---

## 3. When should I use it?

Use it to combine tags, users, words or any unique collections.

---

## 4. How does it work?

```python
print({1, 2} | {2, 3} | {4})        # {1, 2, 3, 4}
print({1}.union([2, 3], "ab"))      # method accepts any iterables
a = {1}
a |= {5}                             # in place
a.update({6})                        # in place
```

`|` needs sets on both sides; `.union()` accepts any iterables.

---

## 5. Syntax and rules

```text
a | b
a.union(*others)
a |= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: All students

```python
maths = {"A", "B"}
science = {"B", "C"}
print(sorted(maths | science))
```

### Example 2: Many sets

```python
print(set().union({1}, {2}, {3}))
```

### Example 3: Practice

Combine the unique words of two sentences.

---

## 8. Common mistakes

### Mistake 1: `{1} | [2]`

TypeError (use `.union`).

### Mistake 2: Expecting a changed original from `|`.

### Mistake 3: Expecting order.

---

## 9. Edge cases

### 1. Union with an empty set returns a copy.

### 2. Commutative: `a | b == b | a`.

### 3. Result type follows the left operand.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| union() | Method note |
| Intersection | Common items |
| update() | In-place union |
| Set Operations | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can merge sets with `|`.
- [ ] I know `.union` takes any iterable.

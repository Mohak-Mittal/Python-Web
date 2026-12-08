---
title: "Guards"
type: python-concept
level: 2
topic: 6
tags: [guards]
---

## 1. What is it?

**A guard is an extra `if` condition added to a `case`. The case matches only if both the pattern and the guard are true.**

```python
n = 15
match n:
    case x if x > 10:
        print("big")
    case x:
        print("small")
```

Output:

```text
big
```

---

## 2. Why does it exist?

Patterns cannot test things like "greater than". Guards add that power while keeping the data-taking benefits.

---

## 3. When should I use it?

Use a guard for comparisons, range checks and conditions that involve captured names.

---

## 4. How does it work?

Order of work:

1. The pattern is tried first and names are bound.
2. If it matches, the guard is evaluated (names are available).
3. If the guard is true, the block runs. Otherwise matching continues with the next case.

```python
point = (3, 3)
match point:
    case (x, y) if x == y:
        print("on the diagonal")
    case (x, y):
        print("elsewhere")
```

Output:

```text
on the diagonal
```

### With classes and mappings

```python
data = {"age": 17}
match data:
    case {"age": a} if a >= 18:
        print("adult")
    case {"age": a}:
        print("minor")
```

### Names may stay bound

If a guard fails, the names captured by that pattern may remain set; do not rely on them.

---

## 5. Syntax and rules

```text
case pattern if condition:
    block
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Grade bands

```python
score = 82
match score:
    case s if s >= 90:
        print("A")
    case s if s >= 75:
        print("B")
    case _:
        print("C")
```

### Example 2: Positive pair

```python
match (2, -1):
    case (a, b) if a > 0 and b > 0:
        print("both positive")
    case _:
        print("not both")
```

### Example 3: Length check

```python
match [1, 2, 3]:
    case [first, *rest] if len(rest) >= 2:
        print("long list starting with", first)
```

### Example 4: Practice

Match a number and print "even" or "odd" using a guard.

---

## 8. Common mistakes

### Mistake 1: Writing the condition before the pattern

Order is `case pattern if guard`.

### Mistake 2: Side effects in guards

Keep guards pure.

### Mistake 3: Using a guard when a simple pattern works

Prefer patterns for exact values.

---

## 9. Edge cases

### 1. A guard runs only after the pattern matches.

### 2. A failed guard moves to the next case.

### 3. Guards can call functions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| match-case | Main statement |
| Capture Patterns | Names used in guards |
| Multiple Conditions | Same logic with `and`/`or` |
| if Statement | The condition syntax |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can add guards to cases.
- [ ] I know the order: pattern first, then guard.

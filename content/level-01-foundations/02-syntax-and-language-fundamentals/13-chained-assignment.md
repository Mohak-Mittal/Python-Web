---
title: "Chained Assignment"
type: python-concept
level: 1
topic: 2
tags: [chained-assignment]
---

## 1. What is it?

**Chained assignment means giving the same value to several names in one statement.**

```python
a = b = c = 0
```

All three names (`a`, `b`, `c`) now refer to the same value `0`.

---

## 2. Why does it exist?

It is a short way to start several variables with the same value, such as counters that all begin at zero.

---

## 3. When should I use it?

Use it for **immutable** values like numbers, strings and tuples, when several variables need the same starting value.

Be careful with mutable values such as lists (see the mistakes section).

---

## 4. How does it work?

### How Python reads it

```python
x = y = z = 5
```

Python evaluates `5` once, then assigns it to `x`, then `y`, then `z` (left to right).

```text
x ──┐
y ──┼──► 5
z ──┘
```

### Check with `is`

```python
x = y = z = 5
print(x is y is z)
```

Output:

```text
True
```

### Rebinding one name does not change the others

```python
a = b = 10
a = 20
print(a, b)
```

Output:

```text
20 10
```

`a` now points to a new value. `b` still points to `10`.

---

## 5. Syntax and rules

```text
name1 = name2 = name3 = value
```

Rules:

1. The value on the right is calculated only once.
2. Targets are assigned from left to right.
3. Any number of names can be chained.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Counters

```python
wins = losses = draws = 0
wins += 1
print(wins, losses, draws)
```

Output:

```text
1 0 0
```

### Example 2: The list trap

```python
a = b = []
a.append("x")
print(b)
```

Output:

```text
['x']
```

Both names point to the **same** list.

### Example 3: Safe way for separate lists

```python
a = []
b = []
a.append("x")
print(b)
```

Output:

```text
[]
```

### Example 4: Practice

Create three variables with chained assignment, change one with `+=`, and print all three.

---

## 8. Common mistakes

### Mistake 1: Using it with mutable objects

`a = b = []` shares one list. Create separate lists instead.

### Mistake 2: Confusing it with multiple assignment

`a, b = 1, 2` gives different values. `a = b = 1` gives the same value.

### Mistake 3: Thinking changing one changes all

For immutable values, re-assigning one name does not affect the others.

---

## 9. Edge cases

### 1. Small integers may be shared anyway

CPython reuses small integer objects, so `is` can be `True` even without chaining.

### 2. Order of assignment

Targets are bound left to right, which can matter in unusual cases like `i = a[i] = 1`.

### 3. Chained comparisons are different

`1 < x < 5` is a comparison, not an assignment.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Assignment | Binding a name to a value |
| Multiple Assignment | Different values to different names |
| Mutable object | Can be changed in place |
| Identity (`is`) | Whether two names point to the same object |
| Reassignment | Pointing a name to a new value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use chained assignment correctly.
- [ ] I know the mutable-object trap.
- [ ] I can use `is` to inspect identity.

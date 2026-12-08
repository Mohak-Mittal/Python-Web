---
title: "copy()"
type: python-method
level: 2
topic: 9
tags: [copy]
---

## 1. What is it?

**`copy()` returns a shallow copy of the list: a new list with the same items.**

```python
a = [1, 2, 3]
b = a.copy()
b.append(4)
print(a, b)
```

Output:

```text
[1, 2, 3] [1, 2, 3, 4]
```

---

## 2. Why does it exist?

A plain assignment `b = a` only creates another name for the same list. `copy()` creates a separate list.

---

## 3. When should I use it?

Use it before modifying a list you want to keep, or to pass a list safely to functions.

---

## 4. How does it work?

```python
a = [1, 2]
b = a.copy()          # also list(a) or a[:]
print(a is b)         # False
```

### Shallow only

```python
x = 1], [2
y = x.copy()
y[0].append(9)
print(x)              # 1, 9], [2   (inner lists shared)
```

For nested data use `copy.deepcopy`.

---

## 5. Syntax and rules

```text
list.copy()
```

---

## 6. Parameters and return values

No parameters. Returns a new `list`.

---

## 7. My practical examples

### Example 1: Safe sorting

```python
data = [3, 1, 2]
ordered = data.copy()
ordered.sort()
print(data, ordered)
```

### Example 2: Backup

```python
state = [1, 2]
backup = state.copy()
state.append(3)
state = backup
```

### Example 3: Equal but separate

```python
a = [1]
b = a.copy()
print(a == b, a is b)
```

### Example 4: Practice

Copy a list of lists and show that the inner lists are shared.

---

## 8. Common mistakes

### Mistake 1: Using `b = a` for copying.

### Mistake 2: Assuming `copy()` is deep.

### Mistake 3: Calling it on a tuple

Not available.

---

## 9. Edge cases

### 1. Same as `list(a)` and `a[:]`.

### 2. O(n).

### 3. Copies references, not objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Shallow Copy | Concept |
| Deep Copy | Nested data |
| List Aliasing | Why copies are needed |
| copy module | `copy`, `deepcopy` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can copy lists safely.
- [ ] I know shallow versus deep.

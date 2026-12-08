---
title: "Set Mutability"
type: python-concept
level: 2
topic: 12
tags: [set-mutability]
---

## 1. What is it?

**Set mutability: a normal `set` can be changed (items added and removed), but its items must be immutable (hashable).**

```python
s = {1, 2}
s.add(3)
s.remove(1)
print(s)
```

Output:

```text
{2, 3}
```

---

## 2. Why does it exist?

You can grow and shrink a set as data changes, but items must keep a stable hash.

---

## 3. When should I use it?

Use `set` when the group changes. Use `frozenset` when it must not change or must be a key.

---

## 4. How does it work?

### What can change

```python
s = set()
s.add("a")
s.update([1, 2])
s.discard("a")
s.clear()
```

### What cannot be inside

```python
# {[1, 2]}               # TypeError: unhashable type: 'list'
print({(1, 2), "text"})   # ok
```

### A set is unhashable

```python
# {{1, 2}}               # TypeError
print({frozenset({1, 2})})   # ok
```

### Aliasing

```python
a = {1}
b = a
b.add(2)
print(a)                  # {1, 2}
c = a.copy()              # independent
```

---

## 5. Syntax and rules

```text
s.add(x)   s.remove(x)   s.update(it)   s.clear()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Update

```python
s = {1}
s.update({2, 3})
print(s)
```

### Example 2: Immutable twin

```python
f = frozenset([1, 2])
print(hasattr(f, "add"))
```

### Example 3: Alias

```python
a = {1}
b = a
b.add(9)
print(a)
```

### Example 4: Practice

Try adding a list to a set and handle the error.

---

## 8. Common mistakes

### Mistake 1: Adding unhashable items.

### Mistake 2: Using a set as a dict key.

### Mistake 3: Forgetting aliasing.

---

## 9. Edge cases

### 1. Changing items while iterating raises `RuntimeError`.

### 2. `frozenset` is hashable.

### 3. Sets are not thread-safe for concurrent changes without a lock.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| frozenset | Immutable version |
| Adding Elements | add, update |
| Mutable Data Types | General idea |
| Hashable Dictionary Keys | Rules |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can mutate sets safely.
- [ ] I know the hashability rule.

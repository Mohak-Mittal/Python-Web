---
title: "Deep Copy"
type: python-concept
level: 2
topic: 9
tags: [deep-copy]
---

## 1. What is it?

**A deep copy creates a new list and also copies all nested objects, so nothing is shared with the original.**

```python
import copy

a = 1, 2], [3
b = copy.deepcopy(a)
b[0].append(99)
print(a)
print(b)
```

Output:

```text
1, 2], [3
1, 2, 99], [3
```

---

## 2. Why does it exist?

When data is nested, a shallow copy still shares inner items. A deep copy makes the two structures fully independent.

---

## 3. When should I use it?

Use it for nested lists, dictionaries of lists, or objects that contain mutable parts that you plan to modify separately.

---

## 4. How does it work?

```python
import copy

original = {"scores": [1, 2], "tags": ["x"]}
clone = copy.deepcopy(original)
clone["scores"].append(3)
print(original["scores"])        # [1, 2]
```

### Cost

It is slower and uses more memory, because everything is copied recursively.

### Cycles are handled

```python
a = [1]
a.append(a)                      # list contains itself
b = copy.deepcopy(a)             # works
```

### Custom control

Classes can define `__deepcopy__` to control copying.

---

## 5. Syntax and rules

```text
import copy
copy.deepcopy(obj)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Matrix

```python
import copy
m = 0, 0], [0, 0
n = copy.deepcopy(m)
n[0][0] = 1
print(m)
```

### Example 2: Compare to shallow

```python
import copy
x = 1], [2
print(copy.copy(x)[0] is x[0], copy.deepcopy(x)[0] is x[0])
```

Output:

```text
True False
```

### Example 3: Safe undo

```python
import copy
state = {"items": [1, 2]}
backup = copy.deepcopy(state)
state["items"].append(3)
state = backup
```

### Example 4: Practice

Deep copy a list of dictionaries and change a value in the copy only.

---

## 8. Common mistakes

### Mistake 1: Using shallow copy for nested data.

### Mistake 2: Deep copying huge structures unnecessarily.

### Mistake 3: Deep copying objects that hold resources (files, sockets).

---

## 9. Edge cases

### 1. Immutable items may be shared even in a deep copy.

### 2. Recursive structures are supported.

### 3. Some objects cannot be deep-copied.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Shallow Copy | Outer copy only |
| List Aliasing | Same object |
| copy module | Tools |
| Nested Lists | Typical case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can deep copy nested data.
- [ ] I know the cost and limits.

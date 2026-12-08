---
title: "append()"
type: python-method
level: 2
topic: 9
tags: [append]
---

## 1. What is it?

**`append()` adds one item to the end of a list. It changes the list in place and returns `None`.**

```python
x = [1, 2]
x.append(3)
print(x)
```

Output:

```text
[1, 2, 3]
```

---

## 2. Why does it exist?

Building lists step by step is the most common list task.

---

## 3. When should I use it?

Use `append` to add a single item. Use `extend` to add many items.

---

## 4. How does it work?

```python
names = []
names.append("Asha")
names.append("Ravi")
print(names)              # ['Asha', 'Ravi']

x = [1]
x.append([2, 3])          # the whole list becomes ONE item
print(x)                  # [1, [2, 3]]

y = x.append(4)
print(y)                  # None
```

It is fast: amortised O(1).

---

## 5. Syntax and rules

```text
list.append(item)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `item` | Any object to add at the end |

Returns `None`.

---

## 7. My practical examples

### Example 1: Collect

```python
evens = []
for n in range(10):
    if n % 2 == 0:
        evens.append(n)
print(evens)
```

### Example 2: Stack push

```python
stack = []
stack.append("a")
stack.append("b")
print(stack.pop())
```

### Example 3: Nested item

```python
rows = []
rows.append(["x", 1])
print(rows)
```

### Example 4: Practice

Read words from the user until they type `"stop"` and store them.

---

## 8. Common mistakes

### Mistake 1: `x = x.append(1)`

Sets `x` to `None`.

### Mistake 2: Using `append` instead of `extend`

Nested list.

### Mistake 3: Appending to a tuple or string

They have no `append`.

---

## 9. Edge cases

### 1. Appending the list to itself makes a cycle.

### 2. Appends one item only.

### 3. Aliases see the change.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| extend() | Add many items |
| insert() | Add at a position |
| pop() | Remove the last |
| Adding Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build lists with `append`.
- [ ] I never assign its result.

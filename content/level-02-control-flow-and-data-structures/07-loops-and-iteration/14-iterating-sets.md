---
title: "Iterating Sets"
type: python-concept
level: 2
topic: 7
tags: [iterating-sets]
---

## 1. What is it?

**Iterating a set visits each unique item once, in no guaranteed order.**

```python
colours = {"red", "green", "blue"}
for c in colours:
    print(c)
```

The order may differ from the order you wrote.

---

## 2. Why does it exist?

Sets remove duplicates; you often want to process each unique value.

---

## 3. When should I use it?

Use it for processing unique items. If you need a stable order, sort first.

---

## 4. How does it work?

```python
unique = {3, 1, 2}
for n in unique:
    print(n)
```

### Sorted for predictable output

```python
for n in sorted(unique):
    print(n)
```

Output:

```text
1
2
3
```

### Not indexable

```python
# unique[0]      # TypeError
```

### Do not change the set while looping

```python
for n in list(unique):
    if n > 1:
        unique.discard(n)
```

---

## 5. Syntax and rules

```text
for item in my_set:
for item in sorted(my_set):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unique words

```python
words = "to be or not to be".split()
for w in sorted(set(words)):
    print(w)
```

### Example 2: Common items

```python
a, b = {1, 2, 3}, {2, 3, 4}
for x in a & b:
    print(x)
```

### Example 3: Count unique

```python
print(len(set("banana")))
```

Output:

```text
3
```

### Example 4: Practice

Print each unique letter of a sentence in alphabetical order.

---

## 8. Common mistakes

### Mistake 1: Relying on order

Sets are unordered.

### Mistake 2: Changing the set while looping

`RuntimeError`.

### Mistake 3: Trying to index

Sets do not support `[ ]`.

---

## 9. Edge cases

### 1. String sets can change order between runs

Hash randomisation.

### 2. Frozen sets iterate the same way.

### 3. Empty set

No pass.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Sets in Depth | Full topic |
| sorted() | For order |
| Set Operations | Union, intersection |
| Iterating Lists | Ordered alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over sets.
- [ ] I use `sorted()` when order matters.

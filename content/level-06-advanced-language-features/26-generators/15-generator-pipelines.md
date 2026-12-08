---
title: "Generator Pipelines"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A generator pipeline chains generators so each stage lazily processes the output of the previous one.**

```python
nums = range(1, 11)
evens = (n for n in nums if n % 2 == 0)
squares = (n * n for n in evens)
print(sum(squares))
```

```text
220
```

---

## 2. Why does it exist?
Like a Unix pipe, each item flows through every stage one at a time, so memory stays tiny and stages stay simple.

---

## 4. How does it work?
```python
def read(lines):
    for line in lines:
        yield line.strip()

def non_empty(items):
    return (x for x in items if x)

def upper(items):
    return (x.upper() for x in items)

data = ["  a ", "", " b"]
print(list(upper(non_empty(read(data)))))
```

```text
['A', 'B']
```
> 🎯 **Real world:** log processing: read lines, filter errors, parse fields, aggregate, all in constant memory.

---

## 8. Common mistakes
### Mistake 1: Materialising between stages
Converting each stage to a list loses the laziness.

---

## 10. Related concepts
- Generator Expressions
- `yield from`
- Lazy Generation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

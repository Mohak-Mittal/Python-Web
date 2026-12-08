---
title: "Variable-Length Arguments"
type: python-concept
level: 3
topic: 13
tags: [variable-length-arguments]
---

## 1. What is it?

**Variable-length arguments let a function accept any number of arguments, using `*args` (positional) and `kwargs` (keyword).**

```python
def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total())
```

Output:

```text
6
0
```

---

## 2. Why does it exist?

Sometimes you do not know how many values will be passed: `print`, `max`, `sum` all work this way.

---

## 3. When should I use it?

Use them for flexible functions, wrappers and decorators that pass arguments through.

---

## 4. How does it work?

- `*args` collects extra **positional** arguments into a **tuple**.
- `**kwargs` collects extra **keyword** arguments into a **dict**.

```python
def show(*args, **kwargs):
    print(args)
    print(kwargs)

show(1, 2, a=3, b=4)
```

Output:

```text
(1, 2)
{'a': 3, 'b': 4}
```

### Passing through

```python
def wrapper(*args, **kwargs):
    return max(*args, **kwargs)

print(wrapper(3, 9, 5))
print(wrapper([1, 8, 2], key=lambda x: -x))
```

### Order in `def`

`def f(a, b=1, *args, c, d=2, **kwargs)`.

---

## 5. Syntax and rules

```text
def f(*args):
def f(**kwargs):
def f(a, *args, **kwargs):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Average

```python
def avg(*nums):
    return sum(nums) / len(nums)
print(avg(2, 4, 6))
```

### Example 2: Build text

```python
def tag(name, **attrs):
    parts = " ".join(f'{k}="{v}"' for k, v in attrs.items())
    return f"<{name} {parts}>"
print(tag("a", href="x.com", id="link"))
```

### Example 3: Spread a list

```python
nums = [3, 1, 2]
print(max(*nums))
```

### Example 4: Practice

Write `join_all(sep, *words)` that joins any number of words.

---

## 8. Common mistakes

### Mistake 1: Putting parameters after `**kwargs`.

### Mistake 2: Expecting `*args` to be a list

It is a tuple.

### Mistake 3: Forgetting `*` when passing a list on.

---

## 9. Edge cases

### 1. `args` and `kwargs` are only names by convention.

### 2. `*args` can be empty.

### 3. Only one `*args` and one `**kwargs`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| *args | Details |
| **kwargs | Details |
| Parameter Ordering | Allowed order |
| Iterable Unpacking | `*` in calls |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write flexible functions.
- [ ] I can forward arguments.

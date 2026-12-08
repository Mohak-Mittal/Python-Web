---
title: "*args"
type: python-concept
level: 3
topic: 13
tags: [args]
---

## 1. What is it?

**`*args` collects any extra positional arguments into a tuple.**

```python
def multiply(*nums):
    result = 1
    for n in nums:
        result *= n
    return result

print(multiply(2, 3, 4))
```

Output:

```text
24
```

---

## 2. Why does it exist?

It lets one function accept one value or fifty without changing its code.

---

## 3. When should I use it?

Use it when the number of positional inputs varies, or when forwarding arguments to another function.

---

## 4. How does it work?

```python
def f(first, *rest):
    return first, rest

print(f(1))              # (1, ())
print(f(1, 2, 3))        # (1, (2, 3))
```

### In a call, `*` spreads a sequence

```python
nums = [1, 2, 3]
print(multiply(*nums))        # same as multiply(1, 2, 3)
print(print(*nums, sep="-"))  # 1-2-3 then None
```

### Parameters after `*args` are keyword-only

```python
def g(*args, sep=","):
    return sep.join(map(str, args))
print(g(1, 2, 3, sep="|"))    # 1|2|3
```

### Bare `*`

```python
def h(a, *, b):        # b must be given by name
    return a + b
```

---

## 5. Syntax and rules

```text
def f(*args):
def f(a, b, *args):
f(*iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum any

```python
def add_all(*nums):
    return sum(nums)
print(add_all(1, 2, 3, 4))
```

### Example 2: First and rest

```python
def head_tail(first, *rest):
    return first, list(rest)
print(head_tail(1, 2, 3))
```

### Example 3: Forwarding

```python
def log(*args):
    print("LOG:", *args)
log("a", 1)
```

### Example 4: Practice

Write `longest(*words)` returning the longest word.

---

## 8. Common mistakes

### Mistake 1: Treating `args` as a list.

### Mistake 2: Passing a list without `*`.

### Mistake 3: Expecting parameters after `*args` to be positional.

---

## 9. Edge cases

### 1. `args` can be empty.

### 2. A bare `*` makes later parameters keyword-only.

### 3. Name `args` is only a convention.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Variable-Length Arguments | Overview |
| **kwargs | Keywords |
| Keyword-Only Parameters | After `*` |
| Starred Expressions | Unpacking |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write and call functions with `*args`.
- [ ] I know the keyword-only effect.

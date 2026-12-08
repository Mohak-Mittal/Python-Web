---
title: "NoneType"
type: python-concept
level: 1
topic: 3
tags: [nonetype]
---

## 1. What is it?

**`NoneType` is the type of the special value `None`, which means "no value" or "nothing here".**

```python
result = None
print(result)
print(type(result))
```

Output:

```text
None
<class 'NoneType'>
```

`None` is the only value of this type. There is just one `None` object in the whole program.

---

## 2. Why does it exist?

Programs often need to say "there is no answer yet" or "this does not exist." `None` clearly says so, instead of using a fake value such as `0` or `-1`.

---

## 3. When should I use it?

Use `None` for:

- Variables that will get a value later.
- Optional function arguments (default value).
- A function that found nothing.
- A function that returns nothing.

---

## 4. How does it work?

### Functions without `return` give None

```python
def greet():
    print("Hi")

value = greet()
print(value)
```

Output:

```text
Hi
None
```

### Test with `is`

```python
x = None
if x is None:
    print("no value yet")
```

Use `is None`, not `== None`.

### Safe default for mutable arguments

```python
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
```

### `None` is falsy

```python
print(bool(None))
```

Output:

```text
False
```

### Not the same as zero or empty

```python
print(None == 0)
print(None == "")
print(None == [])
```

All print `False`.

---

## 5. Syntax and rules

Rules:

1. Write `None` with capital N.
2. Compare with `is None` / `is not None`.
3. You cannot create other instances of `NoneType`.
4. `None` supports almost no operations (`None + 1` raises `TypeError`).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Search

```python
def find_index(items, target):
    for i, item in enumerate(items):
        if item == target:
            return i
    return None

print(find_index(["a", "b"], "b"))
print(find_index(["a", "b"], "z"))
```

Output:

```text
1
None
```

### Example 2: Optional argument

```python
def hello(name=None):
    if name is None:
        name = "friend"
    print("Hello,", name)

hello()
hello("Asha")
```

### Example 3: Dictionary get

```python
info = {"a": 1}
print(info.get("b"))
```

### Example 4: Practice

Write a function that returns the first even number in a list or `None` if there is none.

---

## 8. Common mistakes

### Mistake 1: Using `== None`

Prefer `is None`.

### Mistake 2: Using `None` in arithmetic

Raises `TypeError`.

### Mistake 3: Forgetting to return

A function that ends without `return` gives `None`.

---

## 9. Edge cases

### 1. `list.sort()` returns None

`x = items.sort()` makes `x` `None`.

### 2. `None` is falsy but not the only falsy value

Use `is None` when you mean exactly None.

### 3. `NoneType` cannot be called

`type(None)()` returns `None`, but it is rarely used.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Falsy Values | None is one |
| Optional | Type hint meaning value or None |
| Default arguments | Often use None |
| is operator | Identity check |
| Sentinel | A special marker value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use None as a default and as a marker.
- [ ] I always test with `is None`.
- [ ] I know functions return None by default.

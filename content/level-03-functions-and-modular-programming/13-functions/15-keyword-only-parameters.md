---
title: "Keyword-Only Parameters"
type: python-concept
level: 3
topic: 13
tags: [keyword-only-parameters]
---

## 1. What is it?

**Keyword-only parameters can be given only by name. They come after `*` or `*args` in the definition.**

```python
def connect(host, *, port=80, secure=False):
    return (host, port, secure)

print(connect("x.com", port=8080))
# connect("x.com", 8080)     # TypeError
```

---

## 2. Why does it exist?

Options such as flags are clearer and safer when the caller must name them: `save(path, True)` is unclear; `save(path, overwrite=True)` is obvious.

---

## 3. When should I use it?

Use them for optional settings, booleans and anything that should not be guessed by position.

---

## 4. How does it work?

```python
def f(a, b, *, c, d=4):
    return a, b, c, d

f(1, 2, c=3)             # ok
# f(1, 2, 3)             # TypeError: takes 2 positional arguments
# f(1, 2)                # TypeError: missing keyword-only 'c'
```

### After `*args`

```python
def g(*args, sep=" "):
    return sep.join(map(str, args))
```

### Benefits

1. Calls are self-documenting.
2. You can add new parameters later without breaking callers.
3. Prevents mistakes with many booleans.

### Required or optional

`c` above is required (no default). `d` is optional.

---

## 5. Syntax and rules

```text
def f(a, *, b, c=1):
def f(*args, key=None):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Built-in

```python
print(sorted([3, 1, 2], key=lambda x: -x))
```

### Example 2: Flags

```python
def save(path, *, overwrite=False, backup=True):
    return (path, overwrite, backup)
print(save("a.txt", overwrite=True))
```

### Example 3: Error

```python
try:
    save("a.txt", True)
except TypeError as e:
    print(e)
```

### Example 4: Practice

Write `send(to, *, subject, urgent=False)` and test valid and invalid calls.

---

## 8. Common mistakes

### Mistake 1: Passing keyword-only values positionally.

### Mistake 2: Forgetting a required keyword-only value.

### Mistake 3: Putting them before `*`.

---

## 9. Edge cases

### 1. Can be required or optional.

### 2. Appear after `*` or `*args`.

### 3. Great for boolean flags.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positional-Only Parameters | The opposite |
| Keyword Arguments | Calling style |
| Parameter Ordering | Order rules |
| *args | Variable positionals |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define keyword-only parameters.
- [ ] I use them for flags.

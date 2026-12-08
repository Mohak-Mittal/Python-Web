---
title: "UnboundLocalError"
type: python-concept
level: 4
topic: 18
tags: [unboundlocalerror]
---

## 1. What is it?

**`UnboundLocalError` is raised when a local variable is used before it has been assigned a value, usually because the function assigns to a name that also exists globally.**

```python
x = 10
def f():
    print(x)
    x = 5
try:
    f()
except UnboundLocalError as e:
    print(e)
```

Output:

```text
cannot access local variable 'x' where it is not associated with a value
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `UnboundLocalError` covers this case.

---

## 3. When should I use it?

You will meet it when assigning to a name anywhere in a function makes it local everywhere in that function.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`UnboundLocalError` inherits from `NameError`.

```python
print(UnboundLocalError.__mro__)
```

### Common causes

- Assigning to a name anywhere in a function makes it local everywhere in that function.
- Reading it before the assignment.

### How to handle it

Pass the value as a parameter, rename the local variable, or declare `global` / `nonlocal` if you really mean the outer name.

```python
def f():
    global x
    print(x)
    x = 5
```

---

## 5. Syntax and rules

```text
class UnboundLocalError(NameError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
x = 10
def f():
    print(x)
    x = 5
try:
    f()
except UnboundLocalError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    x = 10
    def f():
        print(x)
        x = 5
    try:
        f()
    except UnboundLocalError as e:
        print(e)
except UnboundLocalError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(UnboundLocalError, NameError))
```

### Example 4: Practice

Write a function that raises `UnboundLocalError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Expecting to read the global then assign a local.

### Mistake 2: Forgetting `global`.

### Mistake 3: Augmented assignment (`x += 1`) on a global.

---

## 9. Edge cases

### 1. The message differs across Python versions.

### 2. Decided at compile time.

### 3. A subclass of `NameError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| NameError | Parent |
| global / nonlocal (Level 03) | Fix |
| Local Scope (Level 03) | Rule |
| LEGB Rule (Level 03) | Lookup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `UnboundLocalError`.
- [ ] I know what usually causes it.

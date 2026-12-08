---
title: "Cell Variables"
type: python-concept
level: 3
topic: 14
tags: [cell-variables]
---

## 1. What is it?

**A cell variable is a variable of an outer function that is used by an inner function. Python stores it in a "cell" so both functions can share it.**

```python
def outer():
    count = 0                 # cell variable (used by inner)
    def inner():
        nonlocal count
        count += 1
        return count
    return inner

print(outer.__code__.co_cellvars)
```

Output:

```text
('count',)
```

---

## 2. Why does it exist?

Cells are how Python implements closures: the outer and inner functions share one cell so updates are visible to both.

---

## 3. When should I use it?

Know them when studying closures, memory, bytecode and debugging.

---

## 4. How does it work?

### Cell and free: two sides

- **Cell variable:** in the *outer* function, used by an inner function (`co_cellvars`).
- **Free variable:** in the *inner* function, taken from the outer (`co_freevars`).

```python
def outer():
    x = 1
    def inner():
        return x
    return inner

print(outer.__code__.co_cellvars)               # ('x',)
print(outer().__code__.co_freevars)             # ('x',)
```

### The cell object

```python
fn = outer()
cell = fn.__closure__[0]
print(type(cell))                  # <class 'cell'>
print(cell.cell_contents)          # 1
```

### Bytecode

Cell variables use `STORE_DEREF` / `LOAD_DEREF` instead of `STORE_FAST` / `LOAD_FAST`.

### Why cells?

Plain local variables live in the function frame and disappear when it ends. A cell lets the value outlive the frame while staying shared.

---

## 5. Syntax and rules

```text
outer.__code__.co_cellvars
inner.__code__.co_freevars
inner.__closure__[i].cell_contents
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Cell and free

```python
def make():
    msg = "hi"
    def show():
        return msg
    return show
print(make.__code__.co_cellvars, make().__code__.co_freevars)
```

### Example 2: Change a cell

```python
def box():
    v = 1
    def get(): return v
    def set_(n):
        nonlocal v
        v = n
    return get, set_
get, set_ = box()
set_(9)
print(get())
```

### Example 3: Cell contents

```python
get2, _ = box()
print(get2.__closure__[0].cell_contents)
```

### Example 4: Practice

Show with `co_cellvars` and `co_freevars` which variables are cell and free in a three-level nested function.

---

## 8. Common mistakes

### Mistake 1: Mixing up cell and free variables.

### Mistake 2: Expecting cells in top-level code.

### Mistake 3: Modifying `cell_contents` directly.

---

## 9. Edge cases

### 1. `cell_contents` is writable in Python 3.7+ but not recommended.

### 2. Empty cells raise `ValueError` when read.

### 3. Only variables used by inner functions become cells.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Free Variables | The inner side |
| Closures | What cells enable |
| nonlocal Keyword | Updating cells |
| dis | `LOAD_DEREF` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain cell versus free variables.
- [ ] I can inspect cells.

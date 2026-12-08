---
title: "LEGB Rule"
type: python-concept
level: 3
topic: 14
tags: [legb-rule]
---

## 1. What is it?

**The LEGB rule is the order in which Python searches for a name: Local, Enclosing, Global, Built-in.**

```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        x = "local"
        return x
    return inner()

print(outer())
```

Output:

```text
local
```

---

## 2. Why does it exist?

When the same name exists in several scopes, Python needs one fixed rule to decide which one to use.

---

## 3. When should I use it?

Use it to predict what a name refers to, and to debug `NameError` and shadowing.

---

## 4. How does it work?

Lookup order:

1. **L**ocal: names in the current function.
2. **E**nclosing: names in outer functions (inside-out).
3. **G**lobal: names at the top of the module.
4. **B**uilt-in: names Python provides.

The first match wins. If nothing matches: `NameError`.

```python
def f():
    print(len)           # B: built-in
x = 1
def g():
    print(x)             # G: global
def h():
    y = 2
    def i():
        print(y)         # E: enclosing
    i()
```

### Assignment decides locality

If a name is **assigned anywhere** in a function, it is local to the whole function (unless declared `global`/`nonlocal`).

```python
n = 1
def f():
    print(n)             # UnboundLocalError
    n = 2
```

### Classes are different

Class bodies have their own namespace but are skipped by LEGB for methods.

---

## 5. Syntax and rules

```text
Local -> Enclosing -> Global -> Built-in
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Four levels

```python
v = "G"
def outer():
    v = "E"
    def inner():
        return v
    return inner()
print(outer())
```

### Example 2: Built-in fallback

```python
def f():
    return sum([1, 2])
print(f())
```

### Example 3: UnboundLocalError

```python
a = 1
def g():
    try:
        print(a)
    except UnboundLocalError as e:
        print("error:", e)
    a = 2
g()
```

### Example 4: Practice

Write four functions that each get `x` from a different LEGB level.

---

## 8. Common mistakes

### Mistake 1: Forgetting that assignment makes a name local.

### Mistake 2: Expecting class scopes in the chain.

### Mistake 3: Shadowing by accident.

---

## 9. Edge cases

### 1. Comprehensions have their own local scope.

### 2. `global` and `nonlocal` change the rules.

### 3. Lookup happens at run time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Name Resolution | The process |
| Local / Enclosing / Global / Built-in | The four scopes |
| UnboundLocalError | Common error |
| global / nonlocal | Override |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can apply LEGB to predict names.
- [ ] I can explain UnboundLocalError.

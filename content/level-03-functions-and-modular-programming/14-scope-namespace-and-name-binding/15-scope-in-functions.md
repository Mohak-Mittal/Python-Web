---
title: "Scope in Functions"
type: python-concept
level: 3
topic: 14
tags: [scope-in-functions]
---

## 1. What is it?

**Scope in functions: every function call creates its own local scope, can read outer scopes, and can only assign to outer names with `global` or `nonlocal`.**

```python
total = 100

def add(n):
    local_total = total + n       # reads global
    return local_total

print(add(5), total)
```

Output:

```text
105 100
```

---

## 2. Why does it exist?

Functions are the main way Python divides code into separate scopes, so understanding them is essential.

---

## 3. When should I use it?

Use this summary whenever you wonder where a name comes from inside a function.

---

## 4. How does it work?

### Summary

| Action | Needs keyword? |
|---|---|
| Read a global or enclosing name | no |
| Assign a new local | no |
| Assign to a global | `global` |
| Assign to an enclosing name | `nonlocal` |
| Mutate a global/enclosing object (`append`, ...) | no |

```python
data = []
def add(x):
    data.append(x)       # mutates, no keyword needed

n = 0
def inc():
    global n
    n += 1               # rebinding needs `global`
```

### Parameters

Parameters are local names. Changing them does not change the caller's variable, but mutating a mutable argument does.

### Recursion

Each recursive call has its own scope.

```python
def f(n):
    x = n
    if n > 0:
        f(n - 1)
    return x
print(f(3))              # 3
```

### Nested functions

Inner functions see outer variables; outer functions cannot see inner ones.

---

## 5. Syntax and rules

```text
def f(params):
    local = ...
    global g
    nonlocal e
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Isolation

```python
def f():
    x = 1
def g():
    x = 2
f(); g()
```

### Example 2: Mutate vs rebind

```python
nums = [1]
def m():
    nums.append(2)
def r():
    nums = [9]
m(); r()
print(nums)
```

### Example 3: Parameters

```python
def change(a, lst):
    a += 1
    lst.append(1)
x, y = 5, []
change(x, y)
print(x, y)
```

### Example 4: Practice

Predict and then run the output of a function that mixes global reads, local assignment and mutation.

---

## 8. Common mistakes

### Mistake 1: Assuming parameter rebinding affects the caller.

### Mistake 2: Forgetting the mutate-vs-rebind difference.

### Mistake 3: Unintended globals.

---

## 9. Edge cases

### 1. Recursive calls have separate scopes.

### 2. Default arguments are evaluated in the defining scope.

### 3. Local names are fixed at compile time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Local Scope | Inside |
| global / nonlocal | Overrides |
| LEGB Rule | Lookup |
| Mutable Data Types | Mutation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can predict scope behaviour in functions.
- [ ] I know mutate versus rebind.

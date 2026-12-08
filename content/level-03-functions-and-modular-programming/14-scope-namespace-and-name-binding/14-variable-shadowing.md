---
title: "Variable Shadowing"
type: python-concept
level: 3
topic: 14
tags: [variable-shadowing]
---

## 1. What is it?

**Variable shadowing is when a name in an inner scope hides a name with the same spelling in an outer scope (or a built-in).**

```python
name = "global"

def show():
    name = "local"        # shadows the global
    return name

print(show(), name)
```

Output:

```text
local global
```

---

## 2. Why does it exist?

Understanding shadowing prevents confusing bugs where a variable is not what you think.

---

## 3. When should I use it?

Watch for it with built-in names (`list`, `id`, `max`) and when reusing common names like `data` and `result` in nested functions.

---

## 4. How does it work?

### Common bug: shadowing built-ins

```python
sum = 0
for n in [1, 2, 3]:
    sum += n
# sum([1, 2])      # TypeError: 'int' object is not callable
del sum
```

### Shadowing in functions

```python
x = 1
def f(x):             # parameter shadows global x
    return x * 2
print(f(10), x)       # 20 1
```

### Loop variable overwrites

```python
i = "keep me"
for i in range(3):
    pass
print(i)              # 2
```

### Comprehension variables are local

```python
y = "outer"
nums = [y for y in range(3)]
print(y)              # outer
```

### Detect

Linters (flake8, pylint, ruff) warn about shadowed built-ins and names.

### Avoid

Use specific names (`total_price`, `user_list`) and avoid built-in names.

---

## 5. Syntax and rules

```text
inner_name hides outer_name with the same spelling
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Built-in hidden

```python
list = [1]
try:
    list("ab")
except TypeError as e:
    print(e)
del list
print(list("ab"))
```

### Example 2: Parameter shadows global

```python
count = 5
def add(count):
    return count + 1
print(add(1), count)
```

### Example 3: Nested

```python
v = "A"
def outer():
    v = "B"
    def inner():
        v = "C"
        return v
    return inner(), v
print(outer(), v)
```

### Example 4: Practice

Find and rename shadowed names in a short program.

---

## 8. Common mistakes

### Mistake 1: Naming variables `list`, `dict`, `str`, `id`, `max`, `min`, `sum`, `input`.

### Mistake 2: Reusing the same name in nested functions.

### Mistake 3: Overwriting a loop variable you need later.

---

## 9. Edge cases

### 1. `del name` restores the outer name or built-in.

### 2. Class attributes can shadow built-ins.

### 3. Linters catch many cases.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Built-in Scope | Names to avoid |
| LEGB Rule | How shadowing arises |
| Name Binding | Rebinding |
| Naming Conventions | Better names |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can spot and avoid shadowing.
- [ ] I choose specific names.

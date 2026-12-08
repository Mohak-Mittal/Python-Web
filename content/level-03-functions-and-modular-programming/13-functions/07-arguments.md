---
title: "Arguments"
type: python-concept
level: 3
topic: 13
tags: [arguments]
---

## 1. What is it?

**Arguments are the actual values you pass to a function when you call it.**

```python
def power(base, exp):
    return base ** exp

print(power(2, 5))          # 2 and 5 are arguments
```

---

## 2. Why does it exist?

Arguments carry the data into the function.

---

## 3. When should I use it?

Choose the style of argument that makes the call clearest: positional for obvious order, keyword for clarity.

---

## 4. How does it work?

### Ways to pass arguments

```python
power(2, 5)                    # positional
power(exp=5, base=2)           # keyword (order free)
power(2, exp=5)                # mixed (positional first)
power(*(2, 5))                 # unpacked sequence
power(**{"base": 2, "exp": 5}) # unpacked mapping
```

### Arguments are passed by object reference

The parameter name refers to **the same object** as the argument.

```python
def add_item(lst):
    lst.append("x")        # changes the caller's list

data = []
add_item(data)
print(data)                # ['x']

def reset(lst):
    lst = []               # only rebinds the local name

reset(data)
print(data)                # ['x'] (unchanged)
```

### Errors

```python
# power(2)                 # TypeError: missing 1 required positional argument
# power(2, 3, 4)           # TypeError: takes 2 positional arguments but 3 were given
# power(2, 3, base=1)      # TypeError: multiple values for argument 'base'
```

---

## 5. Syntax and rules

```text
f(1, 2)
f(a=1, b=2)
f(*args, **kwargs)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mixed

```python
def info(name, age, city="Delhi"):
    return f"{name}, {age}, {city}"
print(info("Asha", 21))
print(info("Ravi", city="Pune", age=25))
```

### Example 2: Mutable argument

```python
def add_zero(nums):
    nums.append(0)

x = [1]
add_zero(x)
print(x)
```

### Example 3: Unpack

```python
args = ("Meena", 30)
print(info(*args))
```

### Example 4: Practice

Trigger and fix each of the three TypeError cases above.

---

## 8. Common mistakes

### Mistake 1: Giving the wrong number of arguments.

### Mistake 2: Passing the same value twice (positional and keyword).

### Mistake 3: Expecting the caller's variable to be rebound.

---

## 9. Edge cases

### 1. Python is neither pure pass-by-value nor pass-by-reference

It passes object references.

### 2. Mutable arguments can be changed inside the function.

### 3. Immutable arguments cannot.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positional Arguments | By order |
| Keyword Arguments | By name |
| Mutable Data Types | Why changes leak out |
| Parameters | The names in `def` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pass arguments in all styles.
- [ ] I understand object-reference passing.

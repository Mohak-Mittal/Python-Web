---
title: "Function Calling"
type: python-concept
level: 3
topic: 13
tags: [function-calling]
---

## 1. What is it?

**Function calling means running a function by writing its name followed by brackets with arguments.**

```python
def power(base, exp):
    return base ** exp

print(power(2, 10))
```

Output:

```text
1024
```

---

## 2. Why does it exist?

A definition only describes the work. A call does it.

---

## 3. When should I use it?

Call a function whenever you need its result or its action.

---

## 4. How does it work?

What happens on a call:

1. Python evaluates the function expression and the arguments (left to right).
2. It creates a new **local scope**.
3. Arguments are bound to parameters.
4. The body runs until `return` (or the end).
5. The returned value replaces the call expression.

```python
result = power(2, 3) + power(1, 5)     # 8 + 1
print(result)                          # 9
```

### Without brackets: not a call

```python
f = power              # just another name for the function
print(f(3, 2))         # 9
print(power)           # <function power at 0x...>
```

### Ways to pass arguments

```python
power(2, 3)                    # positional
power(base=2, exp=3)           # keyword
power(*[2, 3])                 # unpack a list
power(**{"base": 2, "exp": 3}) # unpack a dict
```

### Calling methods and callables

```python
"abc".upper()
callable(power)                # True
```

---

## 5. Syntax and rules

```text
function(arg1, arg2)
function(name=value)
function(*sequence, **mapping)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Nested calls

```python
print(max(len("hi"), len("python")))
```

### Example 2: Use the result

```python
total = sum([1, 2, 3]) * 2
print(total)
```

### Example 3: Store a function

```python
ops = {"sq": lambda x: x * x}
print(ops["sq"](5))
```

### Example 4: Practice

Call a function with positional, keyword and unpacked arguments and compare the results.

---

## 8. Common mistakes

### Mistake 1: Forgetting the brackets

You get the function object.

### Mistake 2: Wrong number of arguments

`TypeError`.

### Mistake 3: Ignoring the return value.

---

## 9. Edge cases

### 1. Arguments are evaluated before the call.

### 2. Calls can be chained: `f(1)(2)`.

### 3. Recursion depth is limited.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arguments | What you pass in |
| Parameters | What the function names |
| Function Definition | Making it |
| return Statement | What comes back |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can call functions in every style.
- [ ] I know what happens during a call.

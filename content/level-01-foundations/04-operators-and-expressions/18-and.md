---
title: "and"
type: python-operator
level: 1
topic: 4
tags: [and]
---

## 1. What is it?

**`and` is true only when both sides are true.**

```python
print(True and True)     # True
print(True and False)    # False
```

For other values, `a and b` returns `a` if `a` is falsy, otherwise `b`.

---

## 2. Why does it exist?

"Both conditions must hold" is a common rule: logged in **and** has permission.

---

## 3. When should I use it?

Use `and` to require several conditions, or to guard an expression (do the second part only if the first is true).

---

## 4. How does it work?

### Basics

```python
age = 22
salary = 40000
print(age > 18 and salary > 30000)   # True
```

### Returns an operand

```python
print(0 and 5)        # 0
print(3 and 5)        # 5
print("" and "x")     # ''
print([1] and "ok")   # ok
```

### Short-circuit

If the left side is falsy, Python does not evaluate the right side.

```python
items = []
if items and items[0] == "a":
    print("first is a")
else:
    print("safe, no error")
```

### Many conditions

```python
x = 5
print(1 < x and x < 10 and x != 7)
```

---

## 5. Syntax and rules

```text
a and b
```

---

## 6. Parameters and return values

Returns `a` if `a` is falsy, else `b`.

---

## 7. My practical examples

### Example 1: Access rule

```python
logged_in = True
is_admin = False
print("Admin panel" if logged_in and is_admin else "No access")
```

### Example 2: Guard against errors

```python
data = None
value = data and data.get("name")
print(value)
```

### Example 3: Triangle sides

```python
a, b, c = 3, 4, 5
print(a > 0 and b > 0 and c > 0 and a + b > c)
```

### Example 4: Practice

Check if a number is between 10 and 20 and is odd.

---

## 8. Common mistakes

### Mistake 1: Using `&` instead of `and`

`&` is bitwise and has different precedence.

### Mistake 2: `if x > 1 and < 5`

Invalid. Write `1 < x < 5`.

### Mistake 3: Expecting a bool back

`"a" and "b"` gives `"b"`.

---

## 9. Edge cases

### 1. Short-circuit hides side effects

A function on the right may not be called.

### 2. Empty containers stop the chain

`[] and x` returns `[]`.

### 3. `all()` is the many-item version

`all([a, b, c])`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| or | At least one |
| not | Reverse |
| all() | Many conditions |
| Short-Circuit Evaluation | Early stop |
| Bitwise AND (&) | Different operator |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can combine conditions with `and`.
- [ ] I know what `and` returns.
- [ ] I can use it as a guard.

---
title: "ValueError"
type: python-concept
level: 4
topic: 18
tags: [valueerror]
---

## 1. What is it?

**`ValueError` is raised when a function receives an argument of the right type but an inappropriate value.**

```python
try:
    int('abc')
except ValueError as e:
    print(e)
```

Output:

```text
invalid literal for int() with base 10: 'abc'
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `ValueError` covers this case.

---

## 3. When should I use it?

You will meet it when converting non-numeric text (`int('x')`).. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`ValueError` inherits from `Exception`.

```python
print(ValueError.__mro__)
```

### Common causes

- Converting non-numeric text (`int('x')`).
- Unpacking the wrong number of items.
- `math.sqrt(-1)`.
- Removing a missing item from a list (`list.remove`).
- Out-of-range arguments.

### How to handle it

Validate input before converting, or catch `ValueError` and ask again.

```python
while True:
    try:
        n = int(input('Number: '))
        break
    except ValueError:
        print('Digits only, please')
```

---

## 5. Syntax and rules

```text
class ValueError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    int('abc')
except ValueError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        int('abc')
    except ValueError as e:
        print(e)
except ValueError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(ValueError, Exception))
```

### Example 4: Practice

Write a function that raises `ValueError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Not validating user input.

### Mistake 2: Confusing with `TypeError`.

### Mistake 3: Raising `Exception` instead of `ValueError` in your functions.

---

## 9. Edge cases

### 1. `UnicodeError` is a subclass.

### 2. Raise it in your own code for invalid values.

### 3. Tuple unpacking size errors are `ValueError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| TypeError | Wrong type |
| UnicodeError | Subclass |
| raise Statement | Raising it yourself |
| input() / int() | Common sources |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `ValueError`.
- [ ] I know what usually causes it.

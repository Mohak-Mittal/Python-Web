---
title: "KeyError"
type: python-concept
level: 4
topic: 18
tags: [keyerror]
---

## 1. What is it?

**`KeyError` is raised when a dictionary (or mapping) lookup uses a key that does not exist.**

```python
try:
    {'a': 1}['b']
except KeyError as e:
    print('missing key:', e)
```

Output:

```text
missing key: 'b'
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `KeyError` covers this case.

---

## 3. When should I use it?

You will meet it when typos in keys.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`KeyError` inherits from `LookupError`.

```python
print(KeyError.__mro__)
```

### Common causes

- Typos in keys.
- Reading a key before it was set.
- Case differences (`'Name'` vs `'name'`).
- Using `int` keys where `str` keys are stored.

### How to handle it

Use `d.get(key, default)`, check `key in d`, `setdefault` or `defaultdict`.

```python
value = config.get('port', 8080)
```

---

## 5. Syntax and rules

```text
class KeyError(LookupError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    {'a': 1}['b']
except KeyError as e:
    print('missing key:', e)
```

### Example 2: Catch it

```python
try:
    try:
        {'a': 1}['b']
    except KeyError as e:
        print('missing key:', e)
except KeyError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(KeyError, LookupError))
```

### Example 4: Practice

Write a function that raises `KeyError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Using `d[key]` for optional data.

### Mistake 2: Wrong key type.

### Mistake 3: Catching `KeyError` too broadly around big blocks.

---

## 9. Edge cases

### 1. The key is in `e.args[0]`.

### 2. `str(KeyError('a'))` shows quotes.

### 3. Also raised by `del d[key]` and `set.remove`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LookupError | Parent |
| dict.get() | Safe read |
| defaultdict | Automatic defaults |
| Dictionaries (Level 02) | The type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `KeyError`.
- [ ] I know what usually causes it.

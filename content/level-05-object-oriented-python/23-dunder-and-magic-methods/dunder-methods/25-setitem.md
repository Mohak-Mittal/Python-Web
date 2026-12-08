---
title: "__setitem__()"
type: python-method
level: 5
topic: 23
tags: [setitem]
---

## 1. What is it?

**`__setitem__(self, key, value)` defines item assignment: `obj[key] = value`.**

```python
class Registry:
    def __init__(self): self._data = {}
    def __setitem__(self, key, value):
        self._data[key.lower()] = value
    def __getitem__(self, key): return self._data[key.lower()]

r = Registry()
r["Name"] = "Asha"
print(r["NAME"])
```

```text
Asha
```

---

## 2. Why does it exist?

It lets you validate, convert or track values when they are stored, while keeping the familiar bracket syntax.

---

## 3. When should I use it?

Define it for mutable containers, tables and mapping-like objects.

---

## 4. How does it work?

### What runs for `obj[k] = v`

`type(obj).__setitem__(obj, k, v)`. The return value is ignored.

### Slice assignment

```python
class Bag:
    def __init__(self, items): self.items = list(items)
    def __setitem__(self, key, value): self.items[key] = value

b = Bag([1, 2, 3, 4])
b[0] = 10
b[1:3] = [20, 30, 40]
print(b.items)
```

```text
[10, 20, 30, 40, 4]
```

### Augmented assignment

`obj[k] += 1` runs `__getitem__` then `__setitem__`:

```python
class Counter:
    def __init__(self): self.d = {}
    def __getitem__(self, k):
        print("get", k)
        return self.d.get(k, 0)
    def __setitem__(self, k, v):
        print("set", k, v)
        self.d[k] = v

c = Counter()
c["a"] += 1
```

```text
get a
set a 1
```

---

## 5. Syntax and rules

```python
def __setitem__(self, key, value) -> None:
    ...
```

---

## 6. Parameters and return values

- `key`: index or key.
- `value`: the new value.
- Return value ignored.

---

## 7. My practical examples

### Example 1: Validation

```python
class Scores:
    def __init__(self): self.d = {}
    def __setitem__(self, name, v):
        if not 0 <= v <= 100:
            raise ValueError("score must be 0-100")
        self.d[name] = v

s = Scores()
s["Asha"] = 90
print(s.d)
```

```text
{'Asha': 90}
```

### Example 2: Invalid

```python
s["Ravi"] = 150
```

```text
ValueError: score must be 0-100
```

### Example 3: Immutable objects refuse

```python
t = (1, 2)
t[0] = 9
```

```text
TypeError: 'tuple' object does not support item assignment
```

### Example 4: Practice

Create a `Matrix` supporting `m[r, c] = value` with bounds checks.

---

## 8. Common mistakes

### Mistake 1: Returning a value.

The return value is ignored; do not expect `x = (obj[k] = v)`. Assignment is a statement.

### Mistake 2: Not supporting slices.

`obj[1:3] = [..]` passes a `slice` as `key`; delegate to the list or handle it.

### Mistake 3: Forgetting `__getitem__` for `+=`.

`obj[k] += 1` needs both methods.

### Mistake 4: Storing the key un-normalised.

If lookups lower-case keys but storing does not, the same key is stored twice.

---

## 9. Edge cases

### 1. `__setitem__` is also used by `del`-free updates like `d[k] |= x`.

In-place operators call get then set.

### 2. Mapping vs sequence errors.

Sequences raise `IndexError` for bad positions; mappings usually accept new keys.

### 3. `collections.UserDict`.

Subclass it to inherit consistent behaviour; subclassing `dict` directly does not route `update()` through your `__setitem__`.

### 4. Tuples and strings are immutable.

They define no `__setitem__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getitem__() | Read |
| __delitem__() | Delete |
| Dictionaries | Built-in mapping |
| collections | `UserDict` |
| Magic Methods and Operator Overloading | Augmented assignment |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate values in `__setitem__`.
- [ ] I can explain how augmented assignment uses get and set.

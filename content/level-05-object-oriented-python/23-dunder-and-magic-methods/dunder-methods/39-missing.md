---
title: "__missing__()"
type: python-method
level: 5
topic: 23
tags: [missing]
---

## 1. What is it?

**`__missing__(self, key)` is a hook that `dict` subclasses can define. Python calls it when `d[key]` is asked for a key that is not in the dictionary.**

```python
class DefaultZero(dict):
    def __missing__(self, key):
        return 0

d = DefaultZero(a=1)
print(d["a"], d["zzz"])
print(dict(d))
```

```text
1 0
{'a': 1}
```

---

## 2. Why does it exist?

It provides smart defaults for missing keys without changing every place that reads the dictionary. It is how `collections.defaultdict` works.

---

## 3. When should I use it?

Use it in `dict` subclasses for defaults, computed values, case-insensitive keys or lazy loading. For simple counting, `collections.Counter` or `defaultdict` already exists.

---

## 4. How does it work?

### Who calls it?

Only `dict.__getitem__` (so `d[key]`) calls `__missing__`. These do **not**: `d.get(key)`, `key in d`, `d.setdefault`.

```python
print(d.get("q"), "q" in d)
```

```text
None False
```

### Storing the value

`__missing__` does not store anything by default. Do it yourself if you want a cache:

```python
class Squares(dict):
    def __missing__(self, key):
        value = key * key
        self[key] = value
        return value

s = Squares()
print(s[5], dict(s))
```

```text
25 {5: 25}
```

### Like defaultdict

```python
from collections import defaultdict
dd = defaultdict(list)
dd["a"].append(1)
print(dict(dd))
```

```text
{'a': [1]}
```

### Raise `KeyError` to refuse

```python
class Strict(dict):
    def __missing__(self, key):
        raise KeyError(f"no setting named {key!r}")
try:
    Strict()["x"]
except KeyError as e:
    print(e)
```

```text
"no setting named 'x'"
```

---

## 5. Syntax and rules

```python
class MyDict(dict):
    def __missing__(self, key):
        return default_or_computed
```

---

## 6. Parameters and return values

- `key`: the missing key; returns a value (or raises `KeyError`).

---

## 7. My practical examples

### Example 1: Case-insensitive fallback

```python
class CI(dict):
    def __missing__(self, key):
        if isinstance(key, str) and key.lower() in self:
            return self[key.lower()]
        raise KeyError(key)

c = CI(name="Asha")
print(c["NAME"])
```

```text
Asha
```

### Example 2: Tuple keys with a fallback

```python
class Grid(dict):
    def __missing__(self, pos): return "."
g = Grid({(0, 0): "X"})
print(g[(0, 0)], g[(1, 1)], len(g))
```

```text
X . 1
```

### Example 3: Plain dict raises KeyError

```python
{}["a"]
```

```text
KeyError: 'a'
```

### Example 4: Practice

Create `Translations(dict)` that returns the key itself when no translation exists.

---

## 8. Common mistakes

### Mistake 1: Using it on a class that is not a `dict` subclass.

`__missing__` is only called by `dict.__getitem__`; other classes ignore it.

### Mistake 2: Expecting `.get()` to call it.

`get`, `in` and `setdefault` do not. Only `d[key]` does.

### Mistake 3: Forgetting to store computed values.

Without `self[key] = value` the work repeats on every access.

### Mistake 4: Mutating while iterating.

Storing values inside `__missing__` during iteration of the same dict raises `RuntimeError`.

---

## 9. Edge cases

### 1. `defaultdict` uses `default_factory`.

Its `__missing__` calls the factory and stores the result.

### 2. Does not apply to `__contains__`.

`key in d` stays `False` until the value is stored.

### 3. `UserDict` also supports it.

`collections.UserDict.__getitem__` checks for `__missing__`.

### 4. Returned values are not copied.

A mutable default object returned from `__missing__` is shared if you return the same instance.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getitem__() | Triggers it |
| defaultdict | Built-in use |
| Dictionaries | Base type |
| collections | `Counter`, `UserDict` |
| __contains__() | Not affected |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a dict subclass with `__missing__`.
- [ ] I can explain which calls trigger it.

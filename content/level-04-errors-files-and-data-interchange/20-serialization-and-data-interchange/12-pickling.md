---
title: "Pickling"
type: python-concept
level: 4
topic: 20
tags: [pickling]
---

## 1. What is it?

**Pickling is the act of converting an object to a byte stream with `pickle.dump()` or `pickle.dumps()`.**

```python
import pickle

obj = {"a": [1, 2, 3], "t": (4, 5)}
data = pickle.dumps(obj, protocol=pickle.HIGHEST_PROTOCOL)
print(type(data), len(data))
```

---

## 2. Why does it exist?

To save an object or send it to another Python process, it has to become bytes.

---

## 3. When should I use it?

Use it for trusted internal storage and for passing objects between processes (`multiprocessing` does this automatically).

---

## 4. How does it work?

### Writing

```python
with open("obj.pkl", "wb") as f:
    pickle.dump(obj, f, protocol=pickle.HIGHEST_PROTOCOL)
```

### What gets stored

For instances, Python stores the class name and the `__dict__` state. The class's code is **not** stored.

### Controlling pickling

```python
class Connection:
    def __init__(self, url):
        self.url = url
        self.socket = open_socket(url)        # not picklable

    def __getstate__(self):
        state = self.__dict__.copy()
        del state["socket"]
        return state

    def __setstate__(self, state):
        self.__dict__.update(state)
        self.socket = open_socket(self.url)
```

### `__reduce__`

Gives full control over how an object is rebuilt.

### Shared references

```python
a = [1]
data = pickle.dumps([a, a])
x, y = pickle.loads(data)
print(x is y)         # True
```

### Large data

Protocol 5 supports out-of-band buffers for efficient NumPy-like transfers.

### Errors

`pickle.PicklingError`, `TypeError: cannot pickle '...' object`.

---

## 5. Syntax and rules

```text
pickle.dump(obj, file, protocol=None)   __getstate__   __setstate__   __reduce__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Size

```python
import pickle
print(len(pickle.dumps(list(range(10)))))
```

### Example 2: Shared refs

```python
import pickle
a = [1]
x, y = pickle.loads(pickle.dumps([a, a]))
print(x is y)
```

### Example 3: Exclude a field

```python
class Job:
    def __init__(self):
        self.name = "x"
        self.cache = {1: 2}
    def __getstate__(self):
        d = self.__dict__.copy()
        d["cache"] = {}
        return d
import pickle
print(pickle.loads(pickle.dumps(Job())).cache)
```

### Example 4: Practice

Make a class with an unpicklable attribute picklable with `__getstate__`/`__setstate__`.

---

## 8. Common mistakes

### Mistake 1: Pickling objects that hold open resources.

### Mistake 2: Using the default protocol across versions blindly.

### Mistake 3: Pickling lambdas or nested functions.

---

## 9. Edge cases

### 1. Functions are pickled by reference (module + name).

### 2. `copyreg` registers custom reducers.

### 3. `dill` and `cloudpickle` handle more cases.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pickle | Overview |
| Unpickling | The reverse |
| Pickle Security | Danger |
| Classes (Level 05) | Special methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pickle objects and control the state.
- [ ] I know the limits.

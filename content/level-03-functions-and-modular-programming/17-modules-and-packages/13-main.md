---
title: "__main__"
type: python-concept
level: 3
topic: 17
tags: [main]
---

## 1. What is it?

**`__main__` is the name of the top-level scope: the script (or module) Python runs first. It is the value of `__name__` for the entry point.**

```python
import __main__
print(__main__.__name__)
```

---

## 2. Why does it exist?

Python needs a name for "the program being run". `__main__` is that name.

---

## 3. When should I use it?

Know it for entry points, `python -m package`, `__main__.py` files and interactive sessions.

---

## 4. How does it work?

### In scripts

```python
# script.py
def main():
    print("start")

if __name__ == "__main__":
    main()
```

### Packages with `__main__.py`

```text
mytool/
├── __init__.py
└── __main__.py
```

```text
python -m mytool       # runs mytool/__main__.py
```

### The module object

```python
import __main__
print(hasattr(__main__, "__file__"))
```

### Interactive

In the REPL, `__name__ == "__main__"` too.

### `sys.modules`

```python
import sys
print(sys.modules["__main__"] is __import__("__main__"))
```

### Multiprocessing note

On some platforms child processes import the main module, so guard entry code with `if __name__ == "__main__":`.

---

## 5. Syntax and rules

```text
python script.py
python -m package
package/__main__.py
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Entry point

```python
def main():
    print("hello")
if __name__ == "__main__":
    main()
```

### Example 2: Find the main module

```python
import sys
print(sys.modules["__main__"].__name__)
```

### Example 3: `__main__.py`

```text
# tool/__main__.py
# from .cli import run
# run()
```

### Example 4: Practice

Create a package with `__main__.py` and run it with `python -m`.

---

## 8. Common mistakes

### Mistake 1: Putting run code at top level (it runs on import).

### Mistake 2: Missing the guard when using multiprocessing.

### Mistake 3: Confusing `__main__` with `main()`.

---

## 9. Edge cases

### 1. `__main__` appears in `sys.modules`.

### 2. `__main__.py` makes a package runnable.

### 3. The REPL is also `__main__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __name__ | The variable |
| if __name__ == '__main__' | The guard |
| python -m | Run modules |
| sys.modules | Contains `__main__` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand `__main__`.
- [ ] I can make a package runnable.

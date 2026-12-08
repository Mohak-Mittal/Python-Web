---
title: "if __name__ == '__main__'"
type: python-concept
level: 3
topic: 17
tags: [if-name-main]
---

## 1. What is it?

**`if __name__ == "__main__":` is the standard way to run code only when a file is executed directly, not when it is imported.**

```python
def greet():
    print("Hello!")

if __name__ == "__main__":
    greet()
```

---

## 2. Why does it exist?

A file can be both a reusable module and a runnable script. Importing it must not start the program.

---

## 3. When should I use it?

Use it in every script that also defines functions or classes other files may import (including for tests).

---

## 4. How does it work?

### How it works

- Run directly: `__name__ == "__main__"` is true, so the block runs.
- Imported: `__name__` is the module name, so the block is skipped.

### Typical structure

```python
"""Tools for temperatures."""

def to_f(c):
    return c * 9 / 5 + 32

def main():
    print(to_f(100))

if __name__ == "__main__":
    main()
```

### With arguments

```python
import sys

def main(argv):
    print(argv[1:])
    return 0

if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
```

### With argparse

```python
import argparse

def main():
    p = argparse.ArgumentParser()
    p.add_argument("name")
    args = p.parse_args()
    print("Hi", args.name)

if __name__ == "__main__":
    main()
```

### Benefits

1. Importable without side effects.
2. Easier testing.
3. Required for `multiprocessing` on some platforms.

---

## 5. Syntax and rules

```text
if __name__ == "__main__":
    main()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
def add(a, b):
    return a + b

if __name__ == "__main__":
    print(add(2, 3))
```

### Example 2: Exit code

```python
import sys
def main():
    return 0
if __name__ == "__main__":
    sys.exit(main())
```

### Example 3: Quick tests

```python
if __name__ == "__main__":
    assert add(1, 1) == 2
    print("ok")
```

### Example 4: Practice

Turn a script with top-level code into a module with a `main()` function and the guard.

---

## 8. Common mistakes

### Mistake 1: Forgetting the guard (code runs on import).

### Mistake 2: Putting definitions inside the guard.

### Mistake 3: Writing `"main"` instead of `"__main__"`.

---

## 9. Edge cases

### 1. Not needed for tiny throw-away scripts.

### 2. `runpy` can run modules as `__main__`.

### 3. Tools like pytest import modules, so the guard matters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __name__ | The variable |
| __main__ | The name |
| Modules | Why it matters |
| argparse | Command-line arguments |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always add the main guard to scripts.
- [ ] I write a `main()` function.

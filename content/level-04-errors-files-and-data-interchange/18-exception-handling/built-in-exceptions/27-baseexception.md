---
title: "BaseException"
type: python-concept
level: 4
topic: 18
tags: [baseexception]
---

## 1. What is it?

**`BaseException` is the root of all exceptions. `Exception` and the system-exit exceptions (`SystemExit`, `KeyboardInterrupt`, `GeneratorExit`) inherit from it.**

```python
import sys
try:
    sys.exit(0)
except BaseException as e:
    print(type(e).__name__)
```

Output:

```text
SystemExit
```

---

## 2. Why does it exist?

Some exceptions are not errors but signals to stop: leaving the program, pressing Ctrl+C. They need a separate branch.

---

## 3. When should I use it?

Almost never catch `BaseException`. Use it only for top-level cleanup, then re-raise.

---

## 4. How does it work?

```text
BaseException
├── SystemExit
├── KeyboardInterrupt
├── GeneratorExit
├── BaseExceptionGroup
└── Exception ...
```

### Safe cleanup pattern

```python
try:
    main()
except BaseException:
    cleanup()
    raise
```

### Better: `finally`

```python
try:
    main()
finally:
    cleanup()
```

### Why not catch it

Swallowing `KeyboardInterrupt` makes programs impossible to stop with Ctrl+C.

### Custom `BaseException` subclasses

Only for exit-like signals (very rare).

---

## 5. Syntax and rules

```text
class BaseException(object)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Check

```python
print(BaseException.__subclasses__()[:3])
```

### Example 2: Bad catch

```python
try:
    raise SystemExit(2)
except BaseException as e:
    print("caught exit", e.code)
```

### Example 3: Cleanup with finally

```python
try:
    pass
finally:
    print("cleanup")
```

### Example 4: Practice

Show which of `KeyError`, `SystemExit`, `GeneratorExit` are subclasses of `Exception`.

---

## 8. Common mistakes

### Mistake 1: Catching it by accident with bare `except:`.

### Mistake 2: Swallowing Ctrl+C.

### Mistake 3: Using it for normal errors.

---

## 9. Edge cases

### 1. Bare `except:` is `except BaseException:`.

### 2. `SystemExit` carries a `code`.

### 3. Generators receive `GeneratorExit` on close.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception | The usual base |
| KeyboardInterrupt | Ctrl+C |
| SystemExit | `sys.exit()` |
| finally Clause | Safer cleanup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

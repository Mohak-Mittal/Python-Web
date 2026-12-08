---
title: "warnings Module"
type: python-concept
level: 4
topic: 18
tags: [warnings-module]
---

## 1. What is it?

**The `warnings` module issues warnings and controls how they are displayed, ignored or turned into errors.**

```python
import warnings

warnings.simplefilter("ignore")
warnings.warn("hidden")
```

---

## 2. Why does it exist?

Programs and libraries need fine control: show some warnings, silence others, fail tests on certain ones.

---

## 3. When should I use it?

Use it in libraries (to warn users) and in applications and tests (to filter warnings).

---

## 4. How does it work?

### Issuing

```python
import warnings

warnings.warn("message")                                   # UserWarning
warnings.warn("old API", DeprecationWarning, stacklevel=2)
warnings.warn("risky", RuntimeWarning)
```

### Filters

```python
warnings.simplefilter("ignore")                  # silence all
warnings.simplefilter("error")                   # warnings become exceptions
warnings.simplefilter("always")                  # show every time
warnings.filterwarnings("ignore", category=DeprecationWarning)
warnings.filterwarnings("error", message=".*deprecated.*")
```

### Actions

`"default"`, `"error"`, `"ignore"`, `"always"`, `"module"`, `"once"`.

### Temporary changes

```python
with warnings.catch_warnings():
    warnings.simplefilter("ignore")
    noisy_function()
```

### Capture for tests

```python
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    warnings.warn("x", UserWarning)
print(len(caught), caught[0].category.__name__)
```

### Command line and environment

```text
python -W ignore script.py
PYTHONWARNINGS=error python script.py
```

### Decorator-style

`warnings.deprecated` (3.13+) marks deprecated functions.

---

## 5. Syntax and rules

```text
warnings.warn()   warnings.filterwarnings()   warnings.simplefilter()
warnings.catch_warnings()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Error mode

```python
import warnings
with warnings.catch_warnings():
    warnings.simplefilter("error")
    try:
        warnings.warn("boom")
    except UserWarning as w:
        print("raised:", w)
```

### Example 2: Record

```python
import warnings
with warnings.catch_warnings(record=True) as log:
    warnings.simplefilter("always")
    warnings.warn("careful", RuntimeWarning)
print(log[0].message)
```

### Example 3: Ignore category

```python
import warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)
```

### Example 4: Practice

Write a test that asserts a function emits a `DeprecationWarning`.

---

## 8. Common mistakes

### Mistake 1: Silencing all warnings globally.

### Mistake 2: Forgetting `stacklevel`.

### Mistake 3: Not restoring filters (use `catch_warnings`).

---

## 9. Edge cases

### 1. Filters are applied in order; first match wins.

### 2. `catch_warnings` is not thread-safe.

### 3. Warnings go to stderr.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Warnings | Concept |
| DeprecationWarning (built-in note) | Common type |
| logging.captureWarnings | Send to logs |
| Testing (Level 10) | pytest.warns |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can filter and capture warnings.
- [ ] I can use `catch_warnings`.

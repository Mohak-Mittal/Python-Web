---
title: "Naming Conventions"
type: python-concept
level: 1
topic: 2
tags: [naming-conventions]
---

## 1. What is it?

**Naming conventions are agreed style rules for how to write names in Python code.**

The rules (valid vs invalid) come from the language. The *conventions* come from the community, mainly **PEP 8**. Your code works even if you ignore them, but following them makes it much easier to read.

### The standard styles

| Thing | Style | Example |
|---|---|---|
| Variable | `snake_case` | `total_price` |
| Function | `snake_case` | `calculate_tax()` |
| Constant | `UPPER_SNAKE_CASE` | `MAX_SIZE` |
| Class | `PascalCase` | `StudentRecord` |
| Module / file | short `lowercase` or `snake_case` | `utils.py` |
| Package | short `lowercase` | `mypackage` |
| Private (by convention) | leading underscore | `_helper` |

---

## 2. Why does it exist?

When everyone follows the same style, you can understand any Python project quickly. You instantly know that `Student` is a class and `student` is probably a variable.

---

## 3. When should I use it?

Follow naming conventions in **all** your code, including small scripts. Habits formed early last a lifetime.

---

## 4. How does it work?

### snake_case

Words in lowercase joined by underscores.

```python
first_name = "Asha"
def get_full_name(first, last):
    return first + " " + last
```

### PascalCase for classes

```python
class BankAccount:
    pass
```

### UPPER_CASE for constants

```python
PI = 3.14159
MAX_LOGIN_ATTEMPTS = 3
```

### Underscore patterns

| Pattern | Meaning |
|---|---|
| `_name` | Internal use (a hint to other programmers) |
| `name_` | Avoid clash with a keyword (`class_`) |
| `__name` | Name-mangled inside classes |
| `__name__` | Special "dunder" names used by Python |
| `_` | Throw-away variable |

### Good names

- Describe the purpose: `monthly_salary`, not `ms`.
- Use full words, not cryptic short forms.
- Use plural for collections: `students`, and singular for one item: `student`.
- Boolean names often start with `is_`, `has_` or `can_`.

---

## 5. Syntax and rules

Rules (PEP 8):

1. Variables and functions: lowercase with underscores.
2. Classes: capitalised words with no underscores.
3. Constants: all capitals with underscores.
4. Never use `l`, `O` or `I` as single-letter names (they look like numbers).
5. Keep names short but meaningful.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Good and poor names

```python
# poor
x = 40
y = 3
z = x * y

# better
price_per_item = 40
item_count = 3
total_cost = price_per_item * item_count
```

### Example 2: Boolean names

```python
is_logged_in = True
has_permission = False
```

### Example 3: A class with methods

```python
class ShoppingCart:
    def __init__(self):
        self._items = []

    def add_item(self, item):
        self._items.append(item)
```

### Example 4: Practice

Rename these into good style: `TotalMarks`, `calcAvg`, `maxvalue`, `student_class` (as a class name).

---

## 8. Common mistakes

### Mistake 1: Using camelCase for variables

`totalPrice` works but is not Python style. Use `total_price`.

### Mistake 2: Meaningless names

`a`, `b`, `data1` make code hard to read.

### Mistake 3: Too long names

`the_total_price_of_all_items_in_the_cart` is hard to read.

### Mistake 4: Using built-in names

Avoid `list`, `dict`, `id`, `max`, `min` as variable names.

---

## 9. Edge cases

### 1. Short names are fine in small scopes

`i` in a loop and `x`, `y` for coordinates are common.

### 2. Acronyms in class names

`HTTPServer` and `HttpServer` both appear; stay consistent.

### 3. Old libraries use other styles

The standard library has some older names that break the rules.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| PEP 8 | Python style guide |
| Identifier | A valid name |
| snake_case | Lowercase words with underscores |
| PascalCase | Capitalised words joined together |
| Constant | A value not meant to change |
| Linter | Tool such as flake8 or ruff that checks style |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I follow snake_case and PascalCase correctly.
- [ ] I name booleans with is_ or has_.
- [ ] I avoid shadowing built-ins.

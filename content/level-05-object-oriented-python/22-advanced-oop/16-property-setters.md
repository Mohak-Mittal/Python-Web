---
title: "Property Setters"
type: python-concept
level: 5
topic: 22
tags: [property-setters]
---

## 1. What is it?

**A property setter is a method, marked with `@name.setter`, that runs when you assign to the property (`obj.name = value`).**

```python
class Account:
    def __init__(self, balance):
        self.balance = balance          # goes through the setter

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("balance cannot be negative")
        self._balance = value

a = Account(100)
a.balance = 150
print(a.balance)
```

```text
150
```

---

## 2. Why does it exist?

It guards your data: validate, convert or update related values at the moment of assignment, while callers still use simple attribute syntax.

---

## 3. When should I use it?

Use it when a value has rules (range, type), needs conversion (strip text), or must keep other attributes in sync.

---

## 4. How does it work?

### Pattern

1. Store the real value in a **private** name (`_balance`).
2. The getter returns it.
3. The setter checks and stores it.

### Setting in `__init__`

Assign through the property (`self.balance = ...`), not the private name, so validation runs for the first value too.

### Conversion

```python
class User:
    def __init__(self, email):
        self.email = email
    @property
    def email(self): return self._email
    @email.setter
    def email(self, v):
        self._email = v.strip().lower()

print(User("  ASHA@Mail.COM ").email)
```

```text
asha@mail.com
```

### Keeping values in sync

```python
class Temp:
    def __init__(self, c): self.c = c
    @property
    def f(self): return self.c * 9 / 5 + 32
    @f.setter
    def f(self, value): self.c = (value - 32) * 5 / 9

t = Temp(0)
t.f = 212
print(t.c)
```

```text
100.0
```

---

## 5. Syntax and rules

```python
@property
def x(self): ...

@x.setter
def x(self, value): ...        # same name as the property
```

The setter must have the **same name** as the property.

---

## 6. Parameters and return values

- `self` and one `value` parameter.
- The return value is ignored.

---

## 7. My practical examples

### Example 1: Rejecting bad data

```python
a.balance = -5
```

```text
ValueError: balance cannot be negative
```

### Example 2: Type check

```python
class Age:
    @property
    def years(self): return self._years
    @years.setter
    def years(self, v):
        if not isinstance(v, int):
            raise TypeError("years must be int")
        self._years = v

x = Age()
x.years = 7
print(x.years)
```

```text
7
```

### Example 3: Wrong type

```python
x.years = "seven"
```

```text
TypeError: years must be int
```

### Example 4: Practice

Create a `Volume` class whose `level` setter clamps values to the range 0-100.

---

## 8. Common mistakes

### Mistake 1: Using a different name for the setter.

`@balance.setter def set_balance(...)` creates a **new** attribute called `set_balance` and leaves `balance` read-only.

### Mistake 2: Assigning to the property name inside the setter.

`self.balance = value` inside the `balance` setter recurses forever. Store in `_balance`.

### Mistake 3: Setting `_balance` directly in `__init__`.

That skips validation for the first value. Use `self.balance = balance`.

### Mistake 4: Silent clamping that surprises users.

Changing a value without telling the caller hides bugs. Raise errors unless clamping is clearly documented.

---

## 9. Edge cases

### 1. A setter runs on every assignment.

Including `+=` operations such as `a.balance += 10` (get, add, set).

### 2. Setters and `__dict__`.

Writing straight into `obj.__dict__['balance']` bypasses the setter.

### 3. Setters and dataclasses.

A dataclass field with the same name as a property needs special handling, because the default value would replace the property.

### 4. Inheritance.

To change only the setter in a child, use `@Parent.balance.setter` and keep the other parts.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Properties | Overview |
| @property | The getter |
| Property Deleters | Third part |
| Encapsulation | Why guard data |
| __setattr__() | Intercept every set |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate and convert values in a setter.
- [ ] I can avoid the recursion bug.

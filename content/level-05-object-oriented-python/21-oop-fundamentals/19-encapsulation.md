---
title: "Encapsulation"
type: python-concept
level: 5
topic: 21
tags: [encapsulation]
---

## 1. What is it?

**Encapsulation means keeping an object's data and the code that works on it together, and controlling how outside code can reach that data.**

```python
class BankAccount:
    def __init__(self, balance):
        self._balance = balance           # "internal" by convention

    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amt

    @property
    def balance(self):
        return self._balance

acct = BankAccount(100)
acct.deposit(50)
print(acct.balance)
```

```text
150
```

---

## 2. Why does it exist?

If anyone can change any value directly, bugs can come from everywhere. Encapsulation puts the rules (no negative deposits) in one place, so the object always stays in a valid state. It also lets you change the inside later without breaking users.

---

## 3. When should I use it?

Use it when values must follow rules, when you may change how data is stored, or when you want a small, clear public interface.

---

## 4. How does it work?

### Python's approach: conventions, not locks

| Style | Meaning | Real protection? |
|---|---|---|
| `name` | public | no restriction |
| `_name` | internal, "please don't touch" | none (convention) |
| `__name` | name-mangled to `_Class__name` | prevents accidental clashes, not access |

### Properties give controlled access

```python
class Temperature:
    def __init__(self, c):
        self.celsius = c

    @property
    def celsius(self):
        return self._c

    @celsius.setter
    def celsius(self, v):
        if v < -273.15:
            raise ValueError("below absolute zero")
        self._c = v

t = Temperature(20)
t.celsius = 25
print(t.celsius)
```

```text
25
```

### Mangling is not secrecy

```python
class Secret:
    def __init__(self):
        self.__code = 1234

s = Secret()
print(s._Secret__code)
```

```text
1234
```

---

## 5. Syntax and rules

```python
class C:
    def __init__(self):
        self.public = 1
        self._internal = 2
        self.__mangled = 3

    @property
    def value(self): ...
    @value.setter
    def value(self, v): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Guarded setter

```python
class Student:
    def __init__(self, marks):
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, v):
        if not 0 <= v <= 100:
            raise ValueError("marks must be 0-100")
        self._marks = v

s = Student(80)
s.marks = 95
print(s.marks)
```

```text
95
```

### Example 2: Invalid value rejected

```python
s.marks = 150
```

```text
ValueError: marks must be 0-100
```

### Example 3: Read-only attribute

```python
s2 = BankAccount(10)
s2.balance = 999
```

```text
AttributeError: property 'balance' of 'BankAccount' object has no setter
```

### Example 4: Practice

Create a `Thermostat` whose target temperature must stay between 10 and 30.

---

## 8. Common mistakes

### Mistake 1: Thinking `_name` is private.

It is only a hint. Python will not stop anyone from reading or changing it. Use it to signal intent and rely on code review.

### Mistake 2: Writing getters and setters for everything.

Java-style `get_x()` / `set_x()` for plain data is noise. Start with a normal attribute; switch to a property later if rules appear, because the call syntax stays the same.

### Mistake 3: Believing `__name` gives security.

Name mangling just renames to `_Class__name`. It prevents accidental overrides in subclasses, not access.

### Mistake 4: Exposing mutable internals.

Returning `self._items` hands out the real list, so callers can change it. Return a copy or a tuple if the object must control changes.

---

## 9. Edge cases

### 1. Properties look like attributes.

Users write `obj.balance`, not `obj.balance()`. You can add rules later without changing calling code.

### 2. Mangling applies inside the class body only.

`self.__x` inside `Class` becomes `_Class__x`, but assigning `obj.__x` from outside creates a different, unmangled attribute.

### 3. `__slots__` limits what can be set.

It blocks adding unknown attributes, which prevents typo bugs and saves memory.

### 4. Encapsulation is about design, not hiding.

A well-encapsulated class has a small, stable public interface. Hiding data with underscores is only one part.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Properties | Controlled access |
| Private Naming | Double underscore |
| Protected Naming | Single underscore |
| Name Mangling | How `__x` works |
| Abstraction | Hiding complexity |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can protect an attribute with a property and validation.
- [ ] I can explain why Python uses conventions over access keywords.

---
title: "Truthy Values"
type: python-concept
level: 1
topic: 3
tags: [truthy-values]
---

## 1. What is it?

**Truthy values are values that count as `True` when Python needs a yes/no answer (for example in an `if` statement).**

You do not have to write `== True`. Python looks at the value itself.

```python
if "hello":
    print("This runs because non-empty text is truthy")
```

Typical truthy values:

- Non-zero numbers: `1`, `-5`, `3.14`
- Non-empty strings: `"a"`, `" "`, `"False"`
- Non-empty collections: `[0]`, `(None,)`, `{"a": 1}`, `{0}`
- Most objects

---

## 2. Why does it exist?

It makes conditions short and readable. Instead of `if len(items) > 0:` you can write `if items:`.

---

## 3. When should I use it?

Use truthiness to:

- Check if a list, string or dict has content.
- Check if a number is non-zero.
- Check if an optional value is present.

Be careful when `0` or empty values are valid. In that case compare explicitly.

---

## 4. How does it work?

### How to test

```python
print(bool(10))
print(bool("text"))
print(bool([0]))
print(bool(" "))
```

Output:

```text
True
True
True
True
```

### Typical use

```python
cart = ["milk", "eggs"]

if cart:
    print("You have items in the cart")
else:
    print("Cart is empty")
```

### How Python decides

For any object Python asks, in order:

1. Does the class define `__bool__()`? Use its result.
2. Otherwise, does it define `__len__()`? Truthy if the length is not zero.
3. Otherwise, the object is truthy.

### Custom class

```python
class Basket:
    def __init__(self, items):
        self.items = items

    def __len__(self):
        return len(self.items)

print(bool(Basket([])))
print(bool(Basket(["x"])))
```

Output:

```text
False
True
```

---

## 5. Syntax and rules

```python
if value:        # truthy test
if not value:    # falsy test
bool(value)      # get the actual boolean
```

---

## 6. Parameters and return values

`bool(x)` returns `True` for truthy `x`.

---

## 7. My practical examples

### Example 1: Name check

```python
name = input("Name: ")
if name:
    print("Hello,", name)
else:
    print("You did not type a name")
```

### Example 2: Filter truthy items

```python
items = [0, 1, "", "a", None, [], [1]]
print(list(filter(None, items)))
```

Output:

```text
[1, 'a', [1]]
```

### Example 3: `or` for default values

```python
nickname = ""
display = nickname or "Guest"
print(display)
```

Output:

```text
Guest
```

### Example 4: Practice

List ten truthy values of different types and confirm each with `bool()`.

---

## 8. Common mistakes

### Mistake 1: Thinking `"False"` is false

It is non-empty text, so it is truthy.

### Mistake 2: Treating `0` as missing

`if count:` fails when `count` is a valid `0`. Use `if count is not None:`.

### Mistake 3: Assuming `[0]` is falsy

A list with one item is truthy even if the item is `0`.

---

## 9. Edge cases

### 1. Strings with spaces

`" "` is truthy.

### 2. NumPy arrays

`bool(array)` is ambiguous for multiple elements and raises an error.

### 3. Custom `__bool__` must return a real bool

Otherwise `TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Falsy Values | The opposite |
| Boolean Evaluation | The full rule |
| bool() | Gives the truth value |
| __bool__ / __len__ | Special methods that decide |
| Short-circuit evaluation | `and`/`or` use truthiness |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list common truthy values.
- [ ] I can use truthiness in conditions.
- [ ] I know when to compare explicitly.

---
title: "Scope in Comprehensions"
type: python-concept
level: 3
topic: 14
tags: [scope-in-comprehensions]
---

## 1. What is it?

**Scope in comprehensions: a comprehension has its own local scope, so its loop variable does not leak into the surrounding code (Python 3).**

```python
x = "outer"
squares = [x * x for x in range(3)]
print(x)
print(squares)
```

Output:

```text
outer
[0, 1, 4]
```

---

## 2. Why does it exist?

Isolated scope prevents comprehension variables from overwriting your variables.

---

## 3. When should I use it?

Know the rules when comprehensions use outer variables, are nested, or appear in class bodies.

---

## 4. How does it work?

### Own scope

```python
[i for i in range(3)]
# print(i)           # NameError in Python 3
```

(In Python 2, `i` leaked.)

### Can read outer names

```python
factor = 10
print([n * factor for n in range(3)])
```

### Walrus leaks to the enclosing scope

```python
data = [y for x in range(3) if (y := x * 2) > 0]
print(y)             # y is visible outside
```

### Class body quirk

The first iterable is evaluated in the class scope; the rest are not.

```python
class A:
    xs = [1, 2]
    ys = [x + 1 for x in xs]          # ok
    # zs = [x + n for x in xs for n in xs]   # NameError for the second `xs`
```

### Generator expressions

Same scope rules, evaluated lazily (late binding of outer names).

---

## 5. Syntax and rules

```text
[expr for v in iterable]     # v is local to the comprehension
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: No leak

```python
[n for n in range(3)]
print("n" in globals())
```

### Example 2: Walrus

```python
res = [last := n for n in range(3)]
print(last)
```

### Example 3: Late binding in generators

```python
base = 1
gen = (n + base for n in range(2))
base = 100
print(list(gen))
```

### Example 4: Practice

Demonstrate that a comprehension variable does not overwrite a variable with the same name.

---

## 8. Common mistakes

### Mistake 1: Expecting the loop variable to exist afterwards.

### Mistake 2: Class-body comprehension surprises.

### Mistake 3: Late binding in generator expressions.

---

## 9. Edge cases

### 1. Walrus variables leak.

### 2. Nested comprehensions have nested scopes.

### 3. Python 2 behaved differently.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Basics |
| Scope in Classes | The class-body rule |
| Late Binding | Generators |
| Variable Shadowing | Same names |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know comprehension scope rules.
- [ ] I handle walrus leaks.

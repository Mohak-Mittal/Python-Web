---
title: "Method Resolution Order"
type: python-concept
level: 5
topic: 21
tags: [method-resolution-order]
---

## 1. What is it?

**Method Resolution Order (MRO) is the fixed list of classes Python searches, in order, when you look up an attribute or method on an object.**

```python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass

print([k.__name__ for k in D.__mro__])
```

```text
['D', 'B', 'C', 'A', 'object']
```

Python searches `D`, then `B`, then `C`, then `A`, then `object`, and uses the first match.

---

## 2. Why does it exist?

With several parents, "which `hello()` runs?" must have one clear answer. The MRO gives it, and it also makes `super()` predictable.

---

## 3. When should I use it?

Think about the MRO whenever you use multiple inheritance, mixins or cooperative `super()` chains. For single inheritance it is simply the straight line up.

---

## 4. How does it work?

### The C3 linearization rules

Python (since 2.3) merges the parents' MROs with three promises:

1. A class always comes **before** its parents.
2. Parents keep the **order** you wrote in the class line (`D(B, C)`: `B` before `C`).
3. Each class's own MRO order is preserved.

### Building the result by hand

For `D(B, C)`:

```text
MRO(D) = D + merge(MRO(B), MRO(C), [B, C])
       = D + merge([B, A, object], [C, A, object], [B, C])
       = D, B, C, A, object
```

`A` cannot be picked right after `B` because `C` still has to come before it (rule 1).

### When no order exists

```python
class X: pass
class Y(X): pass
class Bad(X, Y): pass
```

```text
TypeError: Cannot create a consistent method resolution
order (MRO) for bases X, Y
```

### How `super()` uses it

`super()` returns a proxy that starts the search **after the current class** in the MRO of the object's real type.

---

## 5. Syntax and rules

```python
Class.__mro__          # tuple of classes
Class.mro()            # list (can be customised in a metaclass)
import inspect
inspect.getmro(Class)  # same as __mro__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Which hello wins

```python
class A:
    def hello(self): return "A"
class B(A):
    def hello(self): return "B"
class C(A):
    def hello(self): return "C"
class D(B, C): pass

print(D().hello())
print(D.__mro__ == tuple(D.mro()))
```

```text
B
True
```

### Example 2: Swap parent order

```python
class D2(C, B): pass
print(D2().hello(), [k.__name__ for k in D2.__mro__])
```

```text
C ['D2', 'C', 'B', 'A', 'object']
```

### Example 3: super follows the MRO

```python
class P:
    def go(self): return ["P"]
class Q(P):
    def go(self): return ["Q"] + super().go()
class R(P):
    def go(self): return ["R"] + super().go()
class S(Q, R):
    def go(self): return ["S"] + super().go()

print(S().go())
```

```text
['S', 'Q', 'R', 'P']
```

### Example 4: Practice

Draw a diamond on paper, compute the MRO by hand with the merge rule, then check it with `__mro__`.

---

## 8. Common mistakes

### Mistake 1: Thinking the search is depth-first.

A plain depth-first walk would visit `A` right after `B`. C3 delays it until all its children are visited, which gives a sensible result.

### Mistake 2: Forgetting that parent order matters.

`class D(B, C)` and `class D(C, B)` produce different MROs and may change which method runs.

### Mistake 3: Assuming `super()` means the direct parent.

It means the next class in the MRO of the object's actual type, which can be a sibling.

### Mistake 4: Hard-coding parent names.

`B.hello(self)` bypasses the MRO and may run methods twice in a diamond. Use `super()`.

---

## 9. Edge cases

### 1. The MRO belongs to the **object's** class.

`super()` inside `Q.go` in the `S` example reaches `R`, not `P`, because `S`'s MRO is `S, Q, R, P`.

### 2. Metaclasses can change `mro()`.

A metaclass can override `mro()` to customise the order (advanced; rarely a good idea).

### 3. `object` is always last.

Every MRO ends with `object`, which provides default methods.

### 4. Duplicate bases are not allowed.

`class A(B, B)` raises `TypeError: duplicate base class B`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| MRO | The `__mro__` attribute |
| super() | Uses the MRO |
| Multiple Inheritance | Needs the MRO |
| Hybrid Inheritance | Diamonds |
| Attribute Lookup | MRO is part of it |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compute a simple MRO with the merge rule.
- [ ] I can explain why `super()` follows the MRO.

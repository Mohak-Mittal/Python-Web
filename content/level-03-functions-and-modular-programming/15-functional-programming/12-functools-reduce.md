---
title: "functools.reduce()"
type: python-function
level: 3
topic: 15
tags: [functools-reduce]
---

## 1. What is it?

**`functools.reduce` is the standard-library location of `reduce` in Python 3. It is imported with `from functools import reduce`.**

```python
from functools import reduce
from operator import add

print(reduce(add, [1, 2, 3]))
```

---

## 2. Why does it exist?

Guido van Rossum moved it out of the built-ins in Python 3 because loops and built-ins like `sum` are usually clearer.

---

## 3. When should I use it?

Import it from `functools` whenever you need a fold.

---

## 4. How does it work?

### Signature

```text
functools.reduce(function, iterable[, initial])
```

### With the `operator` module

```python
from functools import reduce
import operator

print(reduce(operator.mul, [1, 2, 3, 4]))       # 24
print(reduce(operator.or_, [{1}, {2}, {3}]))    # {1, 2, 3}
```

### Running totals

`itertools.accumulate` gives all intermediate results:

```python
from itertools import accumulate
print(list(accumulate([1, 2, 3, 4])))            # [1, 3, 6, 10]
```

### Readability

```python
# reduce
total = reduce(lambda a, b: a + b, nums, 0)
# loop (often clearer)
total = 0
for n in nums:
    total += n
# built-in (best)
total = sum(nums)
```

---

## 5. Syntax and rules

```text
from functools import reduce
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Product with operator

```python
from functools import reduce
import operator
print(reduce(operator.mul, range(1, 6)))
```

### Example 2: Accumulate

```python
from itertools import accumulate
print(list(accumulate([5, 1, 2])))
```

### Example 3: Union of sets

```python
print(reduce(lambda a, b: a | b, [{1}, {2}, {1, 3}]))
```

### Example 4: Practice

Compute the greatest common divisor of a list of numbers with `reduce` and `math.gcd`.

---

## 8. Common mistakes

### Mistake 1: `NameError: reduce` (not imported).

### Mistake 2: Choosing `reduce` over clearer built-ins.

### Mistake 3: Forgetting `initial` for empty input.

---

## 9. Edge cases

### 1. `reduce` is in `functools`, not `builtins`.

### 2. `accumulate` returns intermediate steps.

### 3. `math.prod` multiplies directly (3.8+).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| reduce() | Concept |
| operator module | Function versions of operators |
| itertools.accumulate | Running totals |
| math.prod | Built-in product |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can import and use `reduce`.
- [ ] I know `operator` and `accumulate`.

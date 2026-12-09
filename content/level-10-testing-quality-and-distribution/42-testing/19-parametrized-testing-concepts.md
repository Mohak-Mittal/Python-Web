---
title: "Parametrized Testing Concepts"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Parametrized testing runs the same test with many sets of inputs and expected results.**

```python
import unittest, io

def is_leap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

class T(unittest.TestCase):
    def test_leap(self):
        for year, expected in [(2000, True), (1900, False), (2024, True), (2023, False)]:
            with self.subTest(year=year):
                self.assertEqual(is_leap(year), expected)

res = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))
print(res.testsRun, res.wasSuccessful())
```

```text
1 True
```
```python
import pytest
@pytest.mark.parametrize("year, expected", [(2000, True), (1900, False)])
def test_leap(year, expected):
    assert is_leap(year) == expected
```

---

## 2. Why does it exist?
A table of cases is easier to read and extend than many copy-pasted tests. Each case reports separately.

---

## 4. How does it work?
`subTest` does this in `unittest`; `@pytest.mark.parametrize` in pytest gives each case its own name and result.
> 💡 **Tip:** add the tricky boundary cases to the table first.

---

## 8. Common mistakes
### Mistake 1: A loop with plain asserts
The first failure hides the rest.

---

## 10. Related concepts
- Test Cases
- pytest
- Property-Based Testing Concepts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

---
title: "unittest.mock"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**`unittest.mock` provides `Mock`, `MagicMock`, `patch` and helpers to create test doubles.**

```python
from unittest.mock import Mock, MagicMock, call, create_autospec

m = Mock(return_value=5)
print(m(1), m(2), m.call_args_list == [call(1), call(2)])
mm = MagicMock()
mm.__len__.return_value = 3
print(len(mm))
class Svc:
    def run(self, x): return x
spec = create_autospec(Svc, instance=True)
spec.run.return_value = "ok"
print(spec.run(1))
try:
    spec.nope()
except AttributeError:
    print("autospec caught a typo")
```

```text
5 5 True
3
ok
autospec caught a typo
```

---

## 2. Why does it exist?
`return_value` sets what a call gives, `side_effect` can raise exceptions or return different values on each call. `MagicMock` supports magic methods like `__len__`.

---

## 4. How does it work?
`create_autospec` copies the real object's signature, so wrong calls fail. `mock.assert_not_called()` and `call_args` inspect usage.
> 💡 **Tip:** `side_effect=[1, 2, ValueError]` simulates a changing sequence.

---

## 8. Common mistakes
### Mistake 1: Using bare `Mock()` for important interfaces
Use autospec.

---

## 10. Related concepts
- Mocking
- Patching
- Test Cases

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

---
title: "sched Module"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**The `sched` module is a small event scheduler that runs functions at given delays, in time order.**

```python
import sched, time
s = sched.scheduler(time.monotonic, time.sleep)
out = []
s.enter(0.02, 1, out.append, ("later",))
s.enter(0.01, 1, out.append, ("sooner",))
s.run()
print(out)
```

```text
['sooner', 'later']
```

---

## 2. Why does it exist?
It's a simple single-threaded timer queue for scripts. The priority breaks ties between events at the same time.

---

## 4. How does it work?
`enter(delay, priority, action, argument)` schedules relative time, `enterabs` an absolute time, `cancel(event)` removes one. `run()` blocks until the queue is empty.
> 🧠 **Remember:** one thread, executes events in order.

---

## 8. Common mistakes
### Mistake 1: Expecting it to run in the background
`run()` blocks; use a thread if you need that.

---

## 10. Related concepts
- Scheduling
- queue Module
- Signals

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

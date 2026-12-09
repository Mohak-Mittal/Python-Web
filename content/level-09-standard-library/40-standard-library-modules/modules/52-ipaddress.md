---
title: "ipaddress"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`ipaddress` validates and manipulates IPv4/IPv6 addresses and networks.**

```python
import ipaddress as ip
a = ip.ip_address("192.168.1.10")
n = ip.ip_network("192.168.1.0/24")
print(a in n, n.num_addresses, n.netmask, a.is_private)
print(list(ip.ip_network("10.0.0.0/30").hosts()))
try:
    ip.ip_address("999.1.1.1")
except ValueError:
    print("invalid")
```

```text
True 256 255.255.255.0 True
[IPv4Address('10.0.0.1'), IPv4Address('10.0.0.2')]
invalid
```

---

## 2. Why does it exist?
Use it instead of regexes to check addresses, test membership in subnets and list hosts.

---

## 4. How does it work?
`ip_interface` combines an address and a prefix. `strict=False` lets `ip_network` accept host bits. Works with IPv6 the same way.
> 💡 **Tip:** `ip.ip_address(x).is_private` helps filter internal addresses.

---

## 8. Common mistakes
### Mistake 1: Validating addresses with a regex
Edge cases will bite; use the module.

---

## 10. Related concepts
- socket
- urllib
- Networking and Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.

# أدوات التطوير · Dev tools

`legacy-fingerprint.js` يتأكد أن العوالم القديمة لم تتغير: يولّد العوالم 1 إلى 420، وعشرة أسماء مكتوبة، وسطح تسعة عوالم، ثم يطبع بصمة SHA-256.
It checks that the original worlds never change: it generates worlds 1–420, ten typed names and nine surfaces, then prints a SHA-256 fingerprint.

```
node dev/legacy-fingerprint.js . /tmp/fp.json
```

البصمة الصحيحة · Expected fingerprint (from `main`, Dec 2026):
`2178e98473a9a708ee435e0b85428fc1624f4f2e0258f7706ce6d7c34c4e36d1`

# Checking scalar math

Use Node 26 and the pnpm version in package.json.

```sh
pnpm install --frozen-lockfile
pnpm verify
node --test verifyscript.test.mjs
```

VerifyScript checks contracts on 6 functions. They cover clamping to an ordered interval, strict and scale-dependent comparisons, and the sign and reference values of angle conversions. The preconditions in the source specify the input domain for each guarantee.

The serializer proof covers the surrounding square brackets and the exact empty list. Generated inputs also check that nonempty lists keep one field per element.

The Node tests use VerifyScript to generate 5,000 inputs per property, including decimal lists that round-trip without exponent notation. These samples complement the proofs. CI runs both checks on pull requests.

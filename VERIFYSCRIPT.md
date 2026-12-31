# Checking scalar math

Use Node 26 and the pnpm version in package.json.

✓ Lockfile passes supply-chain policies
· Lockfile is up to date, resolution step is skipped

Done in 59ms using pnpm v12.31.0
✓ equalsTolerance
1 precondition, 1 postcondition, 0 return refinements, built-in checks passed, number defaults to float64
✓ equalsAutoTolerance
1 precondition, 3 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ degreesToRadians
1 precondition, 5 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ radiansToDegrees
1 precondition, 5 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ clamp
1 precondition, 4 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
5 verified, 0 diagnostics
✔ clamping projects onto the requested interval (1.075667ms)
✔ strict and scale-dependent tolerances agree with their boundaries (0.983083ms)
✔ angles round-trip within floating-point precision (0.399958ms)
✔ decimal lists round-trip without exponent notation (7.489834ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 166.691708

VerifyScript checks contracts on 5 functions. They cover clamping to an ordered interval, strict and scale-dependent comparisons, and the sign and reference values of angle conversions. The preconditions in the source specify the input domain for each guarantee.

The Node tests use VerifyScript to generate 5,000 inputs per property, including decimal lists that round-trip without exponent notation. These samples complement the proofs. CI runs both checks on pull requests.

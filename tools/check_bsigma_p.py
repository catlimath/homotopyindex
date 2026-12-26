"""Checks for the full ring E^0(B Sigma_p) at p = 2 (Rezk's curve) and p = 3 (Zhu's curve).

Truncated power series in a coordinate t = x/y on a Weierstrass curve
    y^2 + a1 x y + a3 y = x^3 + a2 x^2 + a4 x + a6,
with coefficients in QQ[param].  All checks are exact up to the truncation order K.
"""

import sys
from sympy import QQ, Rational
from sympy.polys.rings import ring

K = int(sys.argv[1]) if len(sys.argv) > 1 else 24


def trunc(f, n=K):
    return f[:n] + [f[0].ring.zero] * max(0, n - len(f))


def mul(f, g, R, n=K):
    out = [R.zero] * n
    for i, fi in enumerate(f[:n]):
        if fi == 0:
            continue
        for j in range(min(len(g), n - i)):
            if g[j] != 0:
                out[i + j] += fi * g[j]
    return out


def add(f, g, R, n=K):
    f, g = f + [R.zero] * n, g + [R.zero] * n
    return [f[i] + g[i] for i in range(n)]


def scal(s, f):
    return [s * x for x in f]


def inv(f, R, n=K):
    """1/f for f with unit constant term (in the coefficient field)."""
    c0 = f[0]
    assert c0 != 0 and c0.is_ground
    c0inv = R(1) / c0
    out = [R.zero] * n
    out[0] = c0inv
    for k in range(1, n):
        s = R.zero
        for j in range(1, min(k, len(f) - 1) + 1):
            s += f[j] * out[k - j]
        out[k] = -s * c0inv
    return out


def div_series(f, g, R, n=K):
    """f/g where g(0) is a nonzero rational (may be non-unit p-adically)."""
    return mul(f, inv(g, R, n), R, n)


def compose(f, g, R, n=K):
    """f(g(t)), g(0) = 0."""
    assert g[0] == 0
    out = [R.zero] * n
    power = [R(1)] + [R.zero] * (n - 1)
    for k in range(n):
        if k < len(f) and f[k] != 0:
            out = add(out, scal(f[k], power), R, n)
        power = mul(power, g, R, n)
    return out


def revert(f, R, n=K):
    """Compositional inverse of f = t + ...  (Newton iteration-free, term by term)."""
    assert f[0] == 0 and f[1] == 1
    g = [R.zero, R(1)] + [R.zero] * (n - 2)
    for k in range(2, n):
        h = compose(f, g, R, k + 1)
        g[k] = -h[k]
    return g


def curve_series(R, a1, a2, a3, a4, a6, n=K):
    """v = 1/y as a power series in t = x/y."""
    t = [R.zero, R(1)] + [R.zero] * (n - 2)
    v = [R.zero] * n
    for _ in range(n):
        tv = mul(t, v, R, n)
        vv = mul(v, v, R, n)
        t2v = mul(t, tv, R, n)
        tvv = mul(t, vv, R, n)
        vvv = mul(v, vv, R, n)
        t3 = [R.zero] * n
        t3[3] = R(1)
        new = add(t3, scal(a2, t2v), R, n)
        new = add(new, scal(a4, tvv), R, n)
        new = add(new, scal(a6, vvv), R, n)
        new = add(new, scal(-a1, tv), R, n)
        new = add(new, scal(-a3, vv), R, n)
        if new == v:
            break
        v = new
    return v


def formal_group(R, a1, a2, a3, a4, a6, n=K):
    """Return (log, exp) of the formal group in the coordinate t = x/y."""
    m = n + 4
    v = curve_series(R, a1, a2, a3, a4, a6, m)
    dv = [(k + 1) * v[k + 1] for k in range(m - 1)] + [R.zero]
    tdv = [R.zero] + dv[: m - 1]
    num = add(v, scal(R(-1), tdv), R, m)  # v - t v'
    # omega/dt = (v - t v') / (v (2 + a1 t + a3 v)); divide numerator and v by t^3
    num3 = num[3:] + [R.zero] * 3
    v3 = v[3:] + [R.zero] * 3
    lin = add([R(2), a1] + [R.zero] * (m - 2), scal(a3, v), R, m)
    den = mul(v3, lin, R, m)
    f = div_series(num3, den, R, m)
    f = scal(R(1) / f[0], f)  # normalise so that log(t) = t + ...
    log = [R.zero] + [f[k] * QQ(1, k + 1) for k in range(n - 1)]
    exp = revert(log, R, n)
    return log, exp


def mult_series(m, log, exp, R, n=K):
    return compose(exp, scal(R(m), log), R, n)


def denominators(f):
    dens = set()
    for coeff in f:
        for _, q in coeff.terms():
            dens.add(QQ.to_sympy(q).q)
    return dens


def report(name, f, p):
    bad = [d for d in denominators(f) if d % p == 0]
    print(f"{name}: {'p-integral' if not bad else 'NOT p-integral, denominators ' + str(sorted(bad)[:5])}"
          f" through t^{len(f) - 1}")


# ---------------------------------------------------------------- p = 2, Rezk
Ra, a = ring("a", QQ)
log2, exp2 = formal_group(Ra, a, Ra.zero, Ra(1), Ra.zero, Ra.zero)
two = mult_series(2, log2, exp2, Ra)
print("Rezk [2](u) =", [str(x) for x in two[:7]])
H2 = two[1:] + [Ra.zero]  # <2>(u) = [2](u)/u
rez = [Ra(-2), -a, Ra.zero, Ra(1)] + [Ra.zero] * (K - 4)  # u^3 - a u - 2
U2 = div_series(H2, rez, Ra)
report("Rezk: <2>(u)/(u^3 - a u - 2)", U2[: K - 2], 2)
print("   constant term:", U2[0])

# ---------------------------------------------------------------- p = 3, Zhu
Rc, c = ring("c", QQ)
log3, exp3 = formal_group(Rc, c, Rc(1), c, Rc.zero, Rc.zero)
neg = mult_series(-1, log3, exp3, Rc)
three = mult_series(3, log3, exp3, Rc)
print("Zhu [-1](t) =", [str(x) for x in neg[:6]])
print("Zhu [3](t)  =", [str(x) for x in three[:4]])
report("Zhu: [3](t) itself", three, 3)
H3 = three[1:] + [Rc.zero]
e = mul([Rc.zero, Rc(1)] + [Rc.zero] * (K - 2), neg, Rc)  # e = t [-1](t)
e2 = mul(e, e, Rc)
e4 = mul(e2, e2, Rc)
W = add(e4, scal(Rc(-6), e2), Rc)
W = add(W, scal(c**2 - 8, e), Rc)
W = add(W, [Rc(-3)] + [Rc.zero] * (K - 1), Rc)
U3 = div_series(W, H3, Rc)
report("Zhu: w(t[-1](t)) / <3>(t)", U3[: K - 2], 3)
print("   constant term:", U3[0])

# averaged coordinate z = (t - [-1](t))/2 and oddness of [3] in z
z = scal(Rc(1) / 2, add([Rc.zero, Rc(1)] + [Rc.zero] * (K - 2), scal(Rc(-1), neg), Rc))
zinv = revert(z, Rc)
negz = compose(z, compose(neg, zinv, Rc), Rc)
print("[-1] in z-coordinate is -z:", negz == [Rc.zero, Rc(-1)] + [Rc.zero] * (K - 2))
threez = compose(z, compose(three, zinv, Rc), Rc)
print("[3](z) has only odd terms:", all(threez[k] == 0 for k in range(0, K, 2)))
report("[3](z)", threez, 3)
# reduce mod (3, c^2 + 1): lowest coefficient that is a unit there
def unit_mod_3_h(poly):
    # poly in QQ[c] with 3-integral coefficients; evaluate in F_9 = F_3[i], c -> i
    re = im = 0
    for (k,), q in poly.terms():
        q = QQ.to_sympy(q)
        val = (q.p * pow(q.q, -1, 3)) % 3
        r = k % 4
        if r == 0:
            re += val
        elif r == 1:
            im += val
        elif r == 2:
            re -= val
        else:
            im -= val
    return (re % 3, im % 3) != (0, 0)
first = next(k for k in range(K) if threez[k] != 0 and unit_mod_3_h(threez[k]))
print("Weierstrass degree of [3](z) mod (3,h):", first)

# ---------------------------------------------------------------- negative controls
bad = [Ra(-2), a, Ra.zero, Ra(1)] + [Ra.zero] * (K - 4)  # u^3 + a u - 2 (wrong sign)
report("control <2>(u)/(u^3 + a u - 2)", div_series(H2, bad, Ra)[: K - 2], 2)
Wbad = add(W, [Rc.zero, Rc(3)] + [Rc.zero] * (K - 2), Rc)  # perturb by 3 t
report("control (w(e) + 3t)/<3>(t)", div_series(Wbad, H3, Rc)[: K - 2], 3)
Wbad2 = add(W, scal(Rc(3), e), Rc)  # w with (c^2-5) alpha instead of (c^2-8)
report("control w'(e)/<3>(t), linear coefficient c^2-5", div_series(Wbad2, H3, Rc)[: K - 2], 3)

---
title: The completed Morava $E$-theory cobar complex
kind: Cooperations
objects:
  - en
  - kn
names:
  - continuous group cochains in the Morava E ASS
  - Morava E cobar complex
  - continuous group cochains in the Morava E Adams spectral sequence
index:
  - Morava stabilizer group
  - continuous group cohomology
  - cobar complex
---

# The completed cobar complex

## Result

For $E=E_n$ and its extended stabilizer group $G$, the completed cobar complex of $(E_*,E_*^\vee E)$ with coefficients in $E_*$ is the complex of continuous group cochains. In cosimplicial degree $s\geq0$ and internal degree $t$,

$$
\begin{aligned}
\pi_t L_{K(n)}(E^{\otimes(s+1)})
 &\cong C(G^s,E_t),\\
(da)(g)&=g(a)-a,\\
(df)(g,h)&=g(f(h))-f(gh)+f(g).
\end{aligned}
$$ {.primary}

Here $a\in E_t$, $f\in C(G,E_t)$, and $gh=g\circ h$. The sign convention is $d=\eta_R-\eta_L$ in degree zero. Thus the $K(n)$-local $E$-Adams spectral sequence for the sphere has

$$
E_2^{s,t}=H_c^s(G,E_t)\ \Longrightarrow\ \pi_{t-s} L_{K(n)}\mathbb S.
$$

## Details

### Explanation {.explanation}

Iterating the [completed tensor product formula](#reference/morava-e-cooperations?at=en-completed-hopf-algebroid) evaluates the $s+1$ factors by $1,g_1,g_1g_2,\ldots,g_1\cdots g_s$ before multiplying. A coface inserts a unit. For a $1$-cochain $f$ the three resulting functions are $g(f(h))$, $f(gh)$, and $f(g)$, giving the alternating sum above.

### Example. A cocycle at height one

For $E=\mathrm{KU}^\wedge_p$ the group $\mathbb Z_p^\times$ acts on $\pi_2E=\mathbb Z_p\beta$ by $a(\beta)=a\beta$. At $p=2$ every unit is odd, so

$$
f(a)=\frac{a-1}{2}\,\beta
$$

is a continuous $1$-cochain. It satisfies $f(ab)=f(a)+a(f(b))$ and $2f=d\beta$. Its value at $-1$ is $-\beta$, while every coboundary at $-1$ is divisible by $2$. Thus it represents a class of order $2$ in $H_c^1(\mathbb Z_2^\times,\pi_2 E)$.

## Sources

- [Barthel and Heard · The $E_2$-term of the $K(n)$-local $E_n$-Adams spectral sequence (preprint, 2016)](https://arxiv.org/pdf/1410.5269#page=16) — Theorem 4.3 and its proof, specialized to the sphere.
- [Hovey · Operations and co-operations in Morava $E$-theory (2004)](https://emis.de/ft/51790#page=31) — Theorem 6.8, diagram (6.9), and the proof on pp. 231–232.
- [Rognes · Galois extensions of structured ring spectra (preprint, 2005)](https://arxiv.org/pdf/math/0502183#page=32) — §5.5.1, action on the Bott class. The cocycle calculation follows from this action.

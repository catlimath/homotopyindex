---
title: 'Weierstrass Hopf algebroid: right unit, composition of strict changes, invariants'
kind: Cooperations
objects:
  - tmf-connective
aliases:
  - Weierstrass Hopf algebroid
  - elliptic curve Hopf algebroid
  - (A, Gamma) for tmf
  - right unit on a_i
  - composition of Weierstrass coordinate changes
  - strict isomorphisms of Weierstrass curves
  - X(4) smash tmf
  - E_2 of the elliptic spectral sequence
  - composition of non-strict Weierstrass coordinate changes
related: [tmf-delta-image, weierstrass-three-local-reduction, bo-quadratic-hopf-algebroid, weierstrass-two-local-reduction]
names:
  - name: Weierstrass invariants for tmf
    heading: Invariants
  - name: right unit and coproduct of the Weierstrass Hopf algebroid
    heading: Units
  - strict coordinate changes of Weierstrass curves
  - name: composition of strict Weierstrass coordinate changes
    heading: Composition
  - name: Hopf maps in the elliptic spectral sequence
    heading: Example. The Hopf maps
index:
  - term: Weierstrass change of coordinates
    principal: true
  - Weierstrass equation
  - modular discriminant
  - right unit
  - coproduct
  - conjugation in a Hopf algebroid
  - integral modular forms
  - elliptic spectral sequence
---

# The Weierstrass Hopf algebroid for $\mathrm{tmf}$

## Result

For Ravenel's Thom spectrum $X=X(4)$, the first two terms of the $X$-based resolution of $\mathrm{tmf}$ give the graded Hopf algebroid
$$
\begin{aligned}
A&=\pi_*(\mathrm{tmf}\otimes X)
  =\mathbb Z[a_1,a_2,a_3,a_4,a_6],\\
\Gamma&=\pi_*(\mathrm{tmf}\otimes X\otimes X)=A[r,s,t].
\end{aligned}
$$ {.primary}
Here $|a_i|=2i$ and $(|r|,|s|,|t|)=(4,2,6)$. Weight $k$ corresponds to internal degree $2k$.

The cobar complex computes the Adams–Novikov term
$$
E_2^{f,2k}=\operatorname{Ext}^{f,2k}_{(A,\Gamma)}(A,A)
\Longrightarrow \pi_{2k-f}\mathrm{tmf}.
$$

## Details

### Units {.paragraph}

The left unit $\eta_L$ includes the coefficients of the source equation
$$
y^2+a_1xy+a_3y=x^3+a_2x^2+a_4x+a_6.
$$
The right unit gives the coefficients after substituting $x+r$ for $x$ and $y+sx+t$ for $y$. These strict changes preserve the invariant differential. The grading accounts for rescaling.
$$
\begin{aligned}
\eta_R(a_1)&=a_1+2s,\\
\eta_R(a_2)&=a_2+3r-a_1s-s^2,\\
\eta_R(a_3)&=a_3+a_1r+2t,\\
\eta_R(a_4)&=a_4+2a_2r+3r^2-a_3s\\
            &\qquad-a_1(t+rs)-2st,\\
\eta_R(a_6)&=a_6+a_4r+a_2r^2+r^3\\
            &\qquad-a_3t-a_1rt-t^2.
\end{aligned}
$$ {.computation}

### Composition {.paragraph}

In $\Gamma\otimes_A\Gamma$ the first factor gives the first substitution. Its right unit is identified with the left unit of the second factor.
$$
\begin{aligned}
\psi(r)&=r\otimes1+1\otimes r,\\
\psi(s)&=s\otimes1+1\otimes s,\\
\psi(t)&=t\otimes1+1\otimes t+s\otimes r.
\end{aligned}
$$ {.computation}
The counit sets $r=s=t=0$. Inversion exchanges the units and sends $(r,s,t)$ to $(-r,-s,sr-t)$.

### Explanation {.explanation}

The fourth-order coordinate supplied by $X(4)$ determines unique Weierstrass coordinates $x,y$ for which $-x/y$ agrees with it through degree four. Two such choices on the same cubic give the arrow ring.

A second substitution with parameters $r',s',t'$ turns $y+sx+t$ into
$$
\begin{aligned}
&(y+s'x+t')+s(x+r')+t\\
&\qquad=y+(s+s')x+(t+t'+sr').
\end{aligned}
$$
For the inverse, setting $r'=-r$ and $s'=-s$ leaves $t'=sr-t$.

### Invariants {.paragraph}

The two units agree precisely on the ring of integral modular forms.
$$
E_2^{0,*}=\mathbb Z[c_4,c_6,\Delta]/(c_4^3-c_6^2-1728\Delta).
$$
Here $(|c_4|,|c_6|,|\Delta|)=(8,12,24)$.
In terms of $b_2=a_1^2+4a_2$, $b_4=a_1a_3+2a_4$, and $b_6=a_3^2+4a_6$,
$$
\begin{aligned}
c_4&=b_2^2-24b_4,\\
c_6&=-b_2^3+36b_2b_4-216b_6.
\end{aligned}
$$
In particular, $\Delta=(c_4^3-c_6^2)/1728$ is an integral polynomial in the $a_i$.

The connective calculation retains even the cuspidal cubics. Removing $V(c_4,\Delta)$ gives the compactified elliptic locus for $\mathrm{Tmf}$. Inverting $\Delta$ gives the smooth locus for $\mathrm{TMF}$.

Over $\mathbb Z[1/6]$ each equation has a unique strict reduction to $y^2=x^3+a_4x+a_6$, so higher cohomology vanishes. At the remaining primes the smaller presentations have arrow rings of [rank three at $p=3$](#reference/weierstrass-hopf-algebroids?at=weierstrass-three-local-reduction) and [rank eight at $p=2$](#reference/weierstrass-hopf-algebroids?at=weierstrass-two-local-reduction).

### Example. The Hopf maps

The primitives $s$ and $r$ represent the filtration-one classes detecting $\eta$ and $\nu$, respectively. With cobar differential $d=\eta_R-\eta_L$ on $A$,
$$
d(a_1)=2s,\qquad d(b_2)=12r.
$$
Thus $[s]$ has order two, since $a_1$ generates $A_2$. In degree four,
$$
d(ma_1^2+na_2)=(4m-n)(a_1s+s^2)+3nr.
$$
A multiple of $r$ occurs precisely when $n=4m$, giving $12mr$. Thus $[r]$ has order twelve. At $p=2$ the hidden extension $4\nu=\eta^3$ raises the order from four in the associated graded to eight in homotopy.

## Sources

- [Hopkins, notes by Hill · From spectra to stacks (2014)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/TMF-DFHH.pdf#page=127) — §§1–3.1, especially the $X(4)$-resolution in §3.1
- [Rezk · Supplementary notes for Math 512 (2002)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rezk512.pdf#page=35) — Proposition 12.2 on fourth-order coordinates
- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://arxiv.org/pdf/math/0311328#page=5) — §3, Proposition 4.4, and §8 through §8.2. The inverse and the low-degree cobar boundaries follow by substitution
- [Mathew · The homology of tmf (preprint, 2015)](https://arxiv.org/pdf/1305.6100#page=19) — §5.1, Proposition 5.1 and Corollaries 5.2–5.3 on the compactified locus and the Adams–Novikov term
- [Devalapurkar · Hodge theory for elliptic curves and the Hopf element ν (preprint, 2019)](https://arxiv.org/pdf/1912.02548#page=5) — Proposition 3.4 and proof on $[r]$

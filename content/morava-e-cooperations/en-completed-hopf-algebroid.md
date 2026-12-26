---
title: The coproduct and conjugation of the completed $E_n$-cooperations
kind: Cooperations
browse: homology
alsoIn:
  - stabilizers
objects:
  - en
  - kn
aliases:
  - The coproduct and conjugation of completed Morava E-cooperations
  - Morava E cooperation coproduct
  - Morava E Hopf algebroid
  - L_{K(n)}(E_n smash E_n) coproduct
  - E_n completed coproduct
  - Morava E antipode
  - Morava E conjugation
  - L_{K(n)}(E_n smash E_n) unit maps
  - Morava E completed cooperations units
  - The two unit maps in completed Morava E-cooperations
  - The two unit maps in $\pi_*L_{K(n)}(E_n\otimes E_n)$ under the continuous-function description
  - The unit maps $\eta_L,\eta_R\colon\pi_*E_n\to\pi_*L_{K(n)}(E_n\otimes E_n)$
  - The structure maps of completed Morava $E$-cooperations
  - 'Completed Morava E-cooperations: the two units, coproduct, counit and conjugation'
names:
  - Morava E Hopf algebroid
  - name: Morava E cooperation coproduct
    heading: Coproduct
  - Unit maps in completed Morava E cooperations
  - name: Witt Frobenius and the Galois action on Morava E cooperations
    heading: Example. The Galois action
  - name: Devinatz–Hopkins convention for completed cooperations
    heading: The Devinatz–Hopkins convention
index:
  - Morava stabilizer group
  - term: Hopf algebroid
    principal: true
  - right unit
  - Witt Frobenius
  - antipode
---

# The completed Hopf algebroid

## Result

Let $G$ be the extended stabilizer group of $E=E_n$. In the [evaluation convention](#reference/morava-e-cooperations?at=en-stable-operations) $f(g)=\Phi(z)(g)=(\mu\circ(1\otimes g))_*z$, the units on $a\in E_*$, counit, and switch are

$$
\begin{aligned}
\eta_L(a)(g)&=a,\\
\eta_R(a)(g)&=g(a),\\
\epsilon(f)&=f(1),\\
(\chi f)(g)&=g\bigl(f(g^{-1})\bigr).
\end{aligned}
$$ {.primary}

## Details

### Coproduct {.paragraph}

The coproduct takes values in the completed tensor product below, with the right unit on the first copy and the left unit on the second. Completion is at the maximal homogeneous ideal of $E_*$.

$$
\begin{gathered}
C(G,E_*)\widehat\otimes_{E_*} C(G,E_*)
 \cong C(G^2,E_*)\\
 f\otimes q\longmapsto\bigl((g,h)\mapsto f(g)\,g(q(h))\bigr).
\end{gathered}
$$

In these coordinates the coproduct induced by inserting the unit between the two copies of $E$ is

$$
(\Delta f)(g,h)=f(gh),\qquad gh=g\circ h .
$$ {.computation}

### Explanation {.explanation}

The action of $g$ on $q(h)$ ensures that $\eta_R(a)\otimes1$ and $1\otimes\eta_L(a)$ both evaluate to $g(a)$. On three copies of $E$, evaluation applies $1,g,gh$ respectively and then multiplies. Inserting the middle unit leaves the evaluation at $gh$.

### The Devinatz–Hopkins convention {.paragraph}

Devinatz and Hopkins evaluate the same $z$ by acting on the first factor with $g^{-1}$. In terms of $f=\Phi(z)$ above, their function is

$$
h_z(g)=(\mu\circ(g^{-1}\otimes1))_*z=g^{-1}\bigl(f(g)\bigr).
$$

Thus their left unit gives $g^{-1}(a)$ and their right unit gives the constant function $a$.

### Example. The Galois action

For the Teichmüller lift $[b]\in W(\mathbb F_{p^n})$ and Frobenius $\sigma\colon b\mapsto b^p$, the two units in the $\Phi$ convention give

$$
\eta_L([b])(\sigma)=[b],\qquad
\eta_R([b])(\sigma)=[b^p].
$$

They differ already on Witt vectors when $b\notin\mathbb F_p$.

## Sources

- [Hovey · Operations and co-operations in Morava $E$-theory (2004)](https://emis.de/ft/51790#page=30) — Theorems 6.7–6.8, especially the map $\tau$ on pp. 230–231 and diagram (6.9).
- [Devinatz and Hopkins · Homotopy fixed point spectra for closed subgroups of the Morava stabilizer groups (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/dh04.pdf#page=8) — Proposition 2.2 and (2.3), pp. 8–9. The conversion follows by applying $g^{-1}$ to the value of $\Phi(z)$.

---
kind: Coefficients
objects:
  - mspin
  - mstring
names:
  - Anderson Brown Peterson splitting of MSpin
crossReferenceTitle: Spin and string bordism $\Omega_*^{\mathrm{Spin}}$ and $\Omega_*^{\mathrm{String}}$ · Spin bordism in all degrees
title: Spin bordism in all degrees
---

# Spin bordism in all degrees

## Result

Let $J$ run over partitions with no part equal to $1$, including the empty partition. If $J$ is a partition of $m$, put $d(J)=4m$ for $m$ even and $d(J)=4m-2$ for $m$ odd. Then as abelian groups,
$$
\Omega_n^{\mathrm{Spin}}
\cong \left(\bigoplus_{d(J)\le n} ko_n\right)
\oplus(\mathbb Z/2)^{e_n}.
$$ {.primary}

The degree $d(J)$ tells us when to include a copy of $ko_n$, with $d(\varnothing)=0$. For $n\ge0$ the groups $ko_n$, in order of residue class modulo eight, are
$$
\mathbb Z,\ \mathbb Z/2,\ \mathbb Z/2,\ 0,\ \mathbb Z,\ 0,\ 0,\ 0.
$$
The extra copies of $\mathbb Z/2$ begin in degree 20, with multiplicities given by the series
$$
\sum_{n\ge0}e_nt^n=t^{20}+t^{22}+2t^{28}+t^{29}+3t^{30}+\cdots.
$$

## Details

### Counting the extra summands {.paragraph}

Write $b_m$ for the number of partitions of $m$ with no part equal to $1$, so $b_0=1$. Separating the partitions of even and odd integers, put
$$
\begin{aligned}
U(t)&=\sum_{k\ge0}b_{2k}t^{8k},\\
V(t)&=\sum_{k\ge0}b_{2k+1}t^{8k+2},\\
P(t)&=\prod_{\substack{j\ge2\\ j\ne 2^r+1\ (r\ge0)}}(1-t^j)^{-1},\\
A(t)&=\prod_{r\ge1}(1-t^{2^r-1})^{-1}.
\end{aligned}
$$
Then
$$
\begin{aligned}
\sum_{n\ge0}e_nt^n
&=\frac{P(t)}{A(t)}\\
&\quad-\frac{U(t)+(1+t+\cdots+t^4)V(t)}
{(1+t)(1+t^2)(1+t^3)}.
\end{aligned}
$$

### Explanation {.explanation}

At $p=2$ the Anderson–Brown–Peterson splitting is an equivalence of spectra
$$
M\mathrm{Spin}_{(2)}
\simeq\bigoplus_J ko\langle d(J)\rangle_{(2)}
\oplus\bigoplus_{n\ge0}(\Sigma^n\mathbb F_2)^{\oplus e_n}.
$$
Here $\pi_nko\langle d\rangle$ is $ko_n$ for $n\ge d$ and zero otherwise. The projection onto the summand for the empty partition is the spin orientation, and the other projections onto covers of $ko$ come from $\mathrm{KO}$-Pontryagin classes. This additive splitting determines the integral groups because spin bordism has no odd torsion.

To find $e_n$, compare the Poincaré series in mod-two cohomology on the two sides. On the left we get $P(t)$ by the Thom isomorphism. On the right each $\Sigma^n\mathbb F_2$ contributes $t^n A(t)$, where $A(t)$ is the Poincaré series of the Steenrod algebra. Dividing both sides by $A(t)$ therefore leaves $\sum e_nt^n$ together with the contributions from the covers of $ko$. For $ko$ and $ko\langle2\rangle$ these contributions are, respectively,
$$
\frac{1}{D(t)},\qquad
\frac{t^2(1+t+\cdots+t^4)}{D(t)},
$$
where $D(t)=(1+t)(1+t^2)(1+t^3)$ is the Poincaré series of $\mathcal A(1)$. By Bott periodicity the covers for partitions of $2k$ and $2k+1$ are the $8k$-fold suspensions of $ko$ and $ko\langle2\rangle$, respectively. Summing over the partitions and subtracting from $P(t)/A(t)$ gives the stated series.

### After inverting 2 {.paragraph}

Forgetting the spin structure induces a ring isomorphism
$$
\Omega_*^{\mathrm{Spin}}[1/2]
\xrightarrow{\cong}\Omega_*^{\mathrm{SO}}[1/2]
\cong\mathbb Z[1/2][x_4,x_8,x_{12},\ldots],
$$
where $|x_{4m}|=4m$. Thus the rank in degree $4m$ counts all partitions of $m$, including those with parts equal to $1$.

### Example. Degrees 10 and 20

In degree 10 the partitions $\varnothing,(2),(3)$ each contribute a copy of $ko_{10}=\mathbb Z/2$. In particular, $d((3))=4\cdot3-2=10$. In degree 20 the rank is seven, the number of partitions of $5$. Since $e_{20}=1$, we obtain
$$
\Omega_{20}^{\mathrm{Spin}}\cong\mathbb Z^7\oplus\mathbb Z/2.
$$

## Sources

- [Buchanan and McKean · KSp-characteristic classes determine $\mathrm{Spin}^h$ cobordism (2026)](https://msp.org/agt/2026/26-2/agt-v26-n2-p03-s.pdf) — Theorem 3.5, Propositions 4.1 and 4.6, Table 2, and Lemma 8.2. The series above follows by the counting argument of §8.1.2, using the two Steenrod module series in the proof of Proposition 8.6.
- [Hopkins and Hovey · Spin cobordism determines real K-theory (1992)](https://ncatlab.org/nlab/files/HopkinsHoveyCobordismK.pdf#page=3) — §2, Theorem 2 and discussion, for the projections and the additive splitting.
- [McTague · The Cayley plane and string bordism (2014)](https://msp.org/gt/2014/18-4/gt-v18-n4-p04-p.pdf) — introduction, pp. 2045–2046, and §1, Theorem 3, for oriented bordism. See §2, p. 2052, immediately after the proof of injectivity, for the comparison with spin bordism after inverting 2.

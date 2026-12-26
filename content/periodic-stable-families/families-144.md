---
kind: Homotopy groups
objects:
  - sphere
names:
  - 144 periodic families at 3
crossReferenceTitle: Periodic families in $\pi_* \mathbb{S}$ · Families of period 144 at $p=3$
title: Families of period 144 at $p=3$
---

# Families of period 144 at $p=3$

## Result

At $p=3$ the divided class $\beta_{a/b}$ on the Adams–Novikov $E_2$-page lies in stem $16a-4b-2$, where we write $\beta_a=\beta_{a/1}$. In each family below we obtain a nonzero homotopy class for every $t\ge0$. Passing from $t$ to $t+1$ increases $a$ by nine and hence the stem by $144$.

In the two rows with brackets $[xy]$, the product $xy$ detects the homotopy class even though $y$ itself does not survive the Adams–Novikov spectral sequence.

## Table

For these selected families the table records survival and degree. Add $144t$ to the initial stem in the second column. The last row gives one family for each integer $1\le j\le8$.

Data: [families-144.csv](families-144.csv)

## Details

### Explanation {.explanation}

The period is the degree $9\cdot16$ of a $v_2^9$ self-map. For instance, on $M(3,v_1^4)$ the class $v_1v_2^6$ survives in degree $100$. After $t$ iterations we have a class in degree $100+144t$. Applying the two cofiber boundaries lowers the degree first by $4\cdot4+1=17$ and then by one, giving

$$
\beta_{(9t+6)/3}\in\pi_{82+144t}\mathbb S_{(3)}.
$$

The final boundary lands in the kernel of multiplication by three, so these nonzero classes have order three. The denominator is three because the initial class $v_1v_2^6$ already contains a factor of $v_1$. To obtain denominators as large as eight, Belmont–Shimomura construct the self-map on $M(3,v_1^8)$.

### Detection by $\mathrm{tmf}$ {.paragraph}

In stem ten the mod-three Adams class $b_0=b_{10}$ detects $\beta_1$. Write $h$ for the Hurewicz map to $\mathrm{tmf}$ and $\beta=h(\beta_1)$. Multiplication by $\Delta^3$ raises degree by $72$, half the period of the families above. The even and odd powers of $\Delta^3$ applied to $\beta$ come from two different families, with the following formulas up to sign.

$$
\begin{aligned}
h(\beta_{9t+1})&=\Delta^{6t}\beta,\\
h(\beta_{(9t+6)/3})&=\Delta^{6t+3}\beta .
\end{aligned}
$$

Thus every $\Delta^{3m}\beta$ with $m\ge0$ is in the Hurewicz image.

### Example. A surviving product

Toda's differential $d_5(\beta_{3/3})=\pm\alpha_1\beta_1^3$ goes from stem $34$ to stem $33$. Since $\alpha_1^2=0$, the Leibniz rule gives $d_5(\alpha_1\beta_{3/3})=0$. Belmont–Shimomura's survival theorem shows that this product reaches $E_\infty$ in stem $37$. In stem $38$, $\beta_{3/2}$ itself survives.

### Example. Products within one family

Although every $\beta_{9t+1}$ is nonzero, the powers of $\beta_1$ stop at $\beta_1^5\ne0$, with $\beta_1^6=0$. More generally, any product of five classes $\beta_{9t_i+1}$ with $t_i\ge0$ is nonzero, and every product of six vanishes.

## Sources

- [Belmont and Shimomura · Beta families arising from a $v_2^9$ self map on $\mathbb S/(3,v_1^8)$ (2023)](https://arxiv.org/pdf/2109.01059) — (1.1), the summary of earlier families in §1, §2 on the boundaries, p. 5 before Fact 2.3 and the proof of Lemma 2.5(2) for $b_0$ and $d_5$, Corollary 4.7, §5 before (5.1) on degrees, Lemma 5.4, Theorem 5.1 and its proof, and Theorems 6.1 and 6.5 for the Hurewicz images.
- [Davies · Revisiting the beta-one action on the 3-primary stable homotopy groups of spheres (preprint, 2026)](https://arxiv.org/pdf/2511.02324v2) — Table 1 for the brackets, Theorem A(1) for the product result of Shimomura, and Corollary 3.12 for the differentials on the individual factors.

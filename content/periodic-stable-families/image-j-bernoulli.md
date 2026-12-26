---
objects:
  - sphere
alsoIn:
  - maps
legacy: proposal
names:
  - Bernoulli numbers in the stable stems
  - image of J
  - order of the image of the J-homomorphism
index:
  - Bernoulli numbers
  - J-homomorphism
aliases:
  - The image of $J$ in degrees $4k-1$
  - The order of the image of $J$ in $\pi_{4k-1}\mathbb{S}$ for $k\geq 1$
kind: Homotopy groups
title: The $\alpha$-family and the image of $J$ at odd primes
---

# The $\alpha$-family and the image of $J$ at odd primes

## Result

At an odd prime $p$, the $v_1$-periodic summand in each positive stem is the $p$-primary part of the image of the stable $J$-homomorphism $\pi_k\mathrm{SO}\to\pi_k\mathbb S$. It vanishes unless $k=2a(p-1)-1$ for some positive integer $a$. In these stems, writing $r=1+\nu_p(a)$ with $\nu_p$ the $p$-adic valuation, we have

$$
\begin{gathered}
(\operatorname{im}J)_{k,(p)}
\cong\mathbb Z/p^r\{\alpha_{a/r}\},\\
\alpha_a=p^{r-1}\alpha_{a/r}.
\end{gathered}
$$ {.primary}

We use $\alpha_a$ for the class $\alpha_{a/1}$ of order $p$. More generally, the slash in $\alpha_{a/j}$ separates two indices, with $a$ specifying the stem and $j$ the order $p^j$ for $1\le j\le r$. We choose these classes so that $p\alpha_{a/j}=\alpha_{a/(j-1)}$ for $j>1$. Ravenel writes $\bar\alpha_a$ for a generator of the full summand of order $p^r$.

## Details

### Explanation {.explanation}

Let $M(p)$ be the cofiber of $p$ on $\mathbb S$, with bottom cell inclusion $i$ and top cell projection $q$. Iterating the Adams self-map $v_1$ of degree $d=2(p-1)$ on $M(p)$ gives $\alpha_a$ as the composite

$$
\begin{aligned}
\Sigma^{ad}\mathbb S &\xrightarrow{\Sigma^{ad}i}
\Sigma^{ad}M(p)\\
&\xrightarrow{v_1^a}M(p)
\xrightarrow{q}\Sigma\mathbb S .
\end{aligned}
$$

The target of $q$ places this class in stem $ad-1$, and $pq=0$ gives $p\alpha_a=0$. To see the classes of higher order, take the boundary of $v_1^a$ modulo $p^j$ on the Adams–Novikov $E_2$-page. This gives $\alpha_{a/j}$ in filtration one and internal degree $ad$. The calculation of the filtration-one line shows that the largest possible $j$ is $r$ and that the resulting group survives to give the $p$-primary image of $J$.

### Example. The first three classes at $p=3$

In stems $3$ and $7$, $\alpha_1$ and $\alpha_2$ generate the $3$-primary groups, both of order three. In stem $11$ the $3$-primary group has order nine, so $\alpha_3$ generates only its subgroup of order three. We can choose a generator $J_{11}$ of the [integral group of order 504](#reference/spheres?at=sphere-stable-generators) so that $\alpha_{3/2}=56J_{11}$. Then $\alpha_3=3\alpha_{3/2}$.

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf) — Theorems 1.1.13–14 and 1.3.11, Definition 1.3.19 with the following relations, and Theorem 1.5.17 for $\bar\alpha_a$.
- [Miller, Ravenel, and Wilson · Periodic phenomena in the Adams–Novikov spectral sequence (1977)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/mrw.pdf) — (2.1), Theorem 2.2, Remark 2.3, and (2.11)–Theorem 2.12.
- [Behrens, Hill, Hopkins, and Mahowald · Detecting exotic spheres in low dimensions using coker J (2020)](https://arxiv.org/pdf/1708.06854) — end of §3 and §4 after (4.1) for the divided construction and the height-one comparison.

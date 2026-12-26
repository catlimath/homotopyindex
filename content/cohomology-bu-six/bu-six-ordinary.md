---
title: 'Integral and mod-$p$ cohomology'
crossReferenceTitle: 'Integral and mod-$p$ cohomology of $BU\langle6\rangle$'
kind: Cohomology
objects: [bu-six, bsu]
related: [bu-cover-mod-p, bu-cover-divisibility, bu-six-cohomology-map]
names:
  - 'integral cohomology of BU<6>'
  - name: mod p cohomology of BU<6>
    heading: Restriction modulo $p$
  - name: kernel of restriction from BSU to BU<6>
    heading: Restriction modulo $p$
---

# Integral and mod-$p$ cohomology

## Result

For the fiber inclusion $j\colon BU\langle6\rangle\to BSU$ of $c_2$, there are integral polynomial generators $u_{2i}$ with
$$H^*(BU\langle6\rangle;\mathbb Z)\cong\mathbb Z[u_6,u_8,u_{10},\ldots],\qquad |u_{2i}|=2i.$$ {.primary}
We can choose $u_6$ so that $j^*c_3=2u_6$.

## Details

### Restriction modulo $p$

Let $j\colon BU\langle6\rangle\to BSU$ be the cover and let $s_i$ be the $i$th power sum of the ordinary Chern roots. For a prime $p$ put $S=\{1+p^r\mid r\ge1\}$. For $i\in S$ the power sum $s_i$ replaces $c_i$ as a polynomial generator. With $v_i=j^*c_i$ for $i\ge3$ outside $S$, one has
$$\begin{aligned}
j^*\colon H^*(BSU;\mathbb F_p)&\longrightarrow H^*(BU\langle6\rangle;\mathbb F_p)\\
\mathbb F_p[c_i\ (i\ge2,\ i\notin S),s_i\ (i\in S)]&\longrightarrow
\mathbb F_p[v_i\ (i\ge3,\ i\notin S),w_r\ (r\ge1)]\\
c_2,\ s_i\ (i\in S)&\longmapsto 0,\\
c_i\ (i\ge3,\ i\notin S)&\longmapsto v_i.
\end{aligned}$$ {.computation}
In particular $\ker j^*=(c_2,s_{1+p},s_{1+p^2},\ldots)$.

Let $a_0$ be the mod-$p$ fundamental class of the fiber $K(\mathbb Z,3)$ and $\beta$ the Bockstein. Define $a_{r+1}$ for $r\ge0$ and choose $w_r$ of degree $2(1+p^r)$ for $r\ge1$ by

$$\begin{aligned}
a_{r+1}&=\begin{cases}
P^{p^r}a_r&p>2,\\
\mathrm{Sq}^{2^{r+1}}a_r&p=2,
\end{cases}
& w_r|_{K(\mathbb Z,3)}&=\begin{cases}
\beta a_r&p>2,\\
a_{r-1}^2&p=2
\end{cases}.
\end{aligned}$$

### Explanation {.explanation}

Newton's identities give $s_i\equiv(-1)^{i-1}i c_i$ modulo decomposables. This coefficient is a unit for $i\in S$. The Serre spectral sequence kills $c_2$ and the indicated power sums, while the fiber classes displayed above generate the surviving fiber algebra. Lifts of these classes together with the remaining restrictions give polynomial generators.

## Sources

- [Ando–Hopkins–Strickland · Elliptic spectra, the Witten genus and the theorem of the cube](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — §4.5, pp. 653–654, for the fiber generators. Proposition 4.6 and Corollary 4.7, pp. 654–655. The power sums are denoted by $q_m$ there.
- [Singer · Connective fiberings over BU and U (1968)](https://www.sciencedirect.com/science/article/pii/0040938368900062) — §9A, (9.1), for the normalization in degree six.

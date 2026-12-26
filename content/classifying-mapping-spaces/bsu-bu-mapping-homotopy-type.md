---
title: Homotopy type of the based and unbased mapping spaces from BSU to BU
kind: Mapping spaces
browse: maps
objects: [bsu, bu, ku-periodic]
aliases:
  - 'homotopy type Map(BSU,BU)'
  - 'components of Map BSU BU'
  - 'unbased maps BSU BU'
  - 'based maps BSU BU'
  - 'KU cochains on BSU'
  - 'Map(BSU,BU)'
  - 'Map_*(BSU,BU)'
  - 'mapping space BSU BU'
  - 'space of based maps from BSU to BU'
  - 'homotopy classes of maps BSU BU'
related: [bsu-bu-homology, bsu-bu-cohomology, bsu-general-cohomology]
arrows:
  - {from: bsu, to: bu, role: space}
names:
  - Map_*(BSU,BU)
  - mapping space from BSU to BU
  - Homotopy groups of Map_*(BSU,BU) via reduced KU-cohomology
index:
  - evaluation fibration
  - function spectrum
  - reduced K-theory
---

# $BSU\to BU$

## Result

For $BSU$ the choice of a basis in $\mathrm{KU}$-homology gives a product decomposition of the mapping space. Let $d_k\in\mathrm{KU}_{2k}(BSU)$, $k\ge2$, be the [polynomial generators for Whitney sum](#reference/homology-bsu?at=bsu-polynomial-generators). For the Bott class $u\in\pi_2\mathrm{KU}$ put $a_k=u^{-k}d_k$, so that
$$\mathrm{KU}_0(BSU)=\mathbb Z[a_2,a_3,\ldots].$$
Indexing the factors by the nonconstant monomials $m$ in the $a_k$, we obtain
$$\begin{aligned}
\operatorname{Map}_*(BSU,BU)&\simeq\prod_m(\mathbb Z\times BU),\\
\operatorname{Map}(BSU,BU)&\simeq BU\times\prod_m(\mathbb Z\times BU).
\end{aligned}$$ {.primary}

On components the first equivalence is the Kronecker pairing
$$\begin{aligned}
\widetilde{\mathrm{KU}}^0(BSU)&\xrightarrow{\ \sim\ }\prod_m\mathbb Z\\
f&\longmapsto\bigl(\langle f,m\rangle\bigr)_m.
\end{aligned}$$

## Details

### Explanation {.explanation}

The nonconstant monomials form a $\mathrm{KU}_*$-basis for reduced homology. Choosing representatives for them gives an equivalence of $\mathrm{KU}$-modules
$$\bigoplus_m\mathrm{KU}\xrightarrow{\ \sim\ }\mathrm{KU}\otimes\Sigma^\infty BSU.$$
Mapping into $\mathrm{KU}$ over $\mathrm{KU}$ gives the product above, since $\Omega^\infty\mathrm{KU}\simeq\mathbb Z\times BU$ and $BSU$ is connected. In particular the even homotopy groups of the based mapping space are $\prod_m\mathbb Z$ and the odd groups vanish.

### Example. The inclusion $BSU\to BU$

Use the coordinate $x=u^{-1}([L]-1)$ for the tautological line $L$ on $\mathbb{CP}^\infty$. With the [choice of polynomial generators](#reference/homology-bsu?at=bsu-polynomial-generators) above, $d_2=b_{1,1}$ and the only nonzero coordinate of the inclusion $\iota\colon BSU\to BU$ is
$$\langle\iota,a_2\rangle=u^{-2}\langle\iota,b_{1,1}\rangle=1.$$

### Explanation {.explanation}

The [classes $b_{i,j}$](#reference/homology-bsu?at=bsu-cocycle) are defined using the map $(\mathbb{CP}^\infty)^2\to BSU$ classifying $(1-L_1)(1-L_2)$. The pullback of $\iota$ is $u^2x_1x_2$, so it pairs with $b_{1,1}=d_2$ by $u^2$ and with every other $b_{i,j}$ by zero. Each $d_k$ is a linear combination of $b_{i,k-i}$. Finally, $\iota$ preserves Whitney sum, so it pairs trivially with a product of any two elements in the augmentation ideal.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — Theorem 1.1 and §3, the polynomial generators and their classifying map. The product and coordinates follow by dualizing this basis.
- [Lecture 8 · The complex K-theory spectrum](https://www.math.ru.nl/~gutierrez/files/k-theory/Lecture08.pdf) — §8.2.12–14, pp. 5–6, for the representing spaces and Bott periodicity.

---
kind: Cohomology
browse: maps
objects: [cp, bsu, cochains-cp, cochains-bsu]
aliases: ['pullback along (1-L1)(1-L2)', 'Chern classes of the BSU cocycle', 'product of two reduced lines into BSU']
related: [bsu-homology, bsu-general-cohomology]
names:
  - Chern classes of (1-L1)(1-L2)
  - pullback from BSU to the product of two projective spaces
index:
  - term: total Chern class
    principal: true
  - tensor product of line bundles
  - Whitney sum
  - formal group law
---

# The Chern classes of $(L_1-1)(L_2-1)$

## Result

On $(\mathbb{CP}^\infty)^2$ let $L_1,L_2$ be the pullbacks of the tautological line along the two projections. Put $x=c_1^E(L_1)$ and $y=c_1^E(L_2)$. The map $f$ classifying $(L_1-1)(L_2-1)$ induces
$$\begin{aligned}
f^*\colon E^*(BSU)&\longrightarrow E^*((\mathbb{CP}^\infty)^2)\\
E^*[[\bar c_2,\bar c_3,\ldots]]&\longrightarrow E^*[[x,y]]\\
\bar c_k&\longmapsto [t^k]\frac{1+(x+_E y)t}{(1+xt)(1+yt)}.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The virtual bundle $L_1\otimes L_2-L_1-L_2+1$ has trivial determinant. The numerator is the Chern class of $L_1\otimes L_2$, and the denominator is that of $L_1\oplus L_2$. The images under $f_*$ of the duals of $x^iy^j$ for $i,j\ge1$ give the [cocycle generators of $E_*(BSU)$](#reference/homology-bsu?at=bsu-cocycle).

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, definition of the map before Lemma 3.1 and decomposition of its virtual bundle in the proof of Proposition 3.4; §4, determinant quotient before Proposition 4.1.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.5(ii) and (2.6) for the two line coordinates and their tensor product; Lemma 4.3(ii)–(v) for the Chern and Whitney sum formulas, applied to Laures's virtual bundle.

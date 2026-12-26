---
kind: Cohomology
objects: [cp, bu, cochains-cp, cochains-bu]
aliases: ['CP infinity to BU line map on cohomology', 'pullback of universal Chern classes to BU(1)', 'L minus one']
arrows:
  - {from: cp, to: bu, role: named}
  - {from: cochains-bu, to: cochains-cp, role: named}
related: [cp-bu-line, bu-general-cohomology, bu-det-cohomology]
names:
  - CP infinity to BU on cohomology
  - pullback of Chern classes along the line map
  - name: Chern classes of the opposite virtual line 1-L
    heading: Example. The virtual bundle $1-L$
index:
  - term: total Chern class
    principal: true
  - virtual bundle
  - Whitney sum
---

# Pullback along $\mathbb{CP}^\infty\to BU$ classifying $L-1$

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. Let $\lambda\colon\mathbb{CP}^\infty\to BU$ classify $L-1$ for the tautological line bundle $L$, and write $x=c_1^E(L)$. On the universal Chern classes,
$$\begin{aligned}
\lambda^*\colon E^*(BU)&\longrightarrow E^*(\mathbb{CP}^\infty)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[x]]\\
c_1&\longmapsto x,\\
c_i&\longmapsto 0\qquad(i>1).
\end{aligned}$$ {.primary}
Here $|c_i|=2i$ and $|x|=2$.

## Details

### Example. The virtual bundle $1-L$

For the additive inverse $1-L$ of the virtual bundle $L-1$ on $\mathbb{CP}^\infty$, the total Chern series is $(1+xt)^{-1}$, where $x=c_1^E(L)$. Thus the classifying map $\lambda^-$ induces
$$\begin{aligned}
(\lambda^-)^*\colon E^*(BU)&\longrightarrow E^*(\mathbb{CP}^\infty)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[x]]\\
c_i&\longmapsto(-x)^i.
\end{aligned}$$

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3(ii)–(v): specialize the rank restriction to $BU(1)$ and apply the Whitney sum formula to the additive inverse in $BU$.
- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, paragraph before Proposition 3.4: the maps classifying $L-1$ and $1-L$ are inverses under Whitney sum.

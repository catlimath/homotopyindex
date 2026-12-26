---
kind: Homology
objects: [moore]
related: [moore-ordinary-homology, moore-bp-homology, moore-morava-k-homology, moore-topological-k-homology, k1-local-moore]
names:
  - E homology of a Moore spectrum
  - E_*(S/p^r)
  - Moore spectrum cofiber short exact sequence
  - name: Spanier Whitehead dual of a mod p power Moore spectrum
    heading: Cohomology and the dual Moore spectrum
  - name: E cohomology of a Moore spectrum
    heading: Cohomology and the dual Moore spectrum
index:
  - Spanier–Whitehead duality
  - cofiber sequence
---

# Homology with coefficients in a spectrum

## Result

Let $p$ be prime and $r\ge1$. The Moore spectrum $\mathbb S/p^r$ is defined by the cofiber sequence
$$\mathbb S\xrightarrow{p^r}\mathbb S\xrightarrow{i}\mathbb S/p^r\xrightarrow{\partial}\Sigma\mathbb S.$$
For any spectrum $E$ and any $q\in\mathbb Z$ there is a natural short exact sequence
$$0\longrightarrow E_q/p^rE_q\xrightarrow{i_*} E_q(\mathbb S/p^r)
\xrightarrow{\partial_*}\ker\bigl(E_{q-1}\xrightarrow{p^r}E_{q-1}\bigr)\longrightarrow0.$$ {.primary}
If $E_*$ is $p$-torsion-free, then $i_*$ induces $E_*/p^r\cong E_*(\mathbb S/p^r)$. In general the sequence need not split. For example, [the extension for $\mathrm{KO}_2(\mathbb S/2)$](#reference/moore-spectrum-homology?at=moore-topological-k-homology) is nonsplit.

## Details

### Cohomology and the dual Moore spectrum

Let $i\colon\mathbb S\to\mathbb S/p^r$ be the bottom-cell inclusion and $\partial\colon\mathbb S/p^r\to\Sigma\mathbb S$ the boundary. For any spectrum $E$,
$$D(\mathbb S/p^r)\simeq\Sigma^{-1}\mathbb S/p^r,\qquad E^q(\mathbb S/p^r)\cong E_{1-q}(\mathbb S/p^r),$$ {.computation}
and the cofiber sequence gives
$$0\longrightarrow E_{1-q}/p^r E_{1-q}\xrightarrow{\partial^*}E^q(\mathbb S/p^r)
\xrightarrow{i^*}\ker\bigl(E_{-q}\xrightarrow{p^r}E_{-q}\bigr)\longrightarrow0.$$ {.computation}

## Sources

- [Bhattacharya · Higher associativity of Moore spectra](https://arxiv.org/abs/1607.02702v2) — Abstract: the mod-p^r Moore spectrum is the cofiber of degree p^r on the sphere spectrum.
- [Ravenel · Nilpotence and Periodicity in Stable Homotopy Theory (2020 edition)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/nilpb2020.pdf) — §5.1 for the exact sequence in generalized homology and Theorem 5.2.1(i), (iv) for duality. The kernel, cokernel, and duality statements are direct applications to the defining cofiber.

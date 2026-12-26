---
kind: Duality
objects: [kn, v-one, sphere]
related: [k2-v1-three, k2-picard-three, det-sphere-v1-three]
crossReferenceTitle: 'Gross–Hopkins duality for $K(2)$-local $V(1)$ at $p=3$'
names:
  - Exotic factor in the Gross Hopkins dualizing spectrum at 3
  - Gross Hopkins duality pairing for V(1)
  - I2 at the prime 3
index:
  - Gross–Hopkins duality
  - Smith–Toda complex
  - exotic invertible spectra
---

# Duality for $V(1)$ at height two

## Result

At $p=3$, the effect of tensoring with the localized Smith–Toda complex $V=L_{K(2)}V(1)$ distinguishes the exotic factor in $I_2$. With the determinant sphere of Goerss–Henn,
$$I_2\simeq\Sigma^2\mathbb S\langle\det\rangle\otimes P,$$ {.primary}
where $P$ is the [unique exotic class](#reference/local-picard-groups?at=k2-picard-three) such that $P\otimes V\simeq\Sigma^{48}V$.

The [determinant sphere](#reference/local-picard-groups?at=det-sphere-v1-three) satisfies $\mathbb S\langle\det\rangle\otimes V\simeq\Sigma^{72}V$. Since $V$ is $144$-periodic and $D_2V\simeq\Sigma^{-6}V$, we have
$$\begin{aligned}
I_2\otimes V&\simeq\Sigma^{2+72+48}V\simeq\Sigma^{-22}V,\\
F(V,I_2)&\simeq\Sigma^{-6}(I_2\otimes V)\simeq\Sigma^{-28}V.
\end{aligned}$$

As $V(1)$ is finite of type two, $M_2V\simeq V$. Taking $\pi_{-q}$ of the dual of $V$ therefore gives
$$\operatorname{Hom}(\pi_qV,\mathbb Q/\mathbb Z)\cong\pi_{28-q}V.$$ {.computation}

## Sources

- [Goerss–Henn · The Brown–Comenetz dual of the K(2)-local sphere at the prime 3 (2016)](https://arxiv.org/pdf/1212.2836#page=10) — Theorem 3.4 and its proof for the pairing and the Spanier–Whitehead dual, Example 3.7 and Remark 3.8 for periodicity and realization, Theorems 5.4, 6.4, 7.1, and Corollary 7.2 for the spectrum equivalences.

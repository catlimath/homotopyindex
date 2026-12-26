---
kind: Homology
objects: [bu, cp, e-bu, ku-periodic]
related: [bu-general-cohomology, bu-finite-rank-cohomology, cp-bu-line]
names:
  - pairing of BU homology with Chern classes
  - Kronecker pairing on BU
  - BU homology dual basis to monomial symmetric functions
index:
  - monomial symmetric functions
  - Kronecker pairing
crossReferenceTitle: 'The pairing between $E_*(BU)$ and symmetric functions'
---

# The pairing with symmetric functions

## Result

Let $E$ be complex oriented. Write $b_i$ for the image of the class dual to $c_1^E(L)^i$ under $L\mapsto L-1$. For a partition $\lambda=(\lambda_1,\ldots,\lambda_r)$, let $b_\lambda=b_{\lambda_1}\cdots b_{\lambda_r}$ and let $m_\lambda$ be the [monomial symmetric function](#reference/cohomology-bu?at=bu-finite-rank-cohomology) in the Chern roots.

For any symmetric series $f$ in the Chern roots, the Kronecker pairing is given by
$$\begin{aligned}
\langle b_\lambda,m_\mu\rangle&=\delta_{\lambda\mu},\\
\langle b_\lambda,f\rangle&=[x_1^{\lambda_1}\cdots x_r^{\lambda_r}]\,f(x_1,\ldots,x_r,0,\ldots).
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

On $(\mathbb{CP}^\infty)^r$, let $L_i$ be the pullback of the tautological line $L$ along the $i$th projection. Let $\beta_j$ be dual to $c_1^E(L)^j$. The product $b_\lambda$ is the image of $\beta_{\lambda_1}\otimes\cdots\otimes\beta_{\lambda_r}$ under the map classifying $\bigoplus_{i=1}^r L_i-r$. Pullback to this product of projective spaces sets all but $r$ roots to zero. Each distinct monomial in $m_\mu$ occurs once.

### Example

Since $c_1^2=m_{(2)}+2m_{(1,1)}$ and $c_2=m_{(1,1)}$, the pairings are
$$\begin{array}{c|cc}
 &c_1^2&c_2\\ \hline
 b_2&1&0\\
 b_1^2&2&1
\end{array}$$

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemmas 4.1–4.3. The pairing follows by restriction to sums of lines.

// Pages organize results by mathematical subject. Search and citations still address individual results.
const subjects = new Map(catalog.references.map(page => [page.id, page]));
const recordById = new Map([...entries, ...proposals]);
const subjectByRecord = new Map(), compactIds = new Set();
for (const subject of subjects.values()) {
  for (const section of subject.sections) {
    for (const id of section.members) { subjectByRecord.set(id, subject); if (!subject.collection && section.group==='Examples') compactIds.add(id); }
  }
}
const sphereSubject = catalog.spherePage;
for(const section of sphereSubject.sections)for(const id of section.members)subjectByRecord.set(id,sphereSubject);
function editSource(path,label){
  if(!catalog.repository.url)return null;
  const {url,branch}=catalog.repository;
  const a=link(url+'/edit/'+branch.split('/').map(encodeURIComponent).join('/')+'/'+path.split('/').map(encodeURIComponent).join('/'),'source-action',label);
  a.target='_blank';a.rel='noopener noreferrer';return a;
}
function contributionLinks(parent,page){
  const bar=tag('p','query-hint');parent.append(bar);
  bar.append(link(contributeURL({kind:'result',page:page.id}),'contribute-new','Suggest a result'));
  if(!catalog.repository.url)return bar;
  const {url,branch}=catalog.repository;
  bar.append(' · ',editSource('content/'+page.id+'/page.yml','Edit page details'));
  const a=link(url+'/new/'+branch.split('/').map(encodeURIComponent).join('/')+'/content/'+encodeURIComponent(page.id)+'/','source-action','Add a result');
  a.target='_blank';a.rel='noopener noreferrer';bar.append(' · ',a);return bar;
}
function subjectURL(page, id) {
  if(page===sphereSubject && id && Object.hasOwn(page.rowNotes,id)){
    const row=page.rowNotes[id];return sphereHref({type:row.stem===undefined?'unstable':'stable',...row});
  }
  return uri('reference',page.id) + (id ? '?' + new URLSearchParams({at:id}) : '');
}
// A surviving bare bookmark may have to open a formerly narrower section. New links
// to that page's overview go to the general lead, not to the historical default.
function overviewURL(page) {
  const lead = Object.hasOwn(catalog.pageDefaults,page.id) ? page.sections[0].members[0] : null;
  return subjectURL(page,lead);
}
// Historical subsection addresses. Each row gives the old record and heading,
// the current heading (null for the record itself), and an optional new record.
const movedSubsections = [
  ["bp-hazewinkel", "Converting between Hazewinkel and Araki generators", null],
  ["bp-hazewinkel", "Examples. Low degrees", null],
  ["mspin-low-coefficients", "Comparison with connective topological modular forms", null],
  ["mspin-low-coefficients", "Generators from framed bordism", null],
  ["msu-low-coefficients", "Additive ranks in all degrees", null],
  ["msu-low-coefficients", "Selected integral generators", null],
  ["msu-invert-two", "Contrast with integral bordism", null],
  ["msu-mu-forgetful", "Images through degree six", null],
  ["msu-mu-forgetful", "Derivation from tangent Chern numbers", null],
  ["k2-v1-three", "$I_2\\otimes V(1)$", null],
  ["k2-v1-three", "$F(V(1),I_2)$", null],
  ["tmf-delta-image", "Negative homotopy and multiplication", null],
  ["tmf1-3-compactified-periodic", "The group in a single degree", null],
  ["tmf1-3-compactified-periodic", "Compactified coefficients", null],
  ["tmf1-3-compactified-periodic", "Restriction to smooth elliptic curves", null],
  ["tmf0-2-coefficients", "Compactified coefficients", null],
  ["tmf0-2-isogenies", "Action on the periodic generators", null],
  ["tmf0-2-isogenies", "Square of the operation", null],
  ["tmf0-3-invert-six", "Derivation from homotopy fixed points", null],
  ["tmf1-3-compactified-periodic", "The cofiber of multiplication by $a_3$", null],
  ["tmf1-3-compactified-periodic", "Degree-zero coordinate and complete rings", null],
  ["tmf1-3-compactified-periodic", "Derivation from the ordinary locus", null],
  ["k1-sphere-odd", "$L_{K(1)}\\mathbb{S}\\to L_p$ at odd $p$", null],
  ["k1-sphere-odd", "$L_{K(1)}\\mathbb{S}\\to\\mathrm{KO}_2^\\wedge$ at $p=2$", null],
  ["k1-sphere-odd", "Additive generators $\\rho_a,\\mu_a,\\xi_a$", null],
  ["k1-sphere-odd", "Products of $\\rho_a,\\mu_a,\\xi_a$", null],
  ["ko-connective-coefficients", "Postnikov stages", null],
  ["connective-wood-sequence", "Wood’s cofiber sequence", null],
  ["connective-wood-sequence", "Mod-$2$ homology", null],
  ["connective-wood-sequence", "Wood’s sequence for Postnikov truncations", null],
  ["er-restriction", "Differentials at arbitrary height", null],
  ["bp-hazewinkel", "Derivation from the logarithms", null],
  ["bp-hazewinkel", "Examples", null],
  ["bp-hazewinkel", "Reductions modulo $p$ and lower generators", null],
  ["bp-hazewinkel", "Araki generators", null],
  ["stable-classical-groups", "Minimal-geodesic maps $\\pi_k(M^\\nu)\\to\\pi_{k+1}M$", null],
  ["stable-classical-groups", "$\\pi_kO\\cong\\pi_{k+4}Sp$ and $\\pi_kSp\\cong\\pi_{k+4}O$ from the sequences", null],
  ["stable-classical-groups", "$O\\to\\Omega^8O$ and $U\\to\\Omega^2U$", null],
  ["classical-group-stabilization", "Bundles $G(n)\\to G(n+1)\\to S^m$", null],
  ["classical-group-stabilization", "$\\pi_iG(n)\\to\\pi_iG(n+1)$ at $i=n-1$, $2n$, $4n+2$", null],
  ["stable-classical-groups", "$\\pi_iU$ for $i\\le1$ and $\\pi_iO$, $\\pi_iSp$ for $i\\le3$", null],
  ["stable-classical-groups", "$\\pi_iSO$ and $\\pi_iSU$", null],
  ["unitary-first-unstable", "$\\pi_{2n}U(n)$ as a quotient of $\\pi_{2n+1}S^{2n+1}$", null],
  ["unitary-first-unstable", "Examples. $n=2,3,4$", null],
  ["unitary-first-unstable", "$\\pi_{2n}U(n)\\to\\pi_{2n}S^{2n-1}$ and degrees $2n+1$, $2n+2$", null],
  ["k2-moore-large", "Kernel of the comparison map", null],
  ["k2-moore-large", "Example. One stem at $p=5$", null],
  ["k2-moore-large", "Why the divisible strings occur", null],
  ["height-two-moore-powers", "Bottom classes, boundaries and the Bockstein", null],
  ["height-two-moore-powers", "Reduction and inclusion of coefficients", null],
  ["height-two-moore-powers", "Why the coefficient classes split", null],
  ["height-two-moore-powers", "Why the comparison misses different stems on its two sides", null],
  ["height-two-moore-powers", "The inverse limit under reduction", null],
  ["k2-v1-large", "Example. At $p=5$", null],
  ["k2-v1-large", "Why the tensor and function shifts differ", null],
  ["k2-v1-large", "Why the Moore shift is not an integer", null],
  ["k2-generalized-moore-large", "The boundary on the named $V(1)$ classes", null],
  ["k2-generalized-moore-large", "Example. The top and bottom of one string at $p=5$", null],
  ["k2-generalized-moore-large", "The $E(2)$-local cofiber maps", null],
  ["k2-generalized-moore-large", "Derivation", null],
  ["k2-v1-large", "Example. One period at $p=5$", null],
  ["johnson-wilson-coefficients", "Homotopy fixed points", null],
  ["e1-local-sphere", "Derivation from the chromatic fracture square", null],
  ["e1-local-sphere", "The fiber sequence at odd primes", null],
  ["e2-sphere-large", "The terms not in the six-row table", null],
  ["k2-sphere-large", "Example. A positive stem and a negative stem at $p=5$", null],
  ["k2-sphere-large", "The negative family in the table change", null],
  ["bp-to-en", "Example. Height two", null],
  ["ku-snaith-bott-inversion", "Homology of $\\mathrm{KU}$", null],
  ["er-restriction", "The $x$-adic filtration", null],
  ["tmf-full-two-periodic", "Forgetting two labels", null],
  ["tmf1-5-periodic-coefficients", "Verification", null],
  ["mo-coefficients", "Generator criterion and representatives", null],
  ["mo-coefficients", "Additive structure", null],
  ["mso-low-groups", "Wall’s description of the torsion", null],
  ["mso-low-groups", "The table from Wall’s description", null],
  ["mso-low-groups", "Image as a kernel", null],
  ["mso-modulo-torsion", "The Pontryagin power sum", null],
  ["mso-modulo-torsion", "Examples. Complex projective spaces $\\mathbb{CP}^{2n}$", null],
  ["v1-e8-five", "Example. Degrees $57$ and $58$", null],
  ["v1-e8-three", "Example. Degrees $57$ and $58$", null],
  ["johnson-wilson-coefficients", "Height one", null],
  ["ku-ko-coefficients", "Complexification $KO\\to KU$", null],
  ["ku-ko-coefficients", "Realification $KU\\to KO$", null],
  ["ku-ko-coefficients", "Conjugation and the composites", null],
  ["k2-v1-three", "Example. Multiplication by $\\beta_1$ in stem $5$", null],
  ["k2-moore-large", "Reading the summands", null],
  ["bu-cover-mod-p", "Example. $BU\\langle8\\rangle$", "Example. Generators on $BU\\langle6\\rangle$"],
  ["bu-cover-mod-p", "Odd cohomology at $p=2$", "The fiber factors"],
  ["bu-cover-divisibility", "Example. $BU\\langle8\\rangle$", "Example. Which class defines $BU\\langle8\\rangle$?"],
  ["bu-cover-divisibility", "Examples", "The first nonzero Chern class"],
  ["wilson-atomic", "Example. $BU\\langle6\\rangle$", "Ranks without a chosen multiplication"],
  ["wilson-atomic", "The Pontryagin product for $1\\le k<\\nu(h)$", null],
  ["wilson-atomic", "Examples of $W_{h,2k}$", "Example. The splitting of $BU$ at $p=2$"],
  ["bp-integral-cohomology", "Example. Degrees zero and one", "Example. The bottom class"],
  ["kn-finite-abelian-eilenberg-maclane", "Example. $K(\\mathbb F_9,2)$ and $K(\\mathbb Z/9,2)$", "Example. Unequal truncations at height three"],
  ["kn-finite-abelian-eilenberg-maclane", "Dimensions for a finite group", "Basis in each degree"],
  ["kn-finite-abelian-eilenberg-maclane", "Dimensions with a free summand", "Mixed groups", "kn-integral-eilenberg-maclane-cohomology"],
  ["kn-finite-abelian-eilenberg-maclane", "Counting periodic monomials", "Basis in each degree"],
  ["kn-finite-abelian-eilenberg-maclane", "Why the presentations tensor", null],
  ["kn-finite-abelian-eilenberg-maclane", "Example. $K(3)^*K(\\mathbb Z/3,2)$ at $p=3$", "Example. Unequal truncations at height three"],
  ["kn-finite-abelian-eilenberg-maclane", "Map. Pullback along the integral Bockstein", null, "kn-integral-eilenberg-maclane-bockstein-cohomology"],
  ["kn-finite-abelian-eilenberg-maclane", "Naturality of the Bockstein", null, "kn-integral-eilenberg-maclane-bockstein-cohomology"],
  ["kn-finite-abelian-eilenberg-maclane", "Example. Height three, space degree two", "Example. Unequal truncations at height three"],
  ["kn-finite-abelian-eilenberg-maclane", "Reading the two lists", "Cyclic factors"],
  ["kn-integral-eilenberg-maclane-cohomology", "Groups in one degree", null],
  ["kn-integral-eilenberg-maclane-cohomology", "Why a product occurs in cohomology", null],
  ["kn-integral-eilenberg-maclane-cohomology", "Reading the degrees from the finite Bockstein at $p=2$", null],
  ["kn-integral-eilenberg-maclane-multiplication", "Restoring the grading", null],
  ["kn-integral-eilenberg-maclane-bockstein-cohomology", "Kernel of the pullback", null],
  ["em-abelian-mod-p-cup", "Why the factors tensor", null],
  ["em-abelian-mod-p-cup", "Examples. $n=1$, $2$ and $3$", "Example. $K(\\mathbb F_2,2)$"],
  ["em-abelian-mod-p-cup", "Example. Poincaré series of $K(\\mathbb Z/2,2)$", "At $p=2$"],
  ["em-abelian-mod-p-cup", "Why the excess bound is $e(I)<n$", "At $p=2$"],
  ["em-abelian-mod-p-cup", "Transgression in the path fibration", "At $p=2$"],
  ["em-abelian-mod-p-cup", "Verification", "At $p=2$"],
  ["em-abelian-mod-p-cup", "Example. $H^*(K(\\mathbb Z,4);\\mathbb F_2)$ through degree $13$", "At $p=2$"],
  ["em-abelian-mod-p-cup", "Comparison with $K(\\mathbb Z/2,n)$", "Fundamental classes and Bocksteins"],
  ["em-abelian-mod-p-cup", "Example. $K(\\mathbb Z/p^r,1)$", "At odd primes"],
  ["em-abelian-mod-p-cup", "Example. $K(\\mathbb Z,3)$", "At odd primes"],
  ["em-abelian-mod-p-cup", "Example. $K(\\mathbb Z/p^r,2)$", "Example. $K(\\mathbb F_p,2)$ at odd primes"],
  ["em-abelian-mod-p-cup", "From the Milnor primitives to squares", null],
  ["em-abelian-mod-p-cup", "Example. $K(\\mathbb Z,3)$ and $K(\\mathbb Z/p,2)$", "Example. $K(\\mathbb F_p,2)$ at odd primes"],
  ["kz-cyclic-odd-cohomology-maps", "Example. $\\mathbb Z\\oplus C_6\\to C_9$ at $p=3$", null],
  ["kz-cyclic-odd-cohomology-maps", "Why the two matrices differ", null],
  ["kz-cyclic-odd-cohomology-maps", "Prime two: image and kernel for higher exponents", "Example. Inclusion and quotient"],
  ["kz-cyclic-odd-cohomology-maps", "Prime two: inclusion and reduction in adjacent exponents", "Example. Inclusion and quotient"],
  ["qs0-mod2-homology", "May's generators $x_I=Q^I[1]*[1-2^{\\ell(I)}]$ in the $1$-component", null],
  ["qsn-mod2-homology", "Classes with $e(I)=n$ are iterated squares", "Admissibility and excess"],
  ["loop-sphere-cohomology", "Cup products dual to the coproduct on $T(x_n)$", null],
  ["loop-sp-oriented-cohomology", "Induced maps", null],
  ["torus-cup-ring-and-power-maps", "Pullback from the stable splitting of $T^2$", "Example. A character of the two-torus", "torus-cohomology-maps"],
  ["torus-cup-ring-and-power-maps", "Induced map of an integer matrix", null, "torus-cohomology-maps"],
  ["torus-pontryagin-ring", "$b_i^2=\\eta_Eb_i$ from the stable splitting of $S^1$", null],
  ["torus-pontryagin-ring", "Induced map of an integer matrix", null, "torus-homology-maps"],
  ["unitary-group-cohomology", "Hopf structure", null],
  ["unitary-group-cohomology", "Examples. $U(1)$, $SU(2)$ and $SU(3)$", null],
  ["unitary-group-cohomology", "$SU(n)\\to U(n)$ and $U(n-1)\\to U(n)$ on cohomology", "Restrictions"],
  ["unitary-group-cohomology", "Induction on the complex Stiefel manifolds", null],
  ["unitary-group-cohomology", "Hopf structure and restriction", "Restrictions"],
  ["unitary-group-cohomology", "Examples. $Sp(1)$ and $Sp(2)$", null],
  ["unitary-group-cohomology", "$Sp\\to U$ on cohomology", "Restrictions"],
  ["so-group-mod-two-cohomology", "Simple system of generators", null],
  ["so-group-mod-two-cohomology", "Steenrod squares", null],
  ["so-group-mod-two-cohomology", "Examples. $SO(2)$ through $SO(5)$", "Example. $SO(3)$"],
  ["so-group-mod-two-cohomology", "Stable group and homology", "Stabilization"],
  ["so-group-mod-two-cohomology", "Odd and even rank", "After inverting $2$"],
  ["so-group-mod-two-cohomology", "Stable group and $\\mathrm{Spin}(n)$", "Stabilization"],
  ["so-group-integral-cohomology", "Torsion and mod 2 reduction", "Integral products"],
  ["so-group-integral-cohomology", "Examples. $SO(2)$ through $SO(5)$", "Example. A nonzero odd square on $SO(5)$"],
  ["gr-complex-oriented-cohomology", "Alternate presentations", "Chern roots and Schur polynomials"],
  ["gr-complex-oriented-cohomology", "Example. $Gr(2,4)$", "Example. $\\mathrm{Gr}(2,4)$"],
  ["gr-complex-oriented-cohomology", "Poincaré duality", "Chern roots and Schur polynomials"],
  ["gr-complex-oriented-cohomology", "Pieri rules", "Chern roots and Schur polynomials"],
  ["gr-complex-oriented-cohomology", "Example. The ring of $Gr(2,4)$", "Example. $\\mathrm{Gr}(2,4)$"],
  ["gr-complex-oriented-cohomology", "Examples. A coefficient and a square in $Gr(3,6)$", "Chern roots and Schur polynomials"],
  ["gr-complex-oriented-cohomology", "The limit with $k$ fixed", null, "gr-infinite-cohomology"],
  ["gr-complex-oriented-cohomology", "Deduction from the projective bundle theorem", null],
  ["flag-integral-presentation", "Flag bundles", "Flag bundles and root order"],
  ["flag-integral-presentation", "Schubert classes and Schubert polynomials", "Flag bundles and root order"],
  ["flag-integral-presentation", "Example. $Fl(3)$", "Example. $\\mathrm{Fl}(3)$"],
  ["flag-integral-presentation", "Partial flags", null],
  ["flag-integral-presentation", "Grassmannian permutations", "Pullback from the Grassmannian"],
  ["elementary-abelian-two-integral", "Why the kernel computes the integral ring", "Integral ring"],
  ["lens-oriented-cohomology", "Examples. $L^3(m)$ and $L^5(4)$", "Example. Integral cohomology"],
  ["lens-oriented-cohomology", "Reducing the relations", null],
  ["lens-oriented-cohomology", "Equivariant Thom sequence", null],
  ["lens-oriented-cohomology", "Circle bundle Gysin sequence", null],
  ["lens-oriented-cohomology", "The cyclic factors and the parity condition", null],
  ["real-projective-ko-groups", "Odd degree and its products", null],
  ["lens-oriented-homology", "Derivation from the finite cohomology groups", null],
  ["lens-oriented-homology", "Coordinates and the map to the next skeleton", "Example. Inclusion in a larger lens space"],
  ["lens-oriented-homology", "Image from the next skeleton", "Example. Inclusion in a larger lens space"],
  ["hopf-cofiber-ku-adams", "Stable Adams operation", null],
  ["hopf-cofiber-ku-adams", "Derivation from $\\mathrm{KU}^0(\\mathbb{CP}^2)$", "Basis and suspension shift"],
  ["v1-stable-su", "Why the even classical map is injective", "Why the even classical map is injective", "v1-su3-two"],
  ["thh-bokstedt-perfect-fields", "Why the generator is $\\sigma^2(p)$", "Choice of generator"],
  ["thh-bokstedt-perfect-fields", "The map induced by $\\mathbb F_p\\to k$", "Choice of generator"],
  ["thh-bokstedt-perfect-fields", "Compatibility with the circle-level Frobenius", "Cyclotomic Frobenius"],
  ["tc-perfect-fields-groups", "Computing the fiber of $\\operatorname{can}-\\varphi$", null],
  ["tc-perfect-fields-groups", "Finite field inclusions", "Example. Finite and algebraically closed fields"],
  ["tc-perfect-fields-groups", "Algebraically closed fields", "Example. Finite and algebraically closed fields"],
  ["tc-minus-tp-perfect-fields", "Normalization of the generators", "Canonical map and Frobenius"],
  ["tc-minus-tp-perfect-fields", "How the Bökstedt class detects $p$", null],
  ["tc-minus-tp-perfect-fields", "Why Witt vectors occur for a perfect field", null],
  ["tc-minus-tp-perfect-fields", "Compatible square with $\\mathrm{THH}$", "Canonical map and Frobenius"],
  ["thh-fp-relative-z-coefficients", "The Hochschild–Kostant–Rosenberg filtration and the bar spectral sequence", null],
  ["thh-fp-relative-z-coefficients", "Normalization of the divided powers", "Basis and multiplication"],
  ["thh-fp-relative-z-coefficients", "What differs from neighboring theories", null, "thh-fp-relative-z"],
  ["thh-fp-relative-z-coefficients", "Perfect fields", null],
  ["thh-fp-relative-z", "Kernel, image and indecomposables", null],
  ["thh-fp-relative-z", "The map of spectra", null],
  ["thh-fp-relative-z", "Why $x$ maps to a generator", null],
  ["thh-fp-relative-z", "Fiber of the comparison", null],
  ["tc-sphere-splitting", "Bottom group and projection to the sphere", null],
  ["tc-sphere-splitting", "Relative trace equivalence", null],
  ["thh-bokstedt-integers", "Examples. The first positive-degree groups and their products", null],
  ["thh-bokstedt-integers", "Completion at a prime", null],
  ["thh-bokstedt-integers", "Why localization commutes with THH", null],
  ["thh-bokstedt-integers", "The same argument fails for $\\mathbb Z_p$", null],
  ["thh-z-to-fp", "Not null on the positive part", "Reduction on Eilenberg–MacLane summands"],
  ["thh-zp-p-complete", "Examples. Low degrees at $p=2$ and $p=3$", null],
  ["thh-zp-p-complete", "Why the integers and the $p$-adic integers agree after completion", null],
  ["thh-zp-p-complete", "Direct calculation by descent from $\\mathbb S[z]$", "From relative to absolute homotopy", "thh-zp-relative-uniformizer"],
  ["thh-zp-uncompleted", "Arithmetic fracture square", null],
  ["thh-zp-uncompleted", "The three corners", null],
  ["thh-zp-uncompleted", "The Mayer–Vietoris sequence of the arithmetic fracture square", null],
  ["thh-zp-uncompleted", "The forms are nonzero in every degree", null],
  ["thh-zp-uncompleted", "Comparison with the completion", null],
  ["thh-zp-p-complete", "From the Krause–Nikolaus DGA", "Mod $p$ homotopy"],
  ["thh-zp-p-complete", "Relation to the $p$-complete groups", "Mod $p$ homotopy"],
  ["thh-zp-p-complete", "Filtration argument and names for odd primes", "Mod $p$ homotopy"],
  ["thh-zp-uncompleted", "Fracture squares for both ends", null],
  ["thh-zp-uncompleted", "The completed target", null],
  ["thh-zp-uncompleted", "Agreement with the general connectivity statement", null],
  ["thh-zp-relative-uniformizer", "Base change and the residue field", null],
  ["thh-zp-relative-uniformizer", "Choice of generator", null],
  ["thh-zp-relative-uniformizer", "Uncompleted relative THH", null],
  ["thh-zp-relative-uniformizer", "Recovering the source by descent", "From relative to absolute homotopy"],
  ["thh-spherical-polynomial", "Derivation of the ring structure", null, "thh-spherical-laurent"],
  ["thh-spherical-polynomial", "Several variables", null, "thh-spherical-laurent"],
  ["thh-spherical-polynomial", "Several variables from one", null],
  ["thh-spherical-polynomial", "Mod $p$ homology", null],
  ["thh-spherical-laurent", "Splitting by loop degree with the circle action", "Inverting one variable", "thh-spherical-polynomial"],
  ["thh-spherical-laurent", "Derivation of the splitting and the ring structure", null],
  ["thh-spherical-laurent", "Mod $p$ homology", null],
  ["thh-fp-polynomial", "Derivation", null],
  ["thh-fp-polynomial", "Squares of the exterior classes at $p=2$", null],
  ["thh-fp-polynomial", "Examples. Degrees zero, one and two", "Example. Two variables in degree two"],
  ["thh-fp-polynomial", "Why the map kills exactly $x$", "Comparison with Hochschild homology"],
  ["k-truncated-polynomial-witt", "Example. Low degree: $K_1$", "Example. Principal units"],
  ["k-truncated-polynomial-witt", "Special exponents", null],
  ["k-truncated-polynomial-witt", "Relation to the cyclotomic trace", null],
  ["k-truncated-polynomial-finite-fields", "From Witt vectors to groups", null],
  ["k-truncated-polynomial-finite-fields", "Example. Dual numbers in low degrees", "Example. $K_3$ of the dual numbers"],
  ["k-truncated-polynomial-finite-fields", "Independent check", null],
  ["k-truncated-polynomial-finite-fields", "Total Hochschild homology", null],
  ["k-truncated-polynomial-finite-fields", "Homotopy of the summands", null],
  ["k-truncated-polynomial-finite-fields", "Example. Dual numbers", "Example. $K_3$ of the dual numbers"],
  ["k-truncated-polynomial-finite-fields", "Case $p\\nmid e$", null],
  ["thh-mu-integral-coefficients", "Thom spectrum form", null],
  ["thh-mu-integral-coefficients", "Other generator choices", "Suspensions of cooperations"],
  ["thh-mu-integral-coefficients", "Circle operator", null, "thh-mu-circle"],
  ["thh-mu-integral-coefficients", "Retraction and flatness", "Even base change"],
  ["thh-bp-coefficients", "The spectral sequence of the cyclic bar construction", null],
  ["thh-bp-coefficients", "Circle operator", null, "thh-bp-circle"],
  ["thh-ell-p-local-homotopy", "Reading F", "Divisibility of the odd classes"],
  ["thh-ell-p-local-homotopy", "Example. The first gluing: $T_1$", "Example. An extension at $p=2$", "thh-ell-torsion"],
  ["thh-ell-p-local-homotopy", "Sign of the relation on $g_\\varnothing$", null, "thh-ell-torsion"],
  ["thh-ell-p-local-homotopy", "Periodic Adams summand", "The periodic Adams summand"],
  ["thh-ell-p-local-homotopy", "The $p$- and $v_1$-Bockstein spectral sequences", null, "thh-ell-hz-coefficients"],
  ["thh-ell-mod-p-homology", "How it is computed", null],
  ["thh-ell-mod-p-homology", "Naming conventions", null],
  ["thh-ell-hz-coefficients", "Where the towers come from", "Coefficients in $k(1)$"],
  ["thh-ell-hz-coefficients", "Example. The first towers at $p=2$", "Example. The first two $v_1$-towers"],
  ["thh-ell-hz-coefficients", "The Bockstein spectral sequence", null],
  ["thh-ell-hfp-coefficients", "Consequence in low degrees", "$V(1)$-homotopy"],
  ["thh-bp2-v2", "Misprint in Definition 3.4", null],
  ["thh-bp2-v2", "Tate construction", "Cyclotomic Frobenius"],
  ["c2-mod-two-coefficients", "Borel cohomology and geometric fixed points", null, "c2-borel-geometric"],
  ["c2-mod-two-coefficients", "Checks", "Example. A class in stem two"],
  ["c2-integral-coefficients", "The Talbot 2016 chart", null],
  ["c2-integral-coefficients", "Borel cohomology and geometric fixed points", null, "c2-borel-geometric"],
  ["c2-integral-coefficients", "Checks", "Example. The quotient of $S^{2\\sigma}$"],
  ["moore-v1-two", "Action of the Adams self-map on $\\mathrm{BP}_*(\\mathbb{S}/p)$", "Action on $\\mathrm{BP}$-homology"],
  ["moore-v1-two", "Action of the Adams self-map on $K(h)_*(\\mathbb{S}/p)$", null],
  ["moore-v1-two", "The basis of $K(2)_*A_1$", "Choices at $p=2$"],
  ["mspin-abs-connectivity", "The map in degree eight", "The kernel of the spin orientation"],
  ["mspin-abs-connectivity", "Surjectivity on coefficients", "The real index and complexification"],
  ["mu-cyclic-power-finite-complexes", "Example. $[\\mathbb{CP}^1]$ with $m=3$", "Example. The projective line"],
  ["mp-periodic-power-example", "Example. The orientation coordinate", "Example. The degree-zero coordinate"],
  ["mp-periodic-power-example", "Example. The coefficient $2$", null, "mu-power-sums"],
  ["mu-hopf-ring", "Components, products, and coproduct", null],
  ["mu-hopf-ring", "Example. The coefficient of $st$", "Example. The two occurrences of $v_1$"],
  ["bp-hopf-ring", "Components, products, and coproduct", null, "mu-hopf-ring"],
  ["bp-hopf-ring", "The $p$-series relation", null],
  ["bp-hopf-ring", "Example. The first two relations at $p=2$", "Example. The two occurrences of $v_1$", "mu-hopf-ring"],
  ["bp-hopf-ring", "$\\sum_i[v_i]\\circ b_{p^{n-i}}^{\\circ p^i}=0$ modulo $I^{\\circ2}$", "Passing to indecomposables"],
  ["bp-hopf-ring-basis", "Example. The second space at $p=2$", "Example. Degree four at $p=2$"],
  ["bp-hopf-ring-basis", "Primitives", "Example. A primitive that is decomposable", "bp-hopf-ring"],
  ["bp-hopf-ring-basis", "Associated graded $E_*QH_*\\cong\\mathbb F_p[u_i,b_{(k)}]/(r_1,r_2,\\ldots)$", "Passing to indecomposables", "bp-hopf-ring"],
  ["ku-zero-space-hopf-ring", "$P_i\\circ P_j$ and $[m]\\circ P_j$ from universal line bundles", "Products of sums"],
  ["kn-algebraic-picard", "Reduction to $k^\\times$", null],
  ["en-teichmuller-action", "Cohomology for a cyclic subgroup of Teichmüller units", "Invariant monomials"],
  ["en-teichmuller-action", "Source statements and other Witt units at height two", "Example. Height two at $p=3$"],
  ["en-teichmuller-action", "Cohomology of a cyclic Galois subgroup", "Field automorphisms", "en-cyclic-weights"],
  ["en-teichmuller-action", "Special cases in the literature", "Example. Height one and Adams operations"],
  ["e2-q8-action-two", "Formulas for $j$ and $k$", null],
  ["e2-q8-action-two", "Reduction mod 2", null],
  ["e2-q8-action-two", "Invariance of $\\Delta$, $c_4$ and $c_6$", null],
  ["e2-q8-action-two", "Geometric origin and Galois", null],
  ["e2-q8-action-two", "Comparison with the Honda formal group", null],
  ["en-cp-action-height-p-minus-one", "Leading terms of $s$ on $u$ and $uu_1$", "Example. The order-three substitution"],
  ["en-cp-action-height-p-minus-one", "Verification of the formulas on $\\rho$", "Example. The order-three substitution"],
  ["en-cp-action-height-p-minus-one", "Fractional-linear formulas on deformation parameters", null],
  ["e4-c5-periodicity", "The full invariant ring", null],
  ["e4-c5-periodicity", "Comparison with the maximal finite subgroups", null],
  ["e4-c5-periodicity", "Example. The full invariant ring at $p=3$", "Filtration zero", "g24-homotopy-three"],
  ["en-stabilizer-linear", "Proof", null],
  ["en-stabilizer-linear", "Elements of order $p^a$", null, "g2-finite-subgroups-three"],
  ["en-stabilizer-linear", "Example. $p=3$, $h=4$", null],
  ["en-cyclic-two-action", "Example. Height two, $C_4$ ($n=2$, $m=1$)", null, "e2-c4-cohomology-two"],
  ["en-cyclic-two-action", "Formal inversion: $H^*(C_2;\\pi_*E_h)$", null, "e3-c2-differentials"],
  ["higher-real-picard-duality-odd", "Invertible modules and suspension periods", "Height $p-1$ at odd primes", "ring-picard-higher-real"],
  ["higher-real-picard-duality-odd", "Gross–Hopkins duality for the specified subgroups", null],
  ["e3-c2-differentials", "The $RO(C_2)$-graded differentials", null],
  ["real-morava-e-picard-duality-two", "Picard group and duality shift", null],
  ["g24-homotopy-three", "A product not visible in group cohomology", null],
  ["sd16-invariants-three", "Degree zero", "Example. The semidihedral group at $p=3$"],
  ["bspin-mod-two-cohomology", "Alternate presentations", null],
  ["bspin-mod-two-cohomology", "Transgressions of the fiber classes", null, "bspin-finite-mod-two-cohomology"],
  ["bspin-mod-two-cohomology", "Poincaré series", null],
  ["bspin-mod-two-cohomology", "Steenrod squares on $w_4$", "Example. The class in degree four"],
  ["bspin-mod-two-cohomology", "Comparison with $B\\mathrm{Spin}(n)$", null, "bspin-finite-mod-two-cohomology"],
  ["bspin-finite-mod-two-cohomology", "Which classes come from stable rank?", "The map from oriented characteristic classes", "bspin-mod-two-cohomology"],
  ["bspin-finite-mod-two-cohomology", "Examples. Ranks three, four and ten", "Example. A relation in degree seventeen"],
  ["bspin-rational-cohomology", "$B\\mathrm{Spin}(n)$", null],
  ["bspin-rational-cohomology", "Normalization of the classes", null],
  ["bspin-rational-cohomology", "Pullback along Whitney sum, and primitives", "Example. Stabilization in even rank"],
  ["bspin-rational-cohomology", "Pullback $H^*(BSO;\\Lambda)\\to H^*(B\\mathrm{Spin};\\Lambda)$", null],
  ["bspin-rational-cohomology", "Integral cohomology", null, "bspin-integral-cohomology"],
  ["bspin-integral-cohomology", "The normalization of the powers of two", "Stable polynomial generators", "bspin-integral-ring"],
  ["bspin-low-height-morava-k-cohomology", "Detection on products of spin circles", "Restriction to $(BS^1)^m$"],
  ["bspin-mod-two-homology", "Proof of polynomiality", null],
  ["bspin-mod-two-homology", "Dual basis and Poincaré series", null],
  ["bspin-mod-two-homology", "Duals of the Stiefel–Whitney classes", "Products and diagonal"],
  ["bspin-mod-two-homology", "The map $H_*(B\\mathrm{Spin};\\mathbb F_2)\\to H_*(BSO;\\mathbb F_2)$", "Image in the homology of $BO$"],
  ["bspin-finite-homology", "With $2$ invertible", "Finite rank", "bspin-rational-homology"],
  ["bspin-rational-homology", "Rational primitive generators", null],
  ["bspin-rational-homology", "The map $H_*(B\\mathrm{Spin};\\Lambda)\\to H_*(BSO;\\Lambda)$ and duality with cohomology", null],
  ["bspin-rational-homology", "Proof of the polynomial basis and the pairing", null],
  ["bspin-oriented-away-two", "The spin lift $f\\colon BSp\\to BSpin$", null],
  ["bspin-oriented-away-two", "Proof that $f$ is an equivalence after inverting 2", null],
  ["bspin-oriented-away-two", "Failure at $p=2$", null, "bspin-low-height-morava-k-homology"],
  ["bspin-oriented-away-two", "Finite rank", "Finite rank", "bspin-rational-homology"],
  ["bspin-low-height-morava-k-homology", "The map $K(n)_*(B\\mathrm{Spin})\\to K(n)_*(BSO)$", "Forgetting the spin structure"],
  ["bspin-low-height-morava-k-homology", "Method", null],
  ["boq-kn-cohomology", "A topological basis in symmetric functions", null, "boq-kn-symmetric-functions"],
  ["boq-kn-cohomology", "Example. Real planes at height one", "Example. The determinant of a real plane at height one", "boq-kn-symmetric-functions"],
  ["moq-kn-cohomology", "Example. Real lines", "Example. An annihilator in rank one"],
  ["moq-kn-cohomology", "Why the inverse limit is exact", null],
  ["moq-kn-cohomology", "The sphere-bundle restriction", null],
  ["boq-kn-homology", "Example. Height one", "Example. Rank two at height one and $p=2$"],
  ["boq-kn-homology", "Example. Real planes at height two", "Example. The pairing at height two", "boq-kn-pairing"],
  ["boq-kn-homology", "Example. The universal real $2$-plane at height one", "Example. Rank two at height one and $p=2$"],
  ["bsp-general-cohomology", "Pullback along Whitney sum $\\oplus\\colon BSp(m)\\times BSp(n)\\to BSp(m+n)$", "Whitney sum"],
  ["bsp-general-cohomology", "Comparison with even Chern classes", "Ordinary cohomology"],
  ["bsp-general-cohomology", "Generator conventions and restriction to finite rank", "Example. Completion in $\\mathrm{KU}$-cohomology"],
  ["bsp-general-cohomology", "Exterior powers on the symplectic torus", "Restriction to lines and a maximal torus"],
  ["bsp-general-cohomology", "Verification from Chern classes", "Example. Completion in $\\mathrm{KU}$-cohomology"],
  ["bsp-bu-cohomology", "Pullback $(\\iota h)^*\\colon E^*(BU(2n))\\to E^*(BSp(n))$", null],
  ["bsp-bu-cohomology", "Pullback $(\\iota h)^*\\colon H^*(BU;\\mathbb Z)\\to H^*(BSp;\\mathbb Z)$", null, "bsp-ordinary-characteristic-classes"],
  ["bsp-bu-cohomology", "Pullback $(\\iota h)^*\\colon\\mathrm{KU}^*(BU)\\to\\mathrm{KU}^*(BSp)$", "Example. $\\mathrm{KU}$-cohomology"],
  ["bsp-general-homology", "The image of $E_*(BSp(n))\\to E_*(BSp)$", null],
  ["bsp-general-homology", "Pairing with symmetric functions", null, "bsp-characteristic-pairing"],
  ["bsp-bu-homology", "Virtual bundle convention", null],
  ["bsp-bu-homology", "Examples. Low degrees and rank two", null],
  ["bsp-bu-homology", "Pullback $s^*\\colon E^*(BSp)\\to E^*(BU(n))$", null, "bsp-bu-cohomology"],
  ["bsp-bu-homology", "Pushforward $s_*\\colon E_*(BU)\\to E_*(BSp)$", null],
  ["bsp-bu-homology", "Example. The maximal torus $BT^n\\to BSp(n)$", null, "bsp-characteristic-pairing"],
  ["hp-general-cohomology", "Proof via the complex projective bundle theorem", null],
  ["hp-general-homology", "The diagonal $\\mathbb{HP}^\\infty\\to\\mathbb{HP}^\\infty\\times\\mathbb{HP}^\\infty$ in homology", "Diagonal and cap product"],
  ["cp-hp-quaternionification", "Pullback $\\rho^*\\colon E^*(\\mathbb{HP}^\\infty)\\to E^*(\\mathbb{CP}^\\infty)$", null, "cp-hp-span-cohomology"],
  ["cp-hp-quaternionification", "Pushforward $\\rho_*\\colon E_*(\\mathbb{CP}^\\infty)\\to E_*(\\mathbb{HP}^\\infty)$", null],
  ["cp-hp-quaternionification", "Finite stages and integral check", null],
  ["bo-mod-two-cohomology", "Splitting principle", "Splitting into lines"],
  ["bo-mod-two-cohomology", "Wu formula", null, "bo-wu-formula"],
  ["bo-mod-two-cohomology", "$BO(m)\\times BO(n)\\to BO(m+n)$ and $BO(n-1)\\to BO(n)$ on cohomology", "Whitney sum"],
  ["bo-mod-two-cohomology", "Integral cohomology", null, "bo-bso-integral-cohomology"],
  ["bo-mod-two-cohomology", "Steenrod squares and Whitney sum", null, "bo-wu-formula"],
  ["bo-mod-two-cohomology", "Examples. $BSO(2)$ and $BSO(3)$", null],
  ["bo-mod-two-cohomology", "$BSO(n)\\to BO(n)$ on cohomology", null],
  ["bo-away-two-cohomology", "Normalization", "Splitting into oriented planes"],
  ["bo-away-two-cohomology", "$BO(a)\\times BO(b)\\to BO(a+b)$ on cohomology", "Orientation, stabilization, and Whitney sum"],
  ["bo-away-two-cohomology", "Proof sketch", null],
  ["bo-away-two-cohomology", "Odd and even rank", null],
  ["bo-away-two-cohomology", "Examples. $BSO(2)$, $BSO(3)$ and $BSO(4)$", null],
  ["bo-away-two-cohomology", "Stabilization", "Orientation, stabilization, and Whitney sum"],
  ["bo-away-two-cohomology", "$BSO(2a)\\times BSO(2b)\\to BSO(2a+2b)$ on cohomology", "Orientation, stabilization, and Whitney sum"],
  ["bo-bso-integral-cohomology", "Torsion-free quotient", null],
  ["bo-bso-integral-cohomology", "Torsion", null],
  ["bo-bso-integral-cohomology", "Ranks in each degree", null],
  ["bo-bso-integral-cohomology", "Examples. $BO(1)$, $BSO(2)$ and $BSO(3)$", "Example. $BSO(4)$"],
  ["bo-bso-integral-cohomology", "Proof of the fibre product", null],
  ["bo-mod-two-homology", "Sum of lines and Whitney sum", null],
  ["bso-mod-two-homology", "Forgetting the orientation and stabilizing", "Polynomial generators inside $H_*(BO)$"],
  ["bo-away-two-homology", "Maximal torus, stabilization and Whitney sum", "Finite ranks"],
  ["bo-away-two-homology", "The maximal torus $(BS^1)^r\\to BSO(2r)$", "Finite ranks"],
  ["bo-away-two-homology", "Forgetting the orientation, stabilization and Whitney sum", "Finite ranks"],
  ["bp-hopf-algebroid", "Explanation", "Explanation", "bp-coproduct"],
  ["weierstrass-three-local-reduction", "Equivalence with the reduced Hopf algebroid", "Explanation"],
  ["bp-hopf-algebroid", "Units and coproduct in every degree", "Composition in all degrees", "bp-coproduct"],
  ["bp-hopf-algebroid", "Counit and conjugation", "Inversion", "bp-coproduct"],
  ["johnson-wilson-cooperations", "Hopf algebroid structure maps", "Hopf algebroid maps"],
  ["johnson-wilson-cooperations", "Example. The first height-one relation", "Example. Height one"],
  ["johnson-wilson-cooperations", "The coproduct on the generators $t_m$", "Hopf algebroid maps"],
  ["ku-integral-cooperations", "Isomorphisms of the multiplicative formal group law", "Automorphisms of the multiplicative formal group"],
  ["ku-integral-cooperations", "Reduction modulo a prime", null, "ku-completed-cooperations"],
  ["en-completed-hopf-algebroid", "Units, coproduct, counit, and conjugation", null],
  ["en-completed-hopf-algebroid", "Example. The coproduct on a Witt coefficient", "Example. The Galois action"],
  ["en-stable-operations", "Example. Height one: Bott multiplication and Adams operations", "Example. Height one"],
  ["kn-kn-odd", "Example. Height one", null],
  ["kn-kn-odd", "Opposite multiplication", "Opposite multiplication at $p=2$"],
  ["weierstrass-hopf-algebroid", "Inverse and composition of non-strict changes", "Composition"],
  ["weierstrass-hopf-algebroid", "Correction of a misprint", "Units"],
  ["bo-quadratic-hopf-algebroid", "The coproduct and two consequences", null],
  ["bo-quadratic-hopf-algebroid", "Correction of a misprint", "The $\\mathrm{ku}$ cover"],
  ["hkr-finite-abelian", "Example. $A=C_{p^2}\\times C_p$", "Example. $A=C_{p^2}\\times C_p$", "hkr-induction"],
  ["goodwillie-sphere-odd-layers", "Truncation in periodic homotopy", null, "goodwillie-odd-periodic"],
  ["goodwillie-sphere-odd-layers", "Completed $E_h$-homology of each layer", "Completed $E_h$-homology of each layer", "goodwillie-odd-periodic"],
  ["units-homotopy", "Strict units", null, "strict-units-comparison"],
  ["units-homotopy", "Example. The integers", "Example. The integers", "strict-units-comparison"],
  ["units-homotopy", "Example. The sphere", "Example. The sphere", "strict-units-comparison"],
  ["units-homotopy", "Example. Algebraic $K$-theory of $\\mathbb F_\\ell$", "Example. Algebraic $K$-theory of $\\mathbb F_\\ell$", "strict-units-comparison"],
  ["units-homotopy", "The underlying unit", "The underlying unit", "strict-units-comparison"],
  ["lubin-tate-strict-units", "Example. $E_n[B^j C_{p^r}]\\to E_n$", "Example. $E_n[B^j C_{p^r}]\\to E_n$", "e-x-em-sources"],
  ["finite-groups-mapping-spaces", "Homomorphisms and conjugation", null],
  ["finite-groups-mapping-spaces", "Example. Nontrivial conjugation", "Example. $BC_2\\to B\\Sigma_3$"],
  ["finite-groups-mapping-cp", "Higher homotopy and the unbased splitting", "Explanation"],
  ["bsu-bu-mapping-homotopy-type", "Passing to mapping spaces", "Explanation"],
  ["e-x-algebra-mapping", "When the target can be restricted to units", "Grouplike spaces"],
  ["e-x-algebra-mapping", "Sources with explicit associated connective spectra", "Example. $BSU$"],
  ["ku-units-cp-bcp-mapping", "Computing the two mapping spaces", "Integral, $p$-local, and $p$-complete targets"],
  ["spectrum-completion", "Example. Periodic complex $K$-theory", "Example. $\\mathrm{KU}$"],
  ["monochromatic-fiber", "Example. Periodic complex $K$-theory", "Example. $M_1\\mathrm{KU}$"],
  ["units-homotopy", "Example. Algebraic $K$-theory of a prime field", "Example. Algebraic $K$-theory of $\\mathbb F_\\ell$", "strict-units-comparison"],
  ["units-hopf-action", "Example. The spherical group ring of the circle", "Example. The spherical group ring $\\mathbb S[S^1]$"],
  ["units-localization", "Example. $p$-complete complex $K$-theory", "Example. Rezk’s logarithm for $\\mathrm{KU}_p^\\wedge$"],
  ["units-localization", "Example. Completing the spectrum of units of $\\mathrm{KU}$", "Example. $p$-completion of $\\mathrm{gl}_1\\mathrm{KU}$"],
  ["extended-power-spheres", "Example. The cohomology of $QS^2$ in Morava $E$-theory", "Example. The $E_n$-cohomology of $QS^2$"],
  ["extended-power-spheres", "Example. The square of $2$ in complex $K$-theory", "Example. $P_2(2)$ in $\\mathrm{KU}^0(B\\Sigma_2)$"],
  ["extended-power-wreath", "Example. The extended square of $BC_2$", "Example. The extended square of $\\Sigma^\\infty BC_2$"],
  ["brown-comenetz-characters", "Example. The Moore spectrum", "Example. The Moore spectrum $\\mathbb S/p$"],
  ["brown-comenetz-mod-p", "Example. Periodic and connective $K$-theory", "Example. $\\mathrm{KU}/p$, $\\mathrm{KO}/p$, and $\\mathrm{ku}/p$"],
  ["brown-comenetz-mod-p", "Example. Compactified topological modular forms", "Example. $\\mathrm{Tmf}/p$"],
  ["anderson-modular-forms", "Example. The first two groups below degree $-21$", "Example. $\\pi_{-22}\\mathrm{Tmf}$ and $\\pi_{-23}\\mathrm{Tmf}$"],
  ["gross-hopkins-dual", "The dualizing spectrum", "The dualizing spectrum $I_n$"],
  ["gross-hopkins-dualizing-sphere", "Example. Real $K$-theory at $p=2$", "Example. $\\mathrm{KO}_2^\\wedge$"],
  ["telescope-covers", "Example. The Bott class", "Example. The Bott class in $\\mathrm{ku}$ and $\\mathrm{KU}$"],
  ["telescope-covers", "Example. Topological modular forms", "Example. $\\mathrm{tmf}$ and $\\mathrm{TMF}$"],
  ["telescope-vanishing", "Example. Morava $K$- and $E$-theories", "Example. $K(n)$ and $E_n$"],
  ["k1-picard-two", "Example. The exotic class on real $K$-theory", "Example. The exotic twist of $\\mathrm{KO}_2^\\wedge$"],
  ["k1-picard-odd", "$\\operatorname{Pic}_1$ as invertible graded Morava modules $(m,\\chi)$", "The character of a generator"],
  ["k1-picard-odd", "$\\operatorname{Pic}_1\\cong\\mathbb Z_p\\times\\mathbb Z/(2(p-1))$ in coordinates", "Character coordinates"],
  ["k2-picard-full-three", "$\\operatorname{Pic}_2\\twoheadrightarrow\\operatorname{Pic}_2^{\\mathrm{alg}}$", "The comparison at $p=3$"],
  ["k2-picard-full-three", "The even algebraic subgroup $H_c^1(\\mathbb G_2;(\\pi_0E_2)^\\times)$ and parity", "Parity"],
  ["gross-hopkins-dualizing-sphere", "$\\pi_*L_{K(n)}(E_n\\otimes I_n)$", null],
  ["gross-hopkins-dualizing-sphere", "$I_n\\simeq\\Sigma^{n^2-n}\\mathbb{S}\\langle\\det\\rangle$ for $2p-2>\\max\\{n^2-1,2n\\}$", "At large primes"],
  ["spectrum-completion", "Example. Complex $K$-theory and Brown–Peterson theory", "Example. $\\mathrm{KU}$"],
  ["spectrum-completion", "Example. $p$-completion of $\\mathbb Z[t]$", null],
  ["brown-comenetz-characters", "Finite spectra", "Tensoring with a finite spectrum"],
  ["telescopic-localization", "Example. Inverting the Bott class", "Example. The Bott class in $\\mathrm{ku}$ and $\\mathrm{KU}$", "telescope-covers"],
  ["ku-localizations","Example. The inverse Bott class",null],
  ["ln-height-one","Which localizations contribute?",null],
  ["ln-torsion","Examples. Quotients of $\\mathrm{BP}$","Example. $\\mathrm{BP}/I_n$"],
  ["flat-en-localization", "The derived completion tower", null],
  ["bp-truncation", "Regularity after inverting $v_n$", null],
  ["bp-truncation","Coefficients in low heights",null],
  ["en-change-height","Flat $E_n$-modules",null],
  ["en-change-height","Example. $K(1)$-localization at height two",null],
  ["bp-module-localization", "The derived completion tower", null, "flat-en-localization"],
  ["bp-module-localization","Example. Truncation",null,"bp-truncation"],
  ["finite-type-localization", "Example. The Moore spectrum", "Example. The Moore spectrum $\\mathbb S/p$", "telescope-survival"],
  ["bp-module-localization", "Example. Brown–Peterson and Johnson–Wilson theories", null, "bp-truncation"],
  ["bp-module-localization", "Regularity after inverting $v_n$", null, "bp-truncation"],
  ["bp-module-localization", "Coefficients in low heights", null, "bp-truncation"],
  ["ln-localization", "The Čech complex for $\\mathrm{BP}$- and $\\mathrm{MU}$-modules", null, "ln-cech"],
  ["finite-localization", "Finite spectra of type $n$", null, "finite-type-localization"],
  ["finite-localization", "Example. The Moore spectrum $\\mathbb S/p$", "Example. The Moore spectrum $\\mathbb S/p$", "telescope-survival"],
  ["telescopic-localization", "Connective covers and completion", null, "telescope-covers"],
  ["telescopic-localization", "Vanishing", null, "telescope-vanishing"],
  ["telescopic-localization", "Example. The Bott class", "Example. The Bott class in $\\mathrm{ku}$ and $\\mathrm{KU}$", "telescope-covers"],
  ["telescopic-localization", "Example. Topological modular forms", "Example. $\\mathrm{tmf}$ and $\\mathrm{TMF}$", "telescope-covers"],
  ["bp-module-localization", "Explanation", null, "bp-truncation"],
  ["bp-module-localization", "Flat $E_n$-modules", null, "en-change-height"],
  ["flat-en-localization", "Flat $E_n$-modules", null, "en-change-height"],
  ["ln-height-one", "Explanation", "Computing $\\pi_*L_1M$ from the pullback", "ln-cech"],
  ["ln-height-one", "The exact sequence for arbitrary modules", "Computing $\\pi_*L_1M$ from the pullback", "ln-cech"],
  ["ln-height-one", "Computing homotopy groups from the pullback", "Computing $\\pi_*L_1M$ from the pullback", "ln-cech"],
  ["monochromatic-mu", "Fractions", "Elements and grading in the quotient"],
  ["spectrum-completion", "Explanation", "The exact sequence for arbitrary spectra"],
  ["telescopic-localization", "Finite spectra of type $n$", null, "telescope-survival"],
  ["telescopic-localization", "$T(n)$-localization", null],
  ["bp-truncated-cohomology-module", "Examples. Heights zero, one and two", "Examples. Heights zero, one, and two"],
  ["bp-truncated-cohomology-module", "Products of operations and the one-sided ideal", "Example. Why the annihilator of $u$ is only a left ideal"],
  ["bp-truncated-homology-ring", "Examples. Heights zero, one and two", "Examples. Heights zero, one, and two"],
  ["elementary-abelian-gl-action", "Coordinates", "The action of $\\mathrm{GL}(V)$"],
  ["finite-abelian-mod-p-cohomology", "Example. Homology of a finite abelian group", null, "finite-abelian-mod-p-homology"],
  ["generalized-quaternion-integral-cohomology", "Consistency with the mod-$2$ ring", "Reduction modulo $2$"],
  ["en-sym-prime-full-ring", "Height-two polynomials and a computer check", "Example. Small primes"],
  ["en-sym-prime-full-ring", "Restriction to $C_p$ and the averaged coordinate", "Restriction to $C_p$"],
  ["en-sym-prime-full-ring", "Restriction-to-the-identity factor versus the transfer quotient", "Restriction to the trivial subgroup and the transfer quotient"],
  ["e2-total-power", "Recovering a full power from its two restrictions", "Explanation"],
  ["e2-total-power", "The total $\\Sigma_3$ power at 3", "Example. The total $\\Sigma_3$ power at $p=3$"],
  ["bsigma-mod2-dyer-lashof", "Alternate presentations", "Upper and lower Dyer–Lashof indices"],
  ["bsigma-mod2-dyer-lashof", "Examples. Bases in weights $2$, $3$, $4$ and $8$", "Examples. Weights $2$, $3$, $4$, and $8$"],
  ["ku-b-finite-abelian", "Not a tensor product", "Products of groups"],
  ["ku-bg-finite-completion", "Completion is not tensoring with $\\mathbb Z_p$", "Additive groups and products"],
  ["moore-bp-homology", "$\\mathbb{S}/p^s\\to \\mathbb{S}/p^r$ and $\\mathbb{S}/p^r\\to \\mathbb{S}/p^s$ on $\\mathrm{BP}_*$", "Reduction and inclusion on $\\mathrm{BP}$-homology"],
  ["moore-morava-k-homology", "$\\mathbb{S}/p^s\\to \\mathbb{S}/p^r$ and $\\mathbb{S}/p^r\\to \\mathbb{S}/p^s$ on $K(n)_*$", "Reduction and inclusion on $K(n)$-homology"],
  ["moore-ordinary-homology", "Cohomology and the dual Moore spectrum", "Cohomology and the dual Moore spectrum", "moore-general-homology"],
  ["moore-topological-k-homology", "$\\mathrm{KO}_*(\\mathbb{S}/2)$ and $ko_*(\\mathbb{S}/2)$", "A generator of $\\mathrm{KO}_2(\\mathbb S/2)$"],
  ["hkr-finite-abelian", "Character isomorphism and rank", "Characters after inverting $p$", "hkr-general"],
  ["en-eilenberg-maclane-cohomology", "Example. A multiplicative coordinate at the top", "Example. A multiplicative coordinate for $q=n$", "en-em-bockstein"],
  ["en-eilenberg-maclane-cohomology", "Example. The first and last nontrivial spaces", "Examples. $q=1$ and $q=n$"],
  ["en-em-coefficient-homology", "Example. A free summand in $A=\\mathbb Z^d\\oplus P$", "The torus factor of $B(\\mathbb Z^d\\oplus P)$"],
  ["en-wreath-young", "The map giving the height-one answer", "Pullback along $N_A$ at height one"],
  ["en-free-loop-transfer", "The total rank after removing torsion", "Drinfeld level structures and the rank modulo torsion"],
  ["steenrod-algebra-milnor", "Examples. Odd primes", "Example. Milnor primitives on $B(C_p\\times C_p)$"],
  ["steenrod-reduced-powers-adem", "Example. Dimensions of $\\mathcal A_3$ through degree $14$", "Graded dimensions", "steenrod-algebra-milnor"],
  ["steenrod-reduced-powers-adem", "Examples. Low-degree Adem relations", "Examples. Low-degree Adem relations", "steenrod-algebra-odd"],
  ["steenrod-squares-adem", "Admissible monomials and dimensions", "Graded dimensions", "steenrod-algebra-milnor"],
  ["steenrod-squares-adem", "Examples. Low-degree Adem relations", "Examples. Low-degree Adem relations", "steenrod-algebra-two"],
  ["bp-truncated-mod-p", "The untruncated spectrum", "The coaction on $\\mathrm{BP}$"],
];

function followSubsection(params) {
  const id = params.get('at'), heading = params.get('heading');
  if (!heading) return false;
  const match = movedSubsections.find(([record, title]) => record === id && title === heading);
  if (!match) return false;
  const [, , title, target = id] = match;
  params.set('at', target);
  if (title === null) params.delete('heading');
  else params.set('heading', title);
  history.replaceState(history.state, '', subjectURL(subjectByRecord.get(target)) + '?' + params);
  return true;
}

function recordURL(record) { return subjectURL(subjectByRecord.get(record.id), record.id); }
function recordLabel(record) { return (compactIds.has(record.id) && record.display) || record.sectionTitle || record.display || record.title; }
function referenceLinks(parent, label, records) {
  if (!records.length) return;
  const section=tag('section','crosslinks');
  section.append(tag('h2','',label));
  for (const record of records) section.append(typeset(link(recordURL(record)),recordLabel(record)));
  parent.append(section);
  return section;
}
function bucketRecords(records) {
  const buckets=new Map();
  for(const record of records){
    const page=subjectByRecord.get(record.id);
    if(!buckets.has(page.id)) buckets.set(page.id,{page,records:[]});
    buckets.get(page.id).records.push(record);
  }
  return buckets;
}
function renderHits(parent, buckets, notes) {
  for (const {page,records,broad} of buckets.values()) {
    const group=tag('div','result-group');
    const first=records[0];
    const a=link(broad||!first ? overviewURL(page) : recordURL(first),'row');
    a.append(rich('strong','',page.title));
    const heading=first && recordLabel(first);
    if(heading && !broad && heading!==page.title) a.append(rich('div','within',heading));
    let preview=first && (notes?.get(first.id)||first.answer||first.summary);
    if(preview && !broad) a.append(rich('div','answer',preview));
    if((broad || !first) && page.description) a.append(rich('div','answer',page.description));
    group.append(a);
    const more=broad?records:records.slice(1);
    if (more.length) {
      const list=tag('div','more-matches');
      for(const record of more){
        const match=typeset(link(recordURL(record),'match'),recordLabel(record));
        const note=notes?.get(record.id);
        if(note) match.append(rich('span','match-scope',note));
        list.append(match);
      }
      group.append(list);
    }
    parent.append(group);
  }
}
function objectPage(o,params) {
  main.append(typeset(link(browseURL('',o.id),'crumb'),'← Reference pages involving '+objectName(o)),heading(objectName(o)),tag('p','scope',o.name));
  const records=forObject(o).filter(e=>e.id!=='sphere-third-stem');
  if(o.id==='sphere'){
    const a=link(subjectURL(sphereSubject),'row');a.append(rich('strong','',sphereSubject.title),tag('div','answer','Stable stems, and unstable groups by degree and sphere dimension.'));main.append(a);
  }
  if(!records.length && o.id!=='sphere')main.append(tag('p','empty','No calculations indexed yet.'));
  const mapLinks=new Set(), lists=[];
  for(const [label,role,side,key] of [['Maps into this object','named','to','incoming'],['Maps out of this object','named','from','outgoing'],['Mapping spaces','space',null,'spaces']]){
    const found=allResults.filter(e=>e.arrows?.some(a=>a.role===role && (side?a[side]===o.id:a.from===o.id||a.to===o.id)));
    if(found.length)lists.push({label,found,key});for(const record of found)mapLinks.add(record.id);
  }
  // Keep a coefficient table on its object page even if it also calculates a map.
  // Ordinary induced maps, on the other hand, already have a directional link below.
  const intrinsic=records.filter(e=>!mapLinks.has(e.id)||!['Maps','Homology','Cohomology','Mapping spaces'].includes(e.kind));
  intrinsic.sort((a,b)=>Number(b.family?.space===o.id)-Number(a.family?.space===o.id));
  if(intrinsic.length && lists.length){
    const nav=tag('nav','browse-map-links');nav.setAttribute('aria-label','Maps');
    for(const {label,key} of lists)nav.append(link(uri('object',o.id)+'?section='+key,'',label));main.append(nav);
  }
  renderHits(main,bucketRecords(intrinsic));
  for(const {label,found,key} of lists){
    const section=referenceLinks(main,label,found);
    if(params.get('section')===key)requestAnimationFrame(()=>{if(section.isConnected){section.tabIndex=-1;section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}});
  }
}
function recordsIn(page){return page.sections.flatMap(s=>s.members.map(id=>recordById.get(id)));}
function sectionTitle(section){return section.title || recordLabel(recordById.get(section.members[0]));}
// Like an unnumbered amsthm example: bold label, optional upright title,
// then the first sentence on the same line (or a display on the next line).
function theoremLabel(match){
  const label=tag('span','theorem-head');
  label.append(tag('strong','example-label',match[1]+(match[2]?'':'.')));
  if(match[2])label.append(' ',rich('span','example-name','('+match[2].replace(/\.$/,'')+')'),'.');
  return label;
}
function runIn(container,label){
  const first=container.firstElementChild;
  if(first?.tagName==='P')first.prepend(label,' ');
  else {const p=tag('p','run-in');p.append(label);container.prepend(p);}
}
function headingLink(href,text,target){
  const a=typeset(link(href,'heading-link'),text);
  a.addEventListener('click',()=>{
    if(!onPhone() && location.hash===href)target.scrollIntoView({block:'start'});
  });
  return a;
}
function recordContent(record, showTitle, selected, params, lead=false, blockLevel=3) {
  const area=tag('section','record');area.dataset.record=record.id;
  if(selected) area.classList.add('selected-record');
  if(showTitle && !lead)area.append(rich('h3','record-name',recordLabel(record)));
  if(record.scope)area.append(markdown(tag('div','scope'),record.scope));
  const degree=params.get('degree');
  if(selected && degree!==null && (record.id==='mu-coefficients'||record.id.endsWith('-connective-coefficients')) && /^-?\d+$/.test(degree) && Number.isSafeInteger(Number(degree))){
    // Preserve the old degree widgets on bookmarked *article* URLs. They are not part of search.
    const d = Number(degree), symbol = record.id==='ko-connective-coefficients' && params.get('theory')==='ku' ? 'ku' : objects.get(record.objects[0]).symbol;
    let answer;
    if (record.id === 'mu-coefficients') {
      const n = d/2, rank = catalog.muRanks[n];
      const group = d < 0 || !Number.isInteger(n) ? 'zero' : rank !== undefined ? 'free abelian of rank '+rank.toLocaleString('en')
        : 'free abelian on the partitions of '+n;
      answer = 'Integral complex bordism in degree '+d+' is '+group+'.';
    } else {
      const table = recordById.get('ku-ko-coefficients').table;
      const group = d < 0 ? '$0$' : table.rows[d%8][symbol === 'ku' ? 1 : 2];
      answer = symbol+' in degree '+d+': '+group+'. The connective cover agrees with the periodic spectrum only in nonnegative degrees.';
    }
    area.append(rich('p','degree-answer',answer));
  }
  if(record.result){const statement=tag('div','result-statement');paragraphs(statement,record.result);area.append(statement);}
  if(record.table){
    const wrap=tag('div','table-scroll');
    const table=tag('table','group-table');table.append(markdown(tag('caption'),record.table.caption || ''));
    const head=table.createTHead().insertRow();for(const col of record.table.columns){const cell=rich('th','',col);cell.scope='col';head.append(cell);}
    const body=table.createTBody();
    for(const [index,cells] of record.table.rows.entries()){
      const match=record.degreeTable?String(index+record.degreeTable.first)===degree : record.id==='ku-ko-coefficients'&&String(index)===params.get('residue');
      const picked = selected && String(index) === params.get('row');
      const row=body.insertRow();if(selected && (match || picked)){row.className='current-degree';row.setAttribute('aria-current','true');}
      for (const [i,value] of cells.entries()) {
        const cell=rich(i?'td':'th','',value); if(!i) cell.scope='row';
        if (picked && String(i) === params.get('column')) cell.dataset.searchAnchor = '';
        row.append(cell);
      }
    }
    wrap.append(table);area.append(wrap);
  }
  let hasStatement=!!(record.result||record.table);
  // Preserve bookmarks to renamed subsections.
  let heading=params.get('heading');
  // Older links omitted the prime variable in headings such as “The coaction at $2$”.
  if(heading && !record.blocks?.some(b=>b.heading===heading)){
    const explicitPrime=heading.replace(/\b([Aa]t|and) (?:\$(2|3|5)\$|([23])\b)/g,
      (_,word,tex,plain)=>word+' $'+(record.id==='finite-gl-diagonal-restriction'?'\\ell':'p')+'='+(tex||plain)+'$');
    if(record.blocks?.some(b=>b.heading===explicitPrime))heading=explicitPrime;
  }
  if(record.id==='bcp-line-map') heading=heading?.replace('BC_p','BC_{p^r}');
  if(record.id==='mu-cpn-generators' && heading==='Projective spaces as rational generators')
    heading='The classes $[\\mathbb{CP}^n]$ as rational generators';
  for(const block of record.blocks||[]){
    // Older bookmarks use S^0 for the spectrum and S/p for Moore spectra.
    const picked = selected && (heading === block.heading ||
      (heading && block.heading === heading.replace(/S\^0|S(?=\/[p2])/g, '\\mathbb{S}')));
    if(block.explanation){
      const details=tag('details','explanation');
      const topic=block.heading.replace(/^Explanation \((.+)\)$/, '$1');
      const summary=/^(?:explanation|proof|verification)\.?$/i.test(topic)?'Explanation':`Explanation (${topic})`;
      details.append(rich('summary','',summary));
      paragraphs(details,block.text);
      if (picked) { details.open = true; details.dataset.searchAnchor = ''; }
      area.append(details);
      continue;
    }
    // A legacy record can put its principal formula in Details instead of
    // Result. On the lead record this block belongs to the untitled introduction.
    const alternate=block.heading==='Alternate presentations';
    const intro=lead && !hasStatement && !block.aside;
    const example=exampleTitle(block.heading);
    const sec=tag('div',intro?'result-statement':block.aside&&!alternate?'aside':'section');
    paragraphs(sec,block.text);
    if(example){sec.classList.add('example-block');runIn(sec,theoremLabel(example));}
    else if(block.continuation)sec.classList.add('continuation');
    else if(block.aside&&!alternate)runIn(sec,rich('em','note-label',block.heading.replace(/\.$/,'')+'.'));
    else if(!intro){
      const href=recordURL(record)+'&'+(alternate?'part=presentations':new URLSearchParams({heading:block.heading}));
      const anchor=headingLink(href,block.heading,sec);
      if(block.paragraph){
        const label=tag('strong','paragraph-label');
        label.setAttribute('role','heading');
        label.setAttribute('aria-level',blockLevel);
        label.append(anchor);
        if(!/[.?!]$/.test(block.heading))label.append('.');
        runIn(sec,label);
      }else{
        const title=tag('h'+blockLevel,'block-title');
        title.append(anchor);
        sec.prepend(title);
      }
    }
    if(alternate)sec.classList.add('alternate-presentations');
    if (picked) sec.dataset.searchAnchor = '';
    area.append(sec);
    if(!block.aside)hasStatement=true;
  }
  if(area.querySelector('.formula.computation'))area.classList.add('authored-displays');
  area.append(sourceList(record.sources));
  if(selected){
    const arrows=record.arrows?.filter(a=>a.role==='named' && a.from!=='*' && a.to!=='*')||[];
    const peers=arrows.length?allResults.filter(e=>subjectByRecord.get(e.id)!==subjectByRecord.get(record.id) && e.arrows?.some(a=>a.role==='named'&&arrows.some(b=>a.from===b.from&&a.to===b.to))):[];
    if(peers.length)referenceLinks(area,'The same map on other pages',peers);
  }
  area.append(recordFooter(record,selected,params));
  return area;
}
function recordFooter(record,selected,params){
  const meta=tag('div','record-meta');meta.append(link(recordURL(record),'permalink','Permalink'));
  const pageId=subjectByRecord.get(record.id).id;
  const report={kind:'correction',page:pageId,record:record.id};
  if(selected)for(const key of ['degree','residue'])if(/^-?\d{1,15}$/.test(params.get(key)||''))report[key]=params.get(key);
  meta.append(link(contributeURL(report),'contribute-correction','Suggest a correction or edit'));
  const base='content/'+pageId+'/'+record.id;
  const edit=editSource(base+'.md','Edit this section');if(edit)meta.append(edit);
  if(record.table){const csv=editSource(base+'.csv','Edit table rows');if(csv)meta.append(csv);}
  objectLinks(meta,record.objects);return meta;
}
function compactExample(record,selected){
  const area=tag('section','record');area.dataset.record=record.id;
  if(selected)area.classList.add('selected-record');
  const result=tag('div','result-statement');paragraphs(result,record.result);
  runIn(result,theoremLabel([null,'Example',record.sectionTitle]));area.append(result);return area;
}
function exampleSources(records,at,params){
  const refs=[], byKey=new Map(), indices=new Map();
  for(const r of records){indices.set(r.id,r.sources.map(s=>{
    const key=JSON.stringify([s.url,s.label,s.detail]);
    if(!byKey.has(key)){refs.push(s);byKey.set(key,refs.length);}return byKey.get(key);
  }));}
  const sources=sourceList(refs);
  for(const r of records){const meta=recordFooter(r,r.id===at,params);
    meta.classList.add('compact-meta');meta.dataset.for=r.id;
    meta.prepend(rich('span','',(r.sectionTitle || recordLabel(r))+' · '+indices.get(r.id).join(', ')));
    sources.append(meta);
  }
  return sources;
}
// The same section links serve the sidebar and the compact menu.
const narrowReference=matchMedia('screen and (max-width:1023px)');
function updateContentsBar(){
  const bar=document.querySelector('.contents-bar');
  if(!bar || !narrowReference.matches || onPhone())return;
  const rect=bar.getBoundingClientRect();
  bar.classList.toggle('is-pinned',rect.top<=0);
  if(bar.querySelector('.contents-nav')){
    const space=innerHeight-rect.bottom;
    const above=space<160 && rect.top>space;
    bar.classList.toggle('opens-above',above);
    bar.style.setProperty('--contents-space',Math.floor(above?rect.top:space)+'px');
  }
}
window.addEventListener('scroll',updateContentsBar,{passive:true});
window.addEventListener('resize',updateContentsBar);
function closeContentsOutside(event){
  const button=document.querySelector('.contents-toggle[aria-expanded=true]');
  if(button && !event.target.closest('.contents-toggle,.contents-bar > .contents-nav'))
    button.dispatchEvent(new Event('dismiss'));
}
document.addEventListener('click',closeContentsOutside,true);
document.addEventListener('focusin',closeContentsOutside);
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  const button=document.querySelector('.contents-toggle[aria-expanded=true]');
  if(button){
    button.dispatchEvent(new Event('dismiss'));
    button.focus({preventScroll:true});
  }
});
narrowReference.addEventListener('change',()=>{
  document.querySelector('.contents-toggle[aria-expanded=true]')?.dispatchEvent(new Event('dismiss'));
  requestAnimationFrame(updateContentsBar);
});
function installContents(article){
  const nav=article.querySelector('.contents-nav');
  if(!nav)return;
  const home=nav.parentElement;
  const list=nav.querySelector('.contents-list');
  const title=article.querySelector('h1.heading');
  const bar=tag('div','contents-bar');
  const button=tag('button','contents-toggle');
  button.type='button';
  button.title='Contents';
  button.setAttribute('aria-label','Contents');
  nav.id='article-contents';
  button.setAttribute('aria-controls',nav.id);
  button.setAttribute('aria-expanded','false');
  button.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><circle cx="3.5" cy="5.5" r="1.5"/><circle cx="3.5" cy="12" r="1.5"/><circle cx="3.5" cy="18.5" r="1.5"/><path d="M8 5.5H21M8 12H21M8 18.5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const caption=tag('span','contents-caption');
  caption.setAttribute('aria-hidden','true');
  caption.append(...Array.from(title.childNodes,n=>n.cloneNode(true)));
  bar.append(button,caption);
  title.before(bar);
  const header=tag('div','contents-head');
  const topButton=tag('button','','Top');
  topButton.type='button';
  header.append(tag('strong','','Contents'),topButton);
  nav.prepend(header);

  // Chevrons fold long groups without changing the destination of the title.
  let index=0;
  for(const parent of list.querySelectorAll('.contents-group')){
    if(!parent.nextElementSibling?.matches('.contents-child'))continue;
    const row=tag('div','contents-row');
    const fold=tag('button','contents-fold');
    const children=tag('div','contents-children');
    parent.before(row);
    while(parent.nextElementSibling?.matches('.contents-child'))
      children.append(parent.nextElementSibling);
    parent.id='contents-name-'+index;
    children.id='contents-links-'+index++;
    fold.type='button';
    fold.setAttribute('aria-labelledby',parent.id);
    fold.setAttribute('aria-controls',children.id);
    fold.setAttribute('aria-expanded','true');
    fold.addEventListener('click',()=>fold.setAttribute('aria-expanded',String(fold.getAttribute('aria-expanded')!=='true')));
    row.append(fold,parent,children);
  }
  let expanded;
  function close(){
    if(!bar.contains(nav))return;
    button.setAttribute('aria-expanded','false');
    home.prepend(nav);
    list.open=expanded;
  }
  button.addEventListener('dismiss',close);
  topButton.addEventListener('click',()=>{
    close();
    button.focus({preventScroll:true});
    window.scrollTo(0,0);
  });
  nav.addEventListener('click',event=>{
    if(event.target.closest('a') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)close();
  });
  button.addEventListener('click',()=>{
    if(bar.contains(nav))return close();
    if(!narrowReference.matches)return;
    expanded=list.open;
    list.open=true;
    bar.append(nav);
    button.setAttribute('aria-expanded','true');
    updateContentsBar();
    nav.scrollTop=0;
    const current=list.querySelector('[aria-current]');
    if(current && current.getBoundingClientRect().bottom>nav.getBoundingClientRect().bottom)
      nav.scrollTop=current.getBoundingClientRect().top-nav.getBoundingClientRect().top-nav.clientHeight/3;
  });
  requestAnimationFrame(updateContentsBar);
}

// The preview frame can request the touch layout even on a computer with a mouse.
const previewMode=new URLSearchParams(location.search).get('preview');
const primaryTouch=matchMedia('(hover:none) and (pointer:coarse)');
const phoneState=new WeakMap();
function onPhone(){
  return narrowReference.matches &&
    (previewMode==='phone'||(previewMode!=='desktop' && primaryTouch.matches));
}
function applyPhoneLayout(article,initial=false){
  if(!article || article.classList.contains('phone-layout')===onPhone())return;
  article.querySelector('.contents-toggle[aria-expanded=true]')?.dispatchEvent(new Event('dismiss'));
  const body=article.querySelector('.ref-body');
  if(!body)return;
  article.classList.toggle('phone-layout',onPhone());
  if(!onPhone()){
    article.style.removeProperty('--reading-height');
    for(const pair of article.querySelectorAll('.page-intro > .math-end')){
      const parent=pair.parentElement;
      pair.replaceWith(...pair.childNodes);
      parent.normalize();
    }
    // Put back the original headings, links, and panels, including listeners.
    for(const details of body.querySelectorAll('details.phone-section')){
      const panel=details.children[1];
      phoneState.set(panel,details.open);
      const heading=details.querySelector('summary > h2');
      panel.prepend(heading);
      heading.querySelector('.heading-link')?.removeAttribute('tabindex');
      details.firstElementChild.remove();
      details.replaceWith(...details.childNodes);
    }
    return;
  }
  // KaTeX can end in an inline box, so a browser may otherwise wrap before
  // the next punctuation mark. Keep that mark with its formula.
  for(const math of article.querySelectorAll('.page-intro > .math-inline')){
    const next=math.nextSibling;
    const stop=next?.nodeType===Node.TEXT_NODE && next.data.match(/^[.,:;!?]+/);
    if(!stop)continue;
    const pair=tag('span','math-end');
    math.before(pair);
    pair.append(math,stop[0]);
    next.deleteData(0,stop[0].length);
  }
  // Start a fold at a main heading. Keep an unheaded introduction or lead
  // calculation visible. Subsequent h3 examples belong to their preceding h2.
  const panels=body.querySelectorAll(':scope > .ref-group,:scope > .ref-section:not(.page-lead),:scope > .related-pages,:scope > .page-lead > .record > .section');
  for(const panel of panels){
    const heading=panel.querySelector(':scope > h2');
    if(!heading)continue;
    const details=tag('details','phone-section');
    const summary=tag('summary');
    panel.before(details);
    summary.append(heading);
    details.append(summary,panel);
    if(panel.matches('.ref-section')){
      while(details.nextElementSibling?.matches('.ref-section:not(:has(> h2))'))
        details.append(details.nextElementSibling);
    }
    // In lead results a proof, note, or example is a sibling of its
    // titled block. Keep the whole run together until the next heading.
    if(details.parentElement.matches('.record')){
      while(details.nextElementSibling?.matches('details.explanation,.aside,.section:not(:has(> h2))'))
        details.append(details.nextElementSibling);
    }
    const anchor=heading.querySelector('.heading-link');
    if(anchor){
      // Tap the title to toggle. Long-press still offers the original link.
      anchor.tabIndex=-1;
      summary.addEventListener('click',event=>{
        if(!anchor.contains(event.target)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        event.preventDefault();
        details.open=!details.open;
      });
    }
    const selected=details.querySelector('[data-search-anchor],.selected-record');
    details.open=phoneState.get(panel)??(Boolean(selected)||!initial);
  }
}
function refreshPhoneLayout(){
  applyPhoneLayout(document.querySelector('article.reference'));
  requestAnimationFrame(updateContentsBar);
}
primaryTouch.addEventListener('change',refreshPhoneLayout);
narrowReference.addEventListener('change',refreshPhoneLayout);
function landingTarget(element){
  const fold=element.closest('details.phone-section');
  if(!fold)return element;
  fold.open=true;
  // When the link is to the main section itself, include its heading.
  return element===fold.children[1]?fold:element;
}

// A close near the end of the page must not move the heading under the finger.
// Keep only the document height needed for this scroll position, and release
// it as the reader scrolls back up. No space is reserved on a fresh visit.
function reserveReadingPosition(article,y=scrollY){
  if(y<=0){
    article.style.removeProperty('--reading-height');
    return;
  }
  const top=scrollY+article.getBoundingClientRect().top;
  const bottom=parseFloat(getComputedStyle(article.closest('.wrap')).paddingBottom);
  const height=Math.ceil(y+innerHeight-top-bottom);
  article.style.setProperty('--reading-height',Math.max(0,height)+'px');
}
function reduceReadingSpace(){
  const article=document.querySelector('.phone-layout[style*="--reading-height"]');
  if(article)reserveReadingPosition(article);
}
window.addEventListener('scroll',reduceReadingSpace,{passive:true});
window.addEventListener('resize',reduceReadingSpace);
function setupPhoneFooter(article){
  const footer=article.querySelector(':scope > .query-hint');
  if(!footer)return;
  const top=tag('button','phone-return','Back to top');
  top.type='button';
  top.addEventListener('click',()=>{
    const title=article.querySelector('h1.heading');
    title.tabIndex=-1;
    title.focus({preventScroll:true});
    window.scrollTo(0,0);
  });
  footer.append(top);
  article.addEventListener('click',event=>{
    const summary=event.target.closest('summary');
    if(summary?.parentElement.open && article.classList.contains('phone-layout'))
      reserveReadingPosition(article);
  },true);
}

function referencePage(page, params) {
  if(page.id==='lnf-and-tn-localization' && params.get('part')==='group'){
    const target=page.sections.find(s=>s.id===params.get('at'));
    if(target)params.set('at',page.sections.find(s=>s.group===target.group).id);
  }
  const at=params.get('at') || (Object.hasOwn(catalog.pageDefaults,page.id)?catalog.pageDefaults[page.id]:null);
  const all=recordsIn(page), member=all.find(e=>e.id===at);
  const selectedSection=page.sections.find(s=>s.members.includes(at));
  const article=tag('article','reference');
  browseCrumb(article,page.id);
  article.append(heading(page.title));
  if(page.introduction)article.append(rich('div','page-intro',page.introduction));
  if(page.id==='spheres')article.append(sphereLinks());
  const layout=tag('div','ref-layout'), body=tag('div','ref-body');
  const sizes=new Map();for(const s of page.sections)if(s.group)sizes.set(s.group,(sizes.get(s.group)||0)+1);
  // A one-entry group is a prefix on an h2 in both the article and its contents.
  const hasGroupHeading=section=>sizes.get(section.group)>1;
  const compactExamples=section=>!page.collection && section.group==='Examples';
  const isGrouped=section=>compactExamples(section)||hasGroupHeading(section);
  const multiple=all.length>1;
  function sectionLink(section,part,cls){
    const href=subjectURL(page,section.members[0])+(part?'&part='+part:'');
    const a=link(href,cls);
    // Clicking the current permalink again does not trigger a hashchange.
    a.addEventListener('click',()=>{
      if(!part && !page.collection && section===page.sections[0] && location.hash===href){
        article.scrollIntoView({block:'start'});
      }else if(!a.closest('.phone-section > summary') && location.hash===href)revealSection(body,section.id,part);
    });
    return a;
  }
  if(multiple){
    const nav=tag('nav','contents-nav');nav.setAttribute('aria-label','Contents');
    const list=tag('details','contents-list');list.open=true;
    list.append(tag('summary','','Contents'));
    const target=params.get('part');
    let prevGroup;
    for(const section of page.sections){
      const grouped=isGrouped(section),active=section.members.includes(at);
      if(grouped && section.group!==prevGroup){
        const group=typeset(sectionLink(section,'group','contents-group'),section.group);
        const current=selectedSection?.group===section.group;
        if(current && (compactExamples(section)||target==='group'))group.setAttribute('aria-current','location');
        list.append(group);
      }
      prevGroup=section.group;
      if(compactExamples(section) || section.id==='flat-en-localization')continue;
      const nestedExample=['kn-ku-example','bp-truncation','en-change-height','ku-localizations','ln-height-one'].includes(section.id);
      const leadLink=section===page.sections[0] && !page.collection;
      const a=typeset(sectionLink(section,null,(grouped||section.subsection)?'contents-child':'contents-group'),leadLink?page.title:nestedExample?sectionTitle(section).replace(/^Example\. /,''):sectionTitle(section));
      if(!leadLink && section.group && !grouped)a.prepend(rich('span','section-prefix',section.group+' · '));
      if((active || (at==='flat-en-localization' && section.id==='bp-module-localization')) && !(grouped && target==='group'))a.setAttribute('aria-current','location');
      list.append(a);
      if(recordById.get(section.members[0]).blocks?.some(b=>b.heading==='Alternate presentations')){
        const alt=sectionLink(section,'presentations',grouped?'contents-child contents-grandchild':'contents-child');
        alt.textContent='Alternate presentations';
        if(active && target==='presentations'){a.removeAttribute('aria-current');alt.setAttribute('aria-current','location');}
        list.append(alt);
      }
    }
    nav.append(list);layout.append(nav);
  }
  if(at&&!member)body.append(tag('p','query-notice','This page has no section with that link.'));
  let prevGroup=null, parent=body;
  for(const [index,section] of page.sections.entries()){
    const lead=index===0 && !page.collection;
    const compact=compactExamples(section), grouped=isGrouped(section);
    if(grouped && prevGroup!==section.group){
      parent=tag('section',compact?'ref-group compact-examples':'ref-group');
      const title=tag('h2','group-title');
      title.append(typeset(sectionLink(section,'group','heading-link'),section.group));
      parent.append(title);
      if(section.groupIntro)parent.append(rich('p','group-intro',section.groupIntro));
      body.append(parent);
    }else if(!grouped)parent=body;
    prevGroup=section.group;
    const part=tag('section','ref-section');part.dataset.section=section.id;
    const title=sectionTitle(section);
    if(lead)part.classList.add('page-lead');
    else if(section.id==='flat-en-localization')part.classList.add('coefficient-formula');
    else if(compact)part.classList.add('compact-section');
    else {
      const namedExample=exampleTitle(title);
      const h=tag(grouped||section.subsection?'h3':'h2','section-title');
      const a=sectionLink(section,null,'heading-link');
      if(namedExample){h.classList.add('example-record-title');a.append(theoremLabel(namedExample));}
      else typeset(a,title);
      if(section.group && !grouped)a.prepend(rich('span','section-prefix',section.group+' · '));
      h.append(a);
      part.append(h);
    }
    for(const id of section.members){
      const record=recordById.get(id);
      const panel=compact?compactExample(record,at===id):recordContent(record,section.members.length>1 && recordLabel(record)!==title,at===id,params,lead && id===section.members[0],lead?2:grouped||section.subsection?4:3);
      if(compact || exampleTitle(title) || exampleTitle(recordLabel(record)))panel.classList.add('example-block');
      if(!compact && multiple && at===id && all[0]!==member){const back=typeset(link(overviewURL(page),'mobile-subject'),page.title);panel.prepend(back);}
      part.append(panel);
    }
    if(section.id==='flat-en-localization'){
      // Keep the two formulas adjacent, with their common source after the second.
      const first=parent.querySelector('[data-record="bp-module-localization"]');
      first?.querySelector('details.sources')?.remove();
    }
    parent.append(part);
    if(compact && page.sections[index+1]?.group!=='Examples'){
      parent.append(exampleSources(page.sections.filter(s=>s.group==='Examples').flatMap(s=>s.members.map(id=>recordById.get(id))),at,params));
    }
  }
  // In-page peers appear in the contents and each record is linkable. External
  // references are shown once, after the calculation rather than between cases.
  const related=new Set();
  for(const e of all){
    for(const id of e.related||[])related.add(id);
    if(e.family)for(const other of catalog.entries){if(other.family?.space===e.family.space)related.add(other.id);}
  }
  const other=[...related].filter(id=>subjectByRecord.get(id)!==page).map(id=>recordById.get(id));
  if(other.length){
    const tail=tag('section','crosslinks related-pages');tail.append(tag('h2','','See also'));
    const list=tag('ul','related-links');
    for(const {records} of bucketRecords(other).values())for(const rec of records){
      const item=tag('li');item.append(typeset(link(recordURL(rec)),rec.crossReferenceTitle ?? recordLabel(rec)));list.append(item);
    }
    tail.append(list);body.append(tail);
  }
  layout.append(body);article.append(layout);contributionLinks(article,page);main.append(article);
  installContents(article);
  setupPhoneFooter(article);
  applyPhoneLayout(article,true);
  if(member){
    const section=at==='flat-en-localization' ? page.sections.find(s=>s.id==='bp-module-localization') : selectedSection;
    const alt=params.get('part')==='presentations';
    const anchor = body.querySelector('[data-search-anchor]');
    if (anchor) requestAnimationFrame(() => { if (anchor.isConnected) landingTarget(anchor).scrollIntoView({block:'start'}); });
    else if(page.collection || all[0]!==member || alt)requestAnimationFrame(()=>{if(body.isConnected)revealSection(body,section.id,params.get('part'));});
    else if(matchMedia('(max-width:580px)').matches)requestAnimationFrame(()=>{
      if(!body.isConnected)return;
      const first=body.querySelector('.page-lead .result-statement,.page-lead .group-table');
      if(first && first.getBoundingClientRect().top>innerHeight-64)revealSection(body,section.id);
    });
  }
}
function revealSection(body,id,partName){
  const part=body.querySelector(`[data-section="${CSS.escape(id)}"]`);if(!part)return;
  const block=partName==='group'?part.closest('.ref-group'):
    partName==='presentations' && part.querySelector('.alternate-presentations');
  landingTarget(block||part).scrollIntoView({block:'start'});
}

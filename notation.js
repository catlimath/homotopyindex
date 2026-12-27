// Give TeX, Unicode and keyboard notation the same searchable words, without erasing variance, degrees, primes or case-sensitive spectra.
globalThis.SearchNotation = (() => {
  const commands = {
    rightarrow: '→', longrightarrow: '→', to: '→', leftarrow: '←', longleftarrow: '←', gets: '←',
    mapsto: '↦', longmapsto: '↦', leftrightarrow: '↔', Rightarrow: '⇒', Leftrightarrow: '⇔',
    langle: '<', rangle: '>', ast: '*', star: '*', infty: '∞', prime: '′', ell: 'ℓ',
    times: '×', wedge: '∧', vee: '∨', otimes: '⊗', oplus: '⊕', circ: '∘', cdot: '·', cup: '∪', cap: '∩',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', pm: '±', simeq: '≃', cong: '≅', equiv: '≡',
    ZZ: 'Z', FF: 'F', QQ: 'Q', CC: 'C', RR: 'R', colon: ':', quad: ' ', qquad: ' ',
    left: '', right: '', big: '', bigl: '', bigr: '', Bigl: '', Bigr: '', nolimits: '',
    hat: 'ˆ', widehat: 'ˆ', tilde: '~', widetilde: '~', bar: '‾', overline: '‾'
  };
  const greek = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau upsilon phi chi psi omega'.split(' ');
  const glyphs = [...'αβγδεζηθικλμνξοπρστυφχψω'];
  const greekNames = new Map();
  for (const [i,c] of glyphs.entries()) {
    const lower = greek[i], upper = lower[0].toUpperCase() + lower.slice(1);
    greekNames.set(lower,c); greekNames.set(upper,c.toUpperCase());
  }
  Object.assign(commands,Object.fromEntries(greekNames));
  // Canonical glyphs occupy a different alphabet: pi cannot expand to Picard, psi to psionic, or the prime p to π.
  const greekWords = s => s.replace(/[A-Za-z]+/g, w => greekNames.get(w) ?? w);
  const fonts = /\\(?:mathrm|mathbb|mathbf|mathsf|mathit|mathtt|mathcal|mathfrak|mathscr|operatorname|text(?:rm|up|sf)?)\s*(?:\{([^{}]*)\}|([A-Za-z]))/g;
  const sup = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ]+/gu;
  const sub = /[₀-₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]+/gu;
  const dashes = /[−‐‑‒–—]/gu;
  const numbers = ('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen '
    + 'sixteen seventeen eighteen nineteen twenty').split(' ');
  const caseMatters = /^(ku|ko|tmf)$/i;
  // Bare capital ring symbols retain their mathematical case too: Q is not a variable q.
  const fold = word => caseMatters.test(word) || /^[HQZFRCN]$|^\p{Script=Greek}$/u.test(word) ? word : word.toLowerCase();
  // ¦ is an internal *unspecified* script. A homotopy degree or a symmetric-group order is lower by convention.
  const implicit = /(?<![\p{L}\d_])(BΣ|\p{Script=Greek}|[HEK])\s*([+-]?\d+|[ijkmndqr*])(?![\p{L}\d])/gu;
  const indices = s => s.replace(implicit, (_, op, ix) => op + (op === 'π' || op === 'BΣ' ? '_' : '¦') + ix);
  function surface(raw) {
    // A standalone prime and value is an equality, not two unrelated words in a theorem about (say) a larger prime.
    const value = String(raw).trim().replace(/^p\s+(\d+)$/, 'p=$1');
    let s = value.replace(sup, x => '^{' + x.normalize('NFKC') + '}').replace(sub, x => '_{' + x.normalize('NFKC') + '}');
    // Fold accents on prose, but an overmark on a math atom (e.g. reduced cohomology) is significant.
    s = s.replace(/ℓ/g, '\\ell{}').normalize('NFKD').replace(/[\p{L}\p{M}]+/gu, raw => {
      const base = raw.replace(/\p{M}/gu, '');
      const sign = { '\u0303':'~', '\u0302':'ˆ', '\u0304':'‾', '\u0305':'‾' }[raw.at(-1)];
      return sign && (base.length === 1 || /^[A-Z]+$/.test(base)) ? sign + base : base;
    }).replace(dashes, '-');
    s = s.replace(fonts, (_, braced, bare) => braced ?? bare).replace(/\\[()[\]]|[`$]/g, '');
    s = s.replace(/\\([a-zA-Z]+)\s*/g, (_, name) => Object.hasOwn(commands, name) ? commands[name] : name);
    s = indices(greekWords(s).replace(/\bB\s*(?:Sigma|Σ)/g,'BΣ'))
      .replace(/(Ω(?:_(?:\{[^}]+\}|[+-]?\d+|[a-z*]))?\^)([A-Z][A-Za-z]*)/g,'$1{$2}');
    return s.replace(/ℓ\{\}/g, 'ℓ').replace(/([ˆ~‾])\{(\p{L}+)\}/gu, '$1$2').replace(/\\[,;:! ]/g, ' ')
      .replace(/[⟨〈〈]/g, '<').replace(/[⟩〉〉]/g, '>')
      .replace(/<->|↔/g, ' ↔ ').replace(/\|->|↦/g, ' ↦ ').replace(/-{1,3}>|→|⟶/g, ' to ').replace(/<-|←/g, ' from ')
      .replace(/[∗⋆]/g, '*').replace(/\^\{?′\}?|[’']/g, '′').replace(/⁎/g, '^*')
      .replace(/\b([CRH])\s+P\b/gi, '$1P').replace(/\b([CRH]P)\s*\^?\s*\{?(?:∞|inf(?:inity|ty)?\b)\}?/gi, '$1^∞')
      .replace(/\b(HF|HZ|BC|BQ|BD|Z|F)([0-9]+|[pqr])\b/g, '$1_$2')
      .replace(/\b([a-z])([0-9]+)\b/g, '$1_$2').replace(/\b(tmf)([01])(?=\()/gi, '$1_$2')
      .replace(/\b(BP)(n|\d+)\b/gi, '$1<$2>').replace(/\s*([_^])\s*/g, '$1').replace(/\s+/g, ' ').trim();
  }

  // A separately indexed literal spelling keeps unfinished TeX commands and unfinished words on screen as the reader types them.
  function spelling(raw) {
    return greekWords(String(raw).normalize('NFC')).replace(dashes, '-').replace(/[A-Za-z]+|\p{L}/gu, fold).replace(/\s+/g, ' ').trim();
  }
  function word(raw) {
    const n = numbers.indexOf(raw.toLowerCase());
    return n >= 0 ? String(n) : raw === 'ℓ' ? 'ell' : raw === '∞' ? 'infinity' : fold(raw);
  }
  const applied = /^(?:K|E|V|A|U|SU|O|SO|Sp|Spin|B[\p{L}]+|Gr|Fl|TMF(?:_\d+)?)$/iu;
  const letters = /[a-zA-Z]+|BΣ|\p{L}|∞/uy;
  const integer = /[+-]?\d+/y;
  const operators = new Set([...'→←↔↦⇒⇔+-*×/⊗⊕∧∨∪∩∘≤≥≠±≃≅≡=ˆ~‾<>^_′']);
  function read(re, s, i) { re.lastIndex = i; return re.exec(s)?.[0]; }
  function fragment(s) {
    return s.replace(/\s/g, '').replace(/[A-Za-z]+|\p{L}|∞/gu, w => w === 'K' ? w : word(w));
  }
  function unit(s, i) {
    if ('~ˆ‾'.includes(s[i]) && /\p{L}/u.test(s[i+1] || '')) {
      const atom = unit(s, i+1); return { token: s[i] + atom.token, end: atom.end };
    }
    const start = i, raw = s.startsWith('BΣ', i) ? 'BΣ' : read(letters, s, i);
    let token = raw ? raw === 'BΣ' ? 'bsigma' : word(raw) : read(integer, s, i);
    if (token === undefined) return { token: operators.has(s[i]) ? s[i] : null, end: i + 1 };
    i += raw?.length ?? token.length;
    for (;;) {
      const rest = s.slice(i);
      const group = /^\s*(\([^\s()]+\)|<\s*[\w+-]+\s*>)/u.exec(rest);
      if (raw && group && (group[1][0] === '<' || applied.test(raw))) {
        token = (raw === 'K' && i === start + 1 ? 'K' : token) + fragment(group[1]); i += group[0].length;
      } else if (s[i] === '_' || s[i] === '^' || s[i] === '¦') {
        const script = /^([_^¦])(?:\{([^{}]*)\}|(\([^()\s]+\)|[+-]?\d+|[\p{L}∞*+-]))?/u.exec(rest);
        token += script[1] + fragment(script[2] ?? script[3] ?? ''); i += script[0].length;
      } else if (s[i] === '*' && raw && (/^[A-Z]+$/.test(raw) || caseMatters.test(raw))) { token += '¦*'; i++; }
      else if (s[i] === '′') { token += '′'; i++; }
      else break;
    }
    return { token, end: i };
  }
  // Expand whole words after parsing mathematical atoms, before stemming and variance detection.
  const abbreviations = new Map(Object.entries({
    htpy: 'homotopy', hfp: 'homotopy fixed points', hfps: 'homotopy fixed points',
    hlgy: 'homology', hmlgy: 'homology', homol: 'homology',
    cohlgy: 'cohomology', cohmlgy: 'cohomology', cohom: 'cohomology',
    gp: 'group', grp: 'group', gps: 'groups', grps: 'groups',
    spc: 'space', spcs: 'spaces', pt: 'point', pts: 'points',
    coeff: 'coefficient', coeffs: 'coefficients',
    op: 'operation', ops: 'operations', coop: 'cooperation', coops: 'cooperations',
    geom: 'geometric', cplx: 'complex', rep: 'representation', reps: 'representations',
    thy: 'theory', pwr: 'power', ss: 'spectral sequence', sseq: 'spectral sequence'
  }));
  function tokens(raw) {
    const s = surface(raw), out = [];
    for (let i = 0; i < s.length;) {
      // A hyphen joining prose words (including p-local and mod-2) is a space, not subtraction.
      if (s[i] === '-' && /[\p{L}\d]$/u.test(s.slice(0,i)) && (/^\p{L}{2}/u.test(s.slice(i+1)) || /\p{L}{2}$/u.test(s.slice(0,i)))) {
        i++; continue;
      }
      const { token, end } = unit(s, i);
      const expansion = abbreviations.get(token);
      if (expansion) out.push(...expansion.split(' '));
      else if (token) out.push(token);
      i = end;
    }
    return out;
  }
  const mathematical = t => /[^a-z]/.test(t) || caseMatters.test(t) || t === 'ell' || t === 'infinity';
  // Variance of a (co)homology word or theory applied in a degree. Bare heights such as E_2 and homotopy groups have no such variance.
  function variance(t) {
    if (t === 'homology' || t === 'cohomology') return t;
    const sign = /^(?:[~ˆ‾]?H|e(?:_[a-z\d]+)?|k|K\([^()]+\)|[kK][uUoO])([_^])\*$/.exec(t) || /^[~ˆ‾]?H([_^])[+-]?\d+$/.exec(t);
    return sign ? (sign[1] === '_' ? 'homology' : 'cohomology') : '';
  }
  // Learn script conventions and ordinary inflections from this edition's names/terms, not from article text or an exception list.
  function analyzer(texts) {
    const words = new Set(texts.flatMap(tokens)), positions = new Map(), forms = new Map();
    for (const w of words) {
      const script = /^([\p{L}]+)([_^(])/u.exec(w);
      if (script) {
        const head = script[1] === 'K' ? 'k' : script[1];
        if (!positions.has(head)) positions.set(head,new Set());
        positions.get(head).add(script[2]);
      }
      if (!/^[a-z]{3,}$/.test(w) || mathematical(w)) continue;
      const plural = /[^aeiou]y$/.test(w) ? w.slice(0,-1)+'ies' : /(?:ss|sh|ch|x|z)$/.test(w) ? w+'es' : !w.endsWith('s') && w+'s';
      if (plural && words.has(plural)) forms.set(plural,w);
      // Other regular endings count only if both spellings actually occur. Do not generate a dictionary of hypothetical verbs.
      const stem = w.endsWith('e') ? w.slice(0,-1) : w;
      for (const v of [stem+'ing',w+(w.endsWith('e') ? 'd' : 'ed')]) if (words.has(v)) forms.set(v,w);
    }
    function scripted(t) {
      const m = /^([^¦]+)¦([+-]?\d+|[\p{L}*])(.*)$/u.exec(t);
      if (!m) return [];
      const seen = positions.get(m[1]) || new Set();
      return [...seen].map(sign => sign === '(' ? (m[1] === 'k' ? 'K' : m[1])+'('+m[2]+')'+m[3] : m[1]+sign+m[2]+m[3]);
    }
    function choices(t) {
      const alternatives = scripted(t);
      if (t.endsWith('*') && variance(t)) alternatives.push(variance(t));
      // A general degree-family heading can be a fallback for a numerical query. It is not evidence for a specific numerical value.
      for (const v of [t,...alternatives]) {
        const degree = /^(π|H|Ω)([_^])(?:-?\d+|[ijkmndq])$/.exec(v);
        if (degree) alternatives.push(degree[1]+degree[2]+'*');
      }
      return alternatives;
    }
    function normalized(raw) {
      return tokens(raw).map(t => {
        const scripts = t.includes('¦') ? scripted(t) : [];
        return scripts.length === 1 ? scripts[0] : forms.get(t) ?? t;
      });
    }
    return { tokens:normalized, choices };
  }
  return { tokens, surface, spelling, mathematical, variance, analyzer };
})();

"""Genera 05-apendices.md: tablas escritas a mano + bibliografía de lo citado (uso: python tools/apendices.py tools/bibliografia-dossier.md)."""
import re, glob, sys
BIB = sys.argv[1]
t = ''.join(open(f, encoding='utf8').read() for f in sorted(glob.glob('0[1-4]*.md')))
rows = [l for l in open(BIB, encoding='utf8') if l.startswith('- ')]
used, un = [], []
for l in rows:
    if 'doi.org' not in l: continue
    m = re.match(r'- (.+?)[,(].*?\((\d{4})[a-z]?\)', l)
    if not m: used.append(l); continue
    a = m[1].strip().rstrip('.')
    ok = (a, m[2]) in (('Selmi', '1990'), ('Freeman', '2017')) or re.search(re.escape(a) + r'(?:(?: et al\.|[^.;)\n]){0,70}?)' + m[2], t)
    (used if ok else un).append(l)
E1 = open('tools/ap_tablas.md', encoding='utf8').read(); E3 = open('tools/creditos-wikimedia.md', encoding='utf8').read().split('\n', 2)[2]
open('05-apendices.md', 'w', encoding='utf8', newline='\n').write(E1.replace('@@ARTICULOS@@', ''.join(used).strip()).replace('@@WM@@', E3.strip()) + '\n')
print('usados', len(used)); print('no citados:', [re.match(r'- (.{0,28})', l)[1] + re.search(r'\((\d{4})', l)[1] for l in un])

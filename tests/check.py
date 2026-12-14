import pathlib,re
for p in pathlib.Path('dist').rglob('*.html'):
 for u in re.findall(r'(?:href|src)="([^"]+)"',p.read_text(encoding="utf-8-sig")):
  if ':' not in u and not u.startswith('#'): assert (p.parent/u.split('#')[0]).exists(),u

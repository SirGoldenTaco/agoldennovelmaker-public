"""Turns Ren'Py's own changelog (sphinx/source/changelog.rst, MIT) into web/rpydata.js: which version each name arrived in.
   Usage: python tools/make-rpydata.py <changelog.rst> <changelog6.rst>"""
import re, sys, json
names = {}; vers = []; first = {}   # first: the oldest version that mentions a name at all
KIND = {'var': 'v', 'func': 'f', 'class': 'f', 'propref': 'p', 'tpref': 't'}
def ver(h):
    a = re.findall(r'\d+(?:\.\d+)+', h); v7 = v8 = None
    for x in a:
        if x[0] == '8': v8 = x
        elif x[0] in '67': v7 = x
    return [v7, v8]
for f in sys.argv[1:]:
    t = open(f, encoding='utf8').read().replace('\r', '').split('\n'); cur = None; para = []
    def done():
        if not cur or not para: return
        s = re.sub(r'\s+', ' ', ' '.join(para)).strip()
        for k, n in re.findall(r':(var|func|class|propref|tpref):`([^`<]+?)(?:\(\))?`', s): first[KIND[k] + ':' + n.strip()] = cur
        if re.search(r'newly.documented|now documented|undocumented|renamed and', s): s = re.sub(r'(newly[- ]documented|renamed and)[^.]*', '', s)
        # "The new X", "a new X", "new X and Y", "Added X", "There is a new X"
        for m in re.finditer(r"(?:\b[Nn]ew|\bAdded|\badded)\s+((?:(?:the|a|an|boolean|variable|transform|style|function|property|action|displayable|class|preference|statement|method|and|or|,)\s+|,\s*|:(?:var|func|class|propref|tpref):`[^`]+`\s*,?\s*)+)", s):
            for k, n in re.findall(r':(var|func|class|propref|tpref):`([^`<]+?)(?:\(\))?`', m.group(1)):
                n = n.strip()
                if re.fullmatch(r'[A-Za-z_][\w.]*', n):
                    key = KIND[k] + ':' + n
                    names[key] = cur      # read from new to old: the oldest mention wins
    for i, l in enumerate(t):
        nxt = t[i + 1] if i + 1 < len(t) else ''
        if re.match(r'^[=\-]{3,}\s*$', nxt) and re.match(r"^(Ren'Py )?\d+\.\d+", l): done(); para = []; cur = ver(l); vers.append(cur); continue
        if not l.strip(): done(); para = []; continue
        if re.match(r'^[=\-~^]{3,}\s*$', l): para = []; continue
        para.append(l.strip())
    done()
# "There is a new Preference, web cache preload" is about something older: a name that an older version already mentions is left out
old = [k for k in names if first.get(k) != names[k] or k in ('p:hinting', 'f:Preference')]
for k in old: del names[k]
print('left out, older than their line says:', ' '.join(old))
out = {}
for k, v in sorted(names.items()): out.setdefault(k[0], {})[k[2:]] = '/'.join(x or '-' for x in v)
open('web/rpydata.js', 'w', encoding='utf8', newline='\n').write("/* made by tools/make-rpydata.py from Ren'Py's changelog (MIT): name -> version 7.x / 8.x it arrived in. v settings, f functions and classes, p style properties, t transform properties */\n(function (r) { r.RPYDATA = " + json.dumps(out, separators=(',', ':')).replace('},', '},\n') + "; if (typeof module !== 'undefined') module.exports = r.RPYDATA; })(typeof window !== 'undefined' ? window : globalThis);\n")
print({k: len(v) for k, v in out.items()}, len(vers), vers[0], vers[-1])

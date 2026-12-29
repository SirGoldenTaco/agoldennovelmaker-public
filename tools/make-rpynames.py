"""Every name Ren'Py's documentation documents -> web/rpynames.js: what the code view suggests, with what goes in the ( ).
   Usage: python tools/make-rpynames.py <folder with objects.inv and the pages (*.html) of renpy.org/doc/html>
   Only names and their settings are taken, no text of the documentation."""
import re, sys, json, zlib, os, html
D = sys.argv[1]; b = open(os.path.join(D, 'objects.inv'), 'rb').read(); i = 0
for _ in range(4): i = b.index(b'\n', i) + 1
ver = re.search(rb'Version: (\S+)', b[:i]).group(1).decode()
inv = [re.match(r'(.+?)\s+(\S+:\S+)\s+-?\d+\s+(\S+)\s', l).groups() for l in zlib.decompress(b[i:]).decode().splitlines()]
act = set(); sig = {}   # name -> "(what, goes, in)"
for f in os.listdir(D):
    if not f.endswith('.html'): continue
    for m in re.finditer(r'<dt class="sig sig-object py" id="([^"]+)">([\s\S]*?)</dt>', open(os.path.join(D, f), encoding='utf8').read()):
        t = re.sub(r'<a class="headerlink"[\s\S]*?</a>', '', m[2]); t = html.unescape(re.sub(r'<[^>]+>', '', t)); t = re.sub(r'\s+', ' ', t)
        k = t.find('(')
        if k >= 0: sig[m[1]] = t[k:t.rfind(')') + 1]
KIND = {'std:var': 'v', 'std:style-property': 'p', 'std:transform-property': 't', 'std:screen-property': 's', 'std:text-tag': 'g', 'std:textshader': 'h'}
out = {k: set() for k in 'vptsgh'}; fun = {}
for n, k, u in inv:
    if k in ('py:function', 'py:class'):
        if re.fullmatch(r'[A-Za-z_][\w.]*', n):
            fun[n] = sig.get(n, '')
            if n.rsplit('.', 1)[-1][0].isupper() and (u.startswith('screen_actions') or re.match(r'(Play|Set|Toggle|Voice|Replay|EndReplay|StylePreference|Replay|gui\.\w+Preference|updater\.Update$|achievement\.Sync|iap\.)', n)): act.add(n)
    elif k in KIND:
        n = re.sub(r'(_alt)+$', '', n) if k != 'std:var' else n      # the documentation's own numbering of a name that stands in two places
        if k in ('std:text-tag', 'std:textshader') or re.fullmatch(r'[A-Za-z_][\w.]*', n): out[KIND[k]].add(n)
out['s'].add('alt')                                               # a real one that ends that way
d = {'ver': ver, 'f': dict(sorted(fun.items())), 'a': ' '.join(sorted(x for x in act if not re.search(r'Value$|^Get|^File(CurrentPage|CurrentScreenshot|Json|Loadable|Newest|PageName|SaveName|Screenshot|SlotName|Time|UsedSlots)$|^(CurrentScreenName|GamepadExists|HasSideImage|SideImage|Tooltip)$', x))), **{k: ' '.join(sorted(v)) for k, v in out.items()}}
open('web/rpynames.js', 'w', encoding='utf8', newline='\n').write("/* made by tools/make-rpynames.py: every name Ren'Py's documentation has. f functions, classes and actions with what goes in the ( ), a the ones a button can do (actions), v settings, p style properties, t transform properties, s settings of a screen's parts, g text tags, h text shaders */\n(function (r) { r.RPYNAMES = " + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + "; if (typeof module !== \"undefined\") module.exports = r.RPYNAMES; })(typeof window !== \"undefined\" ? window : globalThis);\n")
print(ver, {k: (len(v) if isinstance(v, dict) else len(v.split())) for k, v in d.items() if k != 'ver'}, 'without ( ):', [n for n in fun if not fun[n]][:20])

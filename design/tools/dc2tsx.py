#!/usr/bin/env python3
"""Convert a canvas Design Component (.dc.html) into a React view component (TSX) plus its CSS.

  python3 dc2tsx.py <in.dc.html> <ComponentName> <out_dir> [--strip-defs id1,id2] [--keep-defs-wrapper]

Writes <out_dir>/<ComponentName>View.tsx and <out_dir>/<ComponentName>.css and prints a report:
the inferred view-model interface, the component's original script (to port by hand), and warnings.

Template mapping:
  {{ a.b }}                 -> m.a.b       (or the loop variable / $index inside <sc-for>)
  <sc-if value="{{ c }}">   -> {m.c && (<>...</>)}
  <sc-for list as="item">   -> {m.list.map((item, $index) => (<Fragment key={$index}>...</Fragment>))}
  <dc-import name="X" a-b>  -> <X aB=... />
  class/for/tabindex ...    -> className/htmlFor/tabIndex ...
  style="a:b;--c:d"         -> style={{ a: 'b', '--c': 'd' } as CSSProperties}
"""
import re, sys, os, json, html

VOID = {'img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'embed', 'track', 'wbr'}
BLOCK = {'div', 'p', 'section', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figure', 'figcaption', 'header',
         'footer', 'main', 'nav', 'article', 'aside', 'form', 'fieldset', 'legend', 'table', 'dl', 'dt', 'dd', 'blockquote',
         'pre', 'hr', 'address', 'details', 'summary', 'sc-if', 'sc-for', 'dc-import', 'defs', 'g', 'stop', 'path',
         'circle', 'rect', 'ellipse', 'line', 'pattern', 'linearGradient', 'radialGradient', 'use'}
ATTR_MAP = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'readonly': 'readOnly', 'maxlength': 'maxLength',
            'minlength': 'minLength', 'inputmode': 'inputMode', 'autocomplete': 'autoComplete', 'autofocus': 'autoFocus',
            'novalidate': 'noValidate', 'enterkeyhint': 'enterKeyHint', 'spellcheck': 'spellCheck', 'autocapitalize': 'autoCapitalize',
            'datetime': 'dateTime', 'srcset': 'srcSet', 'fetchpriority': 'fetchPriority', 'accesskey': 'accessKey',
            'contenteditable': 'contentEditable', 'colspan': 'colSpan', 'rowspan': 'rowSpan', 'xlink:href': 'xlinkHref',
            'xmlns:xlink': 'xmlnsXlink', 'xml:space': 'xmlSpace', 'crossorigin': 'crossOrigin', 'referrerpolicy': 'referrerPolicy'}
NUMERIC = {'tabIndex', 'maxLength', 'minLength', 'colSpan', 'rowSpan'}
BOOL_ATTRS = {'checked', 'disabled', 'hidden', 'readOnly', 'required', 'autoFocus', 'noValidate', 'multiple', 'selected', 'open'}
DROP = {'hint-placeholder-val', 'hint-placeholder-count', 'hint-size'}
REF_TYPES = {'input': 'HTMLInputElement', 'button': 'HTMLButtonElement', 'form': 'HTMLFormElement', 'div': 'HTMLDivElement',
             'span': 'HTMLSpanElement', 'p': 'HTMLParagraphElement', 'ul': 'HTMLUListElement', 'a': 'HTMLAnchorElement',
             'h1': 'HTMLHeadingElement', 'h2': 'HTMLHeadingElement', 'h3': 'HTMLHeadingElement', 'img': 'HTMLImageElement'}
HOLE = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')


def camel(name):
    parts = name.split('-')
    return parts[0] + ''.join(p[:1].upper() + p[1:] for p in parts[1:])


# ---------------------------------------------------------------- parsing
class Node:
    def __init__(self, tag, attrs=None, children=None, text=None):
        self.tag, self.attrs, self.children, self.text = tag, attrs or [], children or [], text

    def attr(self, k, default=None):
        for a, v in self.attrs:
            if a == k:
                return v
        return default


TOKEN = re.compile(r'<!--.*?-->|<(/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'))?)*)\s*(/?)>', re.S)
ATTR = re.compile(r'([^\s=/>]+)(?:\s*=\s*("([^"]*)"|\'([^\']*)\'))?')


def parse(markup):
    root = Node('#root')
    stack = [root]
    pos = 0
    for m in TOKEN.finditer(markup):
        if m.start() > pos:
            stack[-1].children.append(Node('#text', text=markup[pos:m.start()]))
        pos = m.end()
        if m.group(0).startswith('<!--'):
            continue
        closing, tag, attrs, selfclose = m.group(1), m.group(2), m.group(3), m.group(4)
        if closing:
            if stack[-1].tag != tag:
                raise SystemExit('mismatched </%s>, open is <%s>' % (tag, stack[-1].tag))
            stack.pop()
            continue
        al = []
        for am in ATTR.finditer(attrs or ''):
            val = am.group(3) if am.group(3) is not None else am.group(4)
            al.append((am.group(1), val))
        node = Node(tag, al)
        stack[-1].children.append(node)
        if not selfclose and tag not in VOID:
            stack.append(node)
    if pos < len(markup):
        stack[-1].children.append(Node('#text', text=markup[pos:]))
    if len(stack) != 1:
        raise SystemExit('unclosed <%s>' % stack[-1].tag)
    return root


# ---------------------------------------------------------------- type inference
class Types:
    def __init__(self):
        self.t = {}

    def add(self, path, typ):
        cur = self.t
        for seg in path[:-1]:
            nxt = cur.get(seg)
            if not isinstance(nxt, dict):
                nxt = {}
                cur[seg] = nxt
            cur = nxt
        last = path[-1]
        old = cur.get(last)
        if isinstance(old, dict):
            return
        if old is None or old in ('ReactNode',) or typ in ('string',) and old == 'boolean':
            cur[last] = typ
        elif old != typ and typ != 'ReactNode':
            cur[last] = old  # keep the first specific type

    def add_list(self, path):
        cur = self.t
        for seg in path[:-1]:
            cur = cur.setdefault(seg, {})
        key = path[-1]
        node = cur.get(key)
        if not isinstance(node, dict) or '__list__' not in node:
            node = {'__list__': True}
            cur[key] = node
        return node

    def render(self, d, indent='  '):
        out = []
        for k, v in d.items():
            if k == '__list__':
                continue
            if isinstance(v, dict):
                inner = self.render(v, indent + '  ')
                body = '{\n' + inner + indent + '}'
                if v.get('__list__'):
                    body = 'Array<' + body + '>'
                out.append('%s%s: %s;\n' % (indent, k, body))
            else:
                out.append('%s%s: %s;\n' % (indent, k, v))
        return ''.join(out)


# ---------------------------------------------------------------- generation
class Gen:
    def __init__(self, name, link_map, image_map, strip_defs):
        self.name = name
        self.link_map = link_map
        self.image_map = image_map
        self.strip_defs = strip_defs
        self.types = Types()
        self.imports = set()
        self.uses_fragment = False
        self.uses_css_props = False
        self.images = set()
        self.warnings = []
        self.loops = []  # stack of (varname, typedict)

    # -- holes
    def resolve(self, expr, typ):
        expr = expr.strip()
        if expr in ('true', 'false') or re.match(r'^-?\d+(\.\d+)?$', expr):
            return expr
        if expr.startswith("'") or expr.startswith('"'):
            return expr
        segs = expr.split('.')
        if segs[0] == '$index':
            return '$index'
        for var, tdict in reversed(self.loops):
            if segs[0] == var:
                if len(segs) > 1:
                    self._add_in(tdict, segs[1:], typ)
                return expr
        self.types.add(segs, typ)
        return 'm.' + expr

    def _add_in(self, tdict, segs, typ):
        cur = tdict
        for s in segs[:-1]:
            cur = cur.setdefault(s, {})
        if segs[-1] not in cur or cur[segs[-1]] == 'ReactNode':
            cur[segs[-1]] = typ

    def interp(self, value, typ='string'):
        """attribute value -> JSX attribute expression text (including braces or quotes)."""
        holes = list(HOLE.finditer(value))
        if not holes:
            return None
        if len(holes) == 1 and holes[0].group(0) == value.strip():
            return '{' + self.resolve(holes[0].group(1), typ) + '}'
        parts, pos = [], 0
        for h in holes:
            parts.append(value[pos:h.start()].replace('`', '\\`').replace('${', '\\${'))
            parts.append('${' + self.resolve(h.group(1), 'string') + '}')
            pos = h.end()
        parts.append(value[pos:].replace('`', '\\`'))
        s = ''.join(parts)
        # tidy class strings: collapse double spaces left by empty holes at runtime is fine
        return '{`' + s + '`}'

    # -- attributes
    def style_obj(self, style):
        decls = []
        for d in style.split(';'):
            if ':' not in d:
                continue
            k, v = d.split(':', 1)
            k, v = k.strip(), v.strip()
            if not k:
                continue
            if HOLE.search(v):
                vexpr = self.interp(v)[1:-1]
            else:
                if 'url(' in v:
                    self.warnings.append('style url(): ' + v)
                vexpr = json.dumps(v)
            key = json.dumps(k) if k.startswith('--') else camel(k)
            decls.append('%s: %s' % (key, vexpr))
        self.uses_css_props = True
        return '{{ ' + ', '.join(decls) + ' } as CSSProperties}'

    def attrs(self, node):
        out = []
        tag = node.tag
        for a, v in node.attrs:
            if a in DROP:
                continue
            name = ATTR_MAP.get(a, a)
            if name == a and '-' in a and not a.startswith(('aria-', 'data-')):
                name = camel(a)
            if v is None:
                out.append(name if name not in BOOL_ATTRS else name)
                continue
            if a == 'style':
                if HOLE.fullmatch(v.strip() or 'x'):
                    out.append('style={' + self.resolve(HOLE.fullmatch(v.strip()).group(1), 'CSSProperties') + '}')
                    self.uses_css_props = True
                else:
                    out.append('style=' + self.style_obj(v))
                continue
            if a == 'ref':
                h = HOLE.fullmatch(v.strip())
                rt = REF_TYPES.get(tag, 'HTMLElement')
                out.append('ref={' + self.resolve(h.group(1), 'Ref<%s>' % rt) + '}')
                self.imports.add('Ref')
                continue
            if a.startswith('on') and HOLE.search(v):
                h = HOLE.fullmatch(v.strip())
                if a == 'onChange':
                    typ = 'ChangeEventHandler<HTMLInputElement>'
                    self.imports.add('ChangeEventHandler')
                elif a == 'onSubmit':
                    typ = 'FormEventHandler<HTMLFormElement>'
                    self.imports.add('FormEventHandler')
                elif a == 'onKeyDown':
                    typ = 'KeyboardEventHandler<HTMLInputElement>'
                    self.imports.add('KeyboardEventHandler')
                else:
                    typ = '() => void'
                out.append('%s={%s}' % (a, self.resolve(h.group(1), typ)))
                continue
            if a == 'src' and v.startswith('/_blob/'):
                bid = v[len('/_blob/'):]
                key = self.image_map.get(bid)
                if not key:
                    self.warnings.append('unknown blob ' + bid)
                    out.append('src=' + json.dumps(v))
                else:
                    self.images.add(key)
                    out.append('src={img.%s.src}' % key)
                continue
            if a == 'href' and tag == 'a' and not v.startswith('#') and not HOLE.search(v):
                target = v
                for k2, new in self.link_map.items():
                    if v == k2 or v.startswith(k2 + '#'):
                        target = new + v[len(k2):]
                        break
                if target == v and '.dc.html' in v:
                    self.warnings.append('unmapped link ' + v)
                out.append('href=' + json.dumps(target))
                continue
            typ = 'string'
            if name in BOOL_ATTRS or name in ('aria-expanded', 'aria-pressed', 'aria-busy', 'aria-checked', 'aria-invalid', 'aria-disabled', 'aria-hidden'):
                typ = 'boolean'
            ip = self.interp(v, typ)
            if ip is not None:
                out.append('%s=%s' % (name, ip))
                continue
            if name in NUMERIC and re.fullmatch(r'-?\d+', v):
                out.append('%s={%s}' % (name, v))
                continue
            if name == 'noValidate':
                out.append('noValidate')
                continue
            if '"' in v:
                out.append('%s={%s}' % (name, json.dumps(v)))
            else:
                out.append('%s="%s"' % (name, v))
        return out

    # -- text
    def text(self, s):
        """non-whitespace text -> JSX text with holes; whitespace collapsed like HTML."""
        s = re.sub(r'\s+', ' ', s)
        out, pos = [], 0
        for h in HOLE.finditer(s):
            out.append(self.esc(s[pos:h.start()]))
            out.append('{' + self.resolve(h.group(1), 'ReactNode') + '}')
            self.imports.add('ReactNode')
            pos = h.end()
        out.append(self.esc(s[pos:]))
        return ''.join(out)

    @staticmethod
    def esc(s):
        return s.replace('{', '&#123;').replace('}', '&#125;').replace('>', '&gt;')

    # -- tree
    def children(self, node, ind):
        kids = node.children
        lines = []
        n = len(kids)
        inline_parent = node.tag not in BLOCK and node.tag not in ('#root', 'svg')
        for i, k in enumerate(kids):
            if k.tag == '#text':
                raw = k.text
                prev_inline = (i > 0 and kids[i - 1].tag not in BLOCK) or (i == 0 and inline_parent)
                next_inline = (i + 1 < n and kids[i + 1].tag not in BLOCK) or (i == n - 1 and inline_parent)
                if not raw.strip():
                    if raw and prev_inline and next_inline and node.tag != 'svg':
                        lines.append(ind + "{' '}")
                    continue
                collapsed = re.sub(r'\s+', ' ', raw)
                lead = collapsed.startswith(' ') and prev_inline
                trail = collapsed.endswith(' ') and next_inline
                if (lead or trail) and not HOLE.search(collapsed):
                    s = html.unescape(collapsed.strip())
                    s = (' ' if lead else '') + s + (' ' if trail else '')
                    lines.append(ind + '{' + json.dumps(s, ensure_ascii=False) + '}')
                    continue
                body = self.text(raw).strip()
                if lead:
                    lines.append(ind + "{' '}")
                lines.append(ind + body)
                if trail:
                    lines.append(ind + "{' '}")
                continue
            lines.extend(self.element(k, ind))
        return lines

    @staticmethod
    def significant(node):
        return [k for k in node.children if k.tag != '#text' or k.text.strip()]

    def element(self, node, ind):
        tag = node.tag
        if tag == 'sc-if':
            cond = HOLE.fullmatch(node.attr('value', '').strip())
            expr = self.resolve(cond.group(1), 'boolean')
            sig = self.significant(node)
            if len(sig) == 1 and sig[0].tag not in ('#text', 'sc-if', 'sc-for'):
                inner = self.children(node, ind + '  ')
                if not inner:
                    return []
                return [ind + '{%s && (' % expr] + inner + [ind + ')}']
            inner = self.children(node, ind + '    ')
            if not inner:
                return []
            return [ind + '{%s && (' % expr, ind + '  <>'] + inner + [ind + '  </>', ind + ')}']
        if tag == 'sc-for':
            lst = HOLE.fullmatch(node.attr('list', '').strip()).group(1)
            var = node.attr('as', 'item')
            segs = lst.split('.')
            if segs[0] in [v for v, _ in self.loops]:
                self.warnings.append('nested loop over loop var: ' + lst)
                expr = lst
                tdict = {}
            else:
                tdict = self.types.add_list(segs)
                expr = 'm.' + lst
            self.loops.append((var, tdict))
            inner = self.children(node, ind + '    ')
            self.loops.pop()
            if not any(k in tdict for k in tdict if k != '__list__'):
                # list of primitives (only used for its length)
                cur = self.types.t
                for s in segs[:-1]:
                    cur = cur[s]
                cur[segs[-1]] = 'readonly unknown[]'
            self.uses_fragment = True
            return [ind + '{%s.map((%s, $index) => (' % (expr, var), ind + '  <Fragment key={$index}>'] + inner + [ind + '  </Fragment>', ind + '))}']
        if tag == 'dc-import':
            comp = node.attr('name')
            self.imports.add('component:' + comp)
            props = []
            for a, v in node.attrs:
                if a in ('name',) or a in DROP:
                    continue
                ip = self.interp(v or '')
                props.append('%s=%s' % (camel(a), ip if ip else json.dumps(v)))
            return [ind + '<%s %s />' % (comp, ' '.join(props))]
        if tag == 'svg' and self.strip_defs and 'fx-defs' in (node.attr('class') or ''):
            # remove shared symbols; drop the whole sprite if nothing is left
            defs = [k for k in node.children if k.tag == 'defs']
            if defs:
                keep = [k for k in defs[0].children if not (k.tag != '#text' and k.attr('id') in self.strip_defs)]
                if not any(k.tag != '#text' for k in keep):
                    return []
                defs[0].children = keep
        attrs = self.attrs(node)
        open_ = '<' + tag + ((' ' + ' '.join(attrs)) if attrs else '')
        kids = self.children(node, ind + '  ')
        if not kids:
            return [ind + open_ + ' />']
        # inline short text-only children on one line
        if len(kids) == 1 and not kids[0].strip().startswith(('<', '{m.', '{(', "{' '}")) and '&&' not in kids[0] and len(kids[0].strip()) < 90:
            return [ind + open_ + '>' + kids[0].strip() + '</' + tag + '>']
        return [ind + open_ + '>'] + kids + [ind + '</' + tag + '>']


def nesting_warnings(node, path=(), out=None):
    if out is None:
        out = []
    for k in node.children:
        if k.tag == '#text':
            continue
        if 'p' in path and k.tag in ('div', 'p', 'ul', 'ol', 'figure', 'section', 'h1', 'h2', 'h3', 'h4', 'form', 'dl', 'header', 'footer', 'article'):
            out.append('<%s> inside <p>: %s' % (k.tag, (k.attr('class') or '')[:40]))
        if k.tag == 'a' and 'a' in path:
            out.append('<a> inside <a>')
        if k.tag in ('button', 'a', 'input') and ('button' in path):
            out.append('<%s> inside <button>' % k.tag)
        nesting_warnings(k, path + (k.tag,) if k.tag not in ('sc-if', 'sc-for') else path, out)
    return out


def main():
    src, name, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
    strip = set()
    if '--strip-defs' in sys.argv:
        strip = set(sys.argv[sys.argv.index('--strip-defs') + 1].split(','))
    cfg = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dc2tsx.config.json')))
    text = open(src).read()
    s = text.index('<style>') + 7
    e = text.index('</style>')
    css = text[s:e]
    css = css[css.index('/* END BASE */') + len('/* END BASE */'):].strip('\n')
    markup = text[text.index('</helmet>') + len('</helmet>'):text.index('</x-dc>')]
    script = text[text.index('<script type="text/x-dc"'):text.rindex('</script>')]
    tree = parse(markup)
    g = Gen(name, cfg['links'], cfg['images'], strip)
    roots = [k for k in tree.children if k.tag != '#text']
    body = []
    for r in roots:
        body.extend(g.element(r, '    '))
    if len(roots) > 1:
        body = ['    <>'] + ['  ' + l for l in body] + ['    </>']
    react_types = sorted(x for x in g.imports if not x.startswith('component:'))
    comps = sorted(x.split(':', 1)[1] for x in g.imports if x.startswith('component:'))
    if g.uses_css_props:
        react_types.append('CSSProperties')
    imp = []
    vals = (['Fragment'] if g.uses_fragment else [])
    tnames = sorted(set(react_types))
    spec = ', '.join(vals + ['type ' + t for t in tnames])
    if spec:
        imp.append("import { %s } from 'react';" % spec)
    if g.images:
        imp.append("import { img } from '@/lib/images';")
    for c in comps:
        imp.append("import { %s } from '%s';" % (c, cfg['components'].get(c, './' + c)))
    iface = g.types.render(g.types.t)
    out = []
    out.append('// Markup for <%s>, converted from design/canvas/project/%s.' % (name, os.path.basename(src)))
    out.append('// Pure view: all state and handlers come in through `m` (see %s.tsx).' % name)
    out.extend(imp)
    out.append('')
    out.append('export interface %sModel {' % name)
    out.append(iface.rstrip('\n'))
    out.append('}')
    out.append('')
    out.append('export function %sView({ m }: { m: %sModel }) {' % (name, name))
    out.append('  return (')
    out.extend(body)
    out.append('  );')
    out.append('}')
    out.append('')
    os.makedirs(outdir, exist_ok=True)
    open(os.path.join(outdir, name + 'View.tsx'), 'w').write('\n'.join(out))
    open(os.path.join(outdir, name + '.css'), 'w').write('/* Styles for <%s>, from design/canvas/project/%s. Shared tokens and primitives live in src/styles/base.css. */\n%s\n' % (name, os.path.basename(src), css))
    print('== %s: %d lines tsx, %d bytes css, images=%s' % (name, len(out), len(css), sorted(g.images)))
    print('-- interface\n' + iface)
    for w in g.warnings + nesting_warnings(tree):
        print('WARN', w)


if __name__ == '__main__':
    main()

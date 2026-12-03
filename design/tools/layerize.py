#!/usr/bin/env python3
"""Make the shared styles order-independent.

Every artboard file carries the same BASE block and copies of the fx- motif rules, and every imported
component re-applies its styles inside the importer. The order in which those copies land is not
guaranteed, so a later copy of a shared rule could override a section's own single-class override.

This tool moves the shared rules into low-priority cascade layers:
  @layer ppbase  the BASE primitives
  @layer ppfx    the fx- motif rules (any rule whose selectors use fx- classes only)
A section's own (unlayered) rules then always win, whatever the load order.

Usage: python3 layerize.py File.dc.html [...]     (files in build/project/)
It swaps BASE v1 for BASE v2 and wraps fx-only rules. Running it twice changes nothing.
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.dirname(HERE)
V1 = open(os.path.join(BUILD, 'BASE-v1.css')).read().rstrip('\n')
V2 = open(os.path.join(BUILD, 'BASE.css')).read().rstrip('\n')
CLASS = re.compile(r'\.(-?[_a-zA-Z][\w-]*)')
NESTING = ('@media', '@container', '@supports')


def skip_ws_comments(s, i):
    n = len(s)
    while i < n:
        if s[i].isspace():
            i += 1
        elif s.startswith('/*', i):
            j = s.find('*/', i + 2)
            i = n if j < 0 else j + 2
        else:
            break
    return i


def find_block(s, i):
    """From i (start of a prelude) return (open_brace_index, close_brace_index) or (semicolon_index, None)."""
    n = len(s)
    depth = 0
    open_i = None
    while i < n:
        c = s[i]
        if s.startswith('/*', i):
            j = s.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in '"\'':
            j = i + 1
            while j < n and s[j] != c:
                j += 2 if s[j] == '\\' else 1
            i = j + 1
            continue
        if c == ';' and depth == 0 and open_i is None:
            return i, None
        if c == '{':
            if depth == 0 and open_i is None:
                open_i = i
            depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0:
                return open_i, i
        i += 1
    raise ValueError('unbalanced braces')


def split_selectors(prelude):
    parts, depth, cur = [], 0, ''
    for ch in prelude:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == ',' and depth == 0:
            parts.append(cur)
            cur = ''
        else:
            cur += ch
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def fx_only(prelude):
    prelude = re.sub(r'/\*.*?\*/', '', prelude, flags=re.S).strip()
    if not prelude or prelude.startswith('@'):
        return False
    for sel in split_selectors(prelude):
        if '#' in sel:
            return False
        classes = CLASS.findall(sel)
        if not classes or not all(c.startswith('fx-') for c in classes):
            return False
    return True


def transform(css, in_layer=False):
    out, i, n, count = [], 0, len(css), 0
    while True:
        j = skip_ws_comments(css, i)
        out.append(css[i:j])
        if j >= n:
            break
        a, b = find_block(css, j)
        if b is None:  # a statement such as "@layer ppbase,ppfx;"
            out.append(css[j:a + 1])
            i = a + 1
            continue
        prelude = css[j:a]
        body = css[a + 1:b]
        head = prelude.strip().lower()
        if head.startswith('@layer'):
            out.append(css[j:b + 1])  # already layered: leave alone
        elif head.startswith(NESTING):
            inner, c = transform(body, in_layer)
            count += c
            out.append(prelude + '{' + inner + '}')
        elif head.startswith('@'):
            out.append(css[j:b + 1])  # @keyframes, @font-face ...
        elif fx_only(prelude) and not in_layer:
            out.append('@layer ppfx{' + css[j:b + 1] + '}')
            count += 1
        else:
            out.append(css[j:b + 1])
        i = b + 1
    return ''.join(out), count


def main():
    for name in sys.argv[1:]:
        path = name if os.path.isabs(name) else os.path.join(BUILD, 'project', name)
        text = open(path).read()
        s = text.find('<style>')
        e = text.find('</style>', s)
        if s < 0 or e < 0 or text.count('<style>') != 1:
            print(name, 'SKIPPED: expected exactly one <style> block')
            continue
        css = text[s + 7:e]
        if V1 in css:
            css = css.replace(V1, V2)
            base = 'v1 -> v2'
        elif V2 in css:
            base = 'v2 already'
        else:
            print(name, 'SKIPPED: BASE block not found verbatim')
            continue
        k = css.find('/* END BASE */') + len('/* END BASE */')
        rest, count = transform(css[k:])
        new = text[:s + 7] + css[:k] + rest + text[e:]
        if new != text:
            open(path, 'w').write(new)
        print(name, 'BASE', base + ';', count, 'fx rules moved into the layer;', len(new), 'bytes')


if __name__ == '__main__':
    main()

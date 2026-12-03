#!/usr/bin/env python3
"""Paste the shared BASE block into hand-written artboard files.

Usage: python3 inject-base.py File1.dc.html [File2.dc.html ...]
Each file must contain the single marker line  /*__BASE__*/  as the first line of its <style>.
The marker is replaced by build/BASE.css verbatim. Files without the marker are only checked.
"""
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.dirname(HERE)
BASE = open(os.path.join(BUILD, 'BASE.css')).read().rstrip('\n')
MARK = '/*__BASE__*/'

for name in sys.argv[1:]:
    path = name if os.path.isabs(name) else os.path.join(BUILD, 'project', name)
    text = open(path).read()
    if MARK in text:
        if text.count(MARK) != 1:
            print(name, 'ERROR: marker appears', text.count(MARK), 'times')
            continue
        text = text.replace(MARK, BASE)
        open(path, 'w').write(text)
        print(name, 'BASE pasted,', len(text), 'bytes')
    else:
        print(name, 'BASE exact' if BASE in text else 'BASE MISSING OR DIFFERENT', len(text), 'bytes')

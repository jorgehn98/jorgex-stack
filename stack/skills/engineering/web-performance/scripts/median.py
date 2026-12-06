"""Median LCP per profile, route and variant from measure.sh output.

usage: median.py <out.tsv>
Labels VARIANT-rN are grouped by VARIANT; the range shows whether a difference is
larger than the run-to-run spread (LCP moves in steps of one network round trip).
"""

import re
import statistics
import sys
from collections import defaultdict
from urllib.parse import urlsplit

if len(sys.argv) != 2:
    sys.exit(__doc__)

rows = defaultdict(list)
missing = defaultdict(int)
with open(sys.argv[1]) as tsv:
    for line in tsv:
        cols = line.rstrip("\n").split("\t")
        if len(cols) < 4:
            continue
        variant = re.sub(r"-r\d+$", "", cols[0])
        url = urlsplit(cols[2])
        key = (cols[1], url.path + (f"?{url.query}" if url.query else ""), variant)
        if cols[3] == "NA":
            missing[key] += 1
        else:
            rows[key].append(int(cols[3]))

keys = rows.keys() | missing.keys()
variants = sorted({v for _, _, v in keys})
print("profile\troute\t" + "\t".join(f"{v}: LCP median [min-max] (n)" for v in variants))
for profile, route in sorted({(p, r) for p, r, _ in keys}):
    cells = []
    for v in variants:
        values = rows.get((profile, route, v), [])
        cell = f"{statistics.median(values):.0f} [{min(values)}-{max(values)}] ({len(values)})" if values else "NA"
        if missing.get((profile, route, v)):
            cell += f" +{missing[(profile, route, v)]} NA"
        cells.append(cell)
    print(f"{profile}\t{route}\t" + "\t".join(cells))

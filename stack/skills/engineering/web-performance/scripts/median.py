"""Median LCP, TTFB and CLS per profile, route and variant from measure.sh output.

usage: median.py <out.tsv>
Labels VARIANT-rN are grouped by VARIANT; the range shows whether a difference is
larger than the run-to-run spread (LCP moves in steps of one network round trip).
"""

import re
import statistics
import sys
from collections import defaultdict
from urllib.parse import urlsplit

METRICS = {"LCP ms": 3, "TTFB ms": 4, "CLS": 5}  # name -> column in the TSV

if len(sys.argv) != 2:
    sys.exit(__doc__)

rows = defaultdict(list)
missing = defaultdict(int)
with open(sys.argv[1]) as tsv:
    for line in tsv:
        cols = line.rstrip("\n").split("\t")
        if len(cols) < 6:
            continue
        variant = re.sub(r"-r\d+$", "", cols[0])
        url = urlsplit(cols[2])
        route = url.path + (f"?{url.query}" if url.query else "")
        for metric, col in METRICS.items():
            key = (cols[1], route, metric, variant)
            if cols[col] == "NA":
                missing[key] += 1
            else:
                rows[key].append(float(cols[col]))

keys = rows.keys() | missing.keys()
variants = sorted({v for *_, v in keys})
print("profile\troute\tmetric\t" + "\t".join(f"{v}: median [min-max] (n)" for v in variants))
for profile, route in sorted({(p, r) for p, r, *_ in keys}):
    for metric in METRICS:
        fmt = ".3f" if metric == "CLS" else ".0f"
        cells = []
        for v in variants:
            key = (profile, route, metric, v)
            values = rows.get(key, [])
            cell = "NA"
            if values:
                cell = f"{statistics.median(values):{fmt}} [{min(values):{fmt}}-{max(values):{fmt}}] ({len(values)})"
            if missing.get(key):
                cell += f" +{missing[key]} NA"
            cells.append(cell)
        print(f"{profile}\t{route}\t{metric}\t" + "\t".join(cells))

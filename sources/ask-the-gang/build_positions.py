import re
import sys
from collections import Counter
from pathlib import Path

SOURCES = Path(__file__).resolve().parent
SKILL = SOURCES.parents[1] / "plugins" / "eagle" / "skills" / "ask-the-gang"
BASELINE = SOURCES / "baseline" / "positions.md"
ASPECTS = ("Type", "Functions", "Names")
TSV_HEAD = "id\tauthor\taspect\tposition\tsource"

BASE_AUTHORS = {
    "Fowler": "Martin Fowler",
    "Martin": "Robert C. Martin, Uncle Bob",
    "Ousterhout": "John Ousterhout",
    "Farley": "David Farley",
    "Feathers": "Michael Feathers",
}

BOOKS = [
    ("code-like-a-pro-csharp", "ROD", "Rodenburg", "Jort Rodenburg", "CLP",
     "*Code like a Pro in C#*"),
    ("five-lines", "CLA", "Clausen", "Christian Clausen", "FLC",
     "*Five Lines of Code: How and when to refactor*"),
    ("good-code-bad-code", "LON", "Long", "Tom Long", "GCBC",
     "*Good Code, Bad Code*"),
    ("object-design-style-guide", "NOB", "Noback", "Matthias Noback", "ODSG",
     "*Object Design Style Guide*"),
    ("programming-with-types", "RIS", "Riscutia", "Vlad Riscutia", "PWT",
     "*Programming with Types: Examples in TypeScript*"),
    ("reengineering-legacy", "BIR", "Birchall", "Chris Birchall", "RELS",
     "*Re-Engineering Legacy Software*"),
    ("seemann-ctfiyh", "SEE", "Seemann", "Mark Seemann", "CTF",
     "*Code That Fits in Your Head*"),
    ("seriously-good-software", "FAE", "Faella", "Marco Faella", "SGS",
     "*Seriously Good Software: Code that works, survives, and wins*"),
    ("simple-oo-design", "ANI", "Aniche", "Maurício Aniche", "SOOD",
     "*Simple Object-Oriented Design*"),
    ("software-mistakes-tradeoffs", "LEL", "Lelek and Skeet", "Tomasz Lelek, Jon Skeet", "SMT",
     "*Software Mistakes and Tradeoffs*"),
    ("street-coder", "KAP", "Kapanoglu", "Sedat Kapanoglu", "STC",
     "*Street Coder*"),
]

SPLITS = ["S1", "S2", "S3", "S4"]
ROW_ID = re.compile(r"^\| ([A-Z]+\d+) \|")
CODE = r"(?:new|[a-z]+:[A-Z]+\d+(?::[a-z]+)?)"
RELATION = re.compile(rf"\s*also: {CODE}.*$")
LEFTOVER_CODE = re.compile(r"also:|\b(?:agrees|refines|opposes|split):[A-Z]")
PREFIXES = "|".join(sorted(["F", "M", "O", "D", "W", "S"] + [b[1] for b in BOOKS], key=len, reverse=True))
CITED_ID = re.compile(rf"\b(?:{PREFIXES})\d+\b")

INTRO = ("The authors whose positions an answer in the table may cite, the notes on their sources, "
         "and the known splits. `SKILL.md` step 3 reads this file first. All positions are in "
         "`positions.tsv`, one line per position with every aspect it is filed under, and "
         "`scripts/find_positions.py` prints the positions a row needs. A position that "
         "is not in that file is \"no stated position\". The Full name column holds the names that "
         "the script's `--author` accepts, besides the short name and each surname.")


def cells(line):
    return [c.strip() for c in line.strip()[1:-1].split("|")]


def aspects_of(cell):
    found = tuple(a.strip() for a in cell.split(","))
    assert found and all(a in ASPECTS for a in found), cell
    return found


def sentence(text):
    return text if text.endswith((".", "!", "?", '"')) else text + "."


def read(path):
    return path.read_text(encoding="utf-8")


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def load_baseline():
    text = read(BASELINE)
    head, tail = text.split("\n## Known splits", 1)
    tail = "## Known splits" + tail
    parts = re.split(r"^## (\w+)\n", head, flags=re.M)
    header = parts[0].rstrip() + "\n"
    authors = []
    for name, body in zip(parts[1::2], parts[2::2]):
        rows = [(cells(l)[0], aspects_of(cells(l)[1]), cells(l)[2], cells(l)[3])
                for l in body.splitlines() if ROW_ID.match(l)]
        preamble = body.split("| Id |", 1)[0].strip()
        prefix = re.match(r"[A-Z]+", rows[0][0]).group(0)
        assert all(re.match(prefix + r"\d+$", r[0]) for r in rows), name
        authors.append({"name": name, "full": BASE_AUTHORS[name], "prefix": prefix,
                        "preamble": preamble, "rows": rows})
    splits = [cells(l)[0] for l in tail.splitlines() if ROW_ID.match(l)]
    data = [l for l in text.splitlines() if l.startswith("| ") and not l.startswith("| Id |")]
    assert len(data) == sum(len(a["rows"]) for a in authors) + len(splits), len(data)
    assert splits == SPLITS, splits
    return header, authors, tail


def load_book(folder, prefix, name, full, key, title):
    rows, dropped = [], []
    lines = read(SOURCES / "books" / folder / "positions.md").splitlines()
    for line in lines:
        if not ROW_ID.match(line):
            continue
        c = cells(line)
        assert len(c) == 12 and re.match(prefix + r"\d+$", c[0]), line[:60]
        if not c[8].startswith("yes"):
            dropped.append(c[0])
            continue
        rule, quotes, location = c[2], c[4], c[5]
        condition = RELATION.sub("", c[3])
        assert rule and condition and quotes.startswith('"'), c[0]
        position = f"{sentence(rule)} {sentence(condition)} Quotes: {quotes}"
        assert not LEFTOVER_CODE.search(position), c[0]
        rows.append((c[0], aspects_of(c[1]), position, f"{key} {location}"))
    data = [l for l in lines if l.startswith("| ") and not l.startswith("| Id |")]
    assert len(data) == len(rows) + len(dropped), folder
    preamble = (f"All of {name}'s positions come from {title}, source key {key}. "
                f"The source key gives the chapter and its section.")
    if prefix == "LEL":
        preamble += " Both authors count as the book's own voice."
    return {"name": name, "full": full, "prefix": prefix, "preamble": preamble, "rows": rows}, dropped


def write_index(header, authors, tail):
    intro = header.split("\n\n", 2)
    lines = ["# Positions: index", "", INTRO, "", intro[2].rstrip(), "", "## Authors", "",
             "| Author | Full name | Id prefix | Type | Functions | Names |",
             "|---|---|---|---|---|---|"]
    for a in authors:
        n = Counter(asp for r in a["rows"] for asp in r[1])
        lines.append(f"| {a['name']} | {a['full']} | {a['prefix']} | "
                     f"{n['Type']} | {n['Functions']} | {n['Names']} |")
    lines += ["", "## Notes on the authors", ""]
    for a in authors:
        if a["preamble"]:
            lines += [f"### {a['name']}", "", a["preamble"], ""]
    write(SKILL / "references" / "index.md", "\n".join(lines) + "\n" + tail)


def write_tsv(authors):
    out = [TSV_HEAD]
    for a in authors:
        for rid, asps, position, source in a["rows"]:
            assert not any(ch in f for f in (position, source, a["name"]) for ch in "\t\n|"), rid
            aspect = ", ".join(asp for asp in ASPECTS if asp in asps)
            out.append(f"{rid}\t{a['name']}\t{aspect}\t{position}\t{source}")
    write(SKILL / "references" / "positions.tsv", "\n".join(out) + "\n")


def check(authors):
    refs = SKILL / "references"
    errors = []
    lines = read(refs / "positions.tsv").splitlines()
    if lines[0] != TSV_HEAD:
        errors.append("positions.tsv: header")
    aspects = {rid: ", ".join(asp for asp in ASPECTS if asp in asps)
               for a in authors for rid, asps, _, _ in a["rows"]}
    seen = Counter()
    for n, line in enumerate(lines[1:], 2):
        fields = line.split("\t")
        if len(fields) != 5:
            errors.append(f"positions.tsv:{n}: {len(fields)} fields")
            continue
        seen[fields[0]] += 1
        if fields[2] != aspects.get(fields[0]):
            errors.append(f"positions.tsv:{n}: aspects of {fields[0]}")
        if LEFTOVER_CODE.search(fields[3]):
            errors.append(f"positions.tsv:{n}: relation code in {fields[0]}")
    errors += [f"positions.tsv: {k} on {seen[k]} lines, expected 1"
               for k in sorted(set(seen) | set(aspects)) if seen[k] != 1]
    index_splits = [m.group(1) for l in read(refs / "index.md").splitlines() if (m := ROW_ID.match(l))]
    if index_splits != SPLITS:
        errors.append(f"index.md: split rows {index_splits}")
    known = set(aspects) | set(SPLITS)
    cited = 0
    for path in (refs / "index.md", SKILL / "evals" / "cases.md"):
        for n, line in enumerate(read(path).splitlines(), 1):
            for rid in CITED_ID.findall(line):
                cited += 1
                if rid not in known:
                    errors.append(f"{path.relative_to(SKILL).as_posix()}:{n}: unknown id {rid}")
    two = sum(1 for a in authors for r in a["rows"] if len(r[1]) == 2)
    print(f"positions.tsv: {len(aspects)} positions, {sum(seen.values())} lines ({two} with two aspects). "
          f"Splits: {len(SPLITS)}. Ids cited in index.md and evals/cases.md: {cited}. Errors: {len(errors)}.")
    for e in errors[:20]:
        print(e)
    return not errors


def main():
    header, authors, tail = load_baseline()
    dropped = []
    for book in BOOKS:
        author, gone = load_book(*book)
        authors.append(author)
        dropped += gone
    ids = [r[0] for a in authors for r in a["rows"]]
    assert len(ids) == len(set(ids))
    write_index(header, authors, tail)
    write_tsv(authors)
    print(f"Inputs: {len(ids)} positions, {len(SPLITS)} splits, {len(dropped)} account rows left out.")
    return 0 if check(authors) else 1


if __name__ == "__main__":
    sys.exit(main())

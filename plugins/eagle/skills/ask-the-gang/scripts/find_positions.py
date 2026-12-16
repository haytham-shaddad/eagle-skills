import argparse
import sys
import unicodedata
from pathlib import Path

REFS = Path(__file__).resolve().parents[1] / "references"
ASPECTS = ("Type", "Functions", "Names")
CAP = 25_000
LIST_BYTES = 1_500


def load_positions():
    lines = (REFS / "positions.tsv").read_text(encoding="utf-8").splitlines()
    merged = {}
    for line in lines[1:]:
        pid, author, aspect, position, source = line.split("\t")
        row = merged.setdefault(pid, {"id": pid, "author": author, "aspects": [],
                                      "position": position, "source": source})
        row["aspects"].append(aspect)
    return list(merged.values())


def plain(name):
    text = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    return " ".join(text.replace(".", " ").lower().split())


def author_keys():
    text = (REFS / "index.md").read_text(encoding="utf-8")
    table = text.split("\n## Authors\n", 1)[1].split("\n## ", 1)[0]
    keys = {}
    for line in table.splitlines()[3:]:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 2:
            continue
        fulls = [plain(f) for f in cells[1].split(",")]
        names = keys.setdefault(cells[0], {plain(cells[0]), " and ".join(fulls)})
        for full in fulls:
            words = full.split()
            names.update({full, words[-1], f"{words[0]} {words[-1]}"})
    return keys


def pick_authors(order, wanted):
    if not wanted:
        return order, []
    keys = author_keys()
    chosen, unknown = [], []
    for value in split_list(wanted):
        hits = [a for a in order if plain(value) in keys.get(a, ())]
        chosen += [a for a in hits if a not in chosen]
        if not hits:
            unknown.append(value)
    return [a for a in order if a in chosen], unknown


def split_list(value):
    return [v.strip() for v in value.split(",") if v.strip()] if value else []


def short(text):
    head = text.split(" Quotes:", 1)[0]
    return head if head == text else head + " [...]"


def size(text):
    return len(text.encode("utf-8"))


def bounded(items, limit=LIST_BYTES):
    shown = []
    for item in items:
        if shown and size(", ".join(shown + [item])) + 20 > limit:
            return ", ".join(shown) + f", and {len(items) - len(shown)} more"
        shown.append(item)
    return ", ".join(shown)


def table(header, lines):
    return [header, "|---" * (header.count("|") - 1) + "|"] + lines


def search(positions, terms, aspect, authors, cap):
    terms_l = [t.lower() for t in terms]
    hits = {a: [] for a in authors}
    for p in positions:
        if p["author"] in hits and (not aspect or aspect in p["aspects"]):
            if any(t in p["position"].lower() for t in terms_l):
                hits[p["author"]].append(p)
    matched = sum(1 for a in authors if hits[a])
    total = sum(len(v) for v in hits.values())
    where = f"Aspect: {aspect}" if aspect else "Aspects: all, each position labelled"
    lead = f"Terms: {', '.join(terms)}. {where}. {total} positions from {matched} of {len(authors)} authors."
    body = []
    for a in authors:
        if not hits[a]:
            body.append(f"| {a} | | | no match |")
        body += [f"| {a} | {p['id']} | {', '.join(p['aspects'])} | {short(p['position'])} |" for p in hits[a]]
    out = "\n".join([lead + " Text is shortened; --ids prints it and the source in full.", ""]
                    + table("| Author | Id | Aspects | Position |", body)) + "\n"
    if size(out) <= cap:
        return out
    found = [p for v in hits.values() for p in v]
    per_term = [f"{t} {sum(t.lower() in p['position'].lower() for p in found)}" for t in terms]
    return (f"{lead} The output would be {size(out) + CAP - cap:,} bytes, over the {CAP:,}-byte cap, "
            "so the table is not printed.\n"
            f"Positions per author: {', '.join(f'{a} {len(hits[a])}' for a in authors)}.\n"
            f"Positions per term: {bounded(per_term)}.\n"
            "Narrow the search: use fewer or more specific terms, or add --author. "
            "--aspect also narrows it, but it drops the positions filed under the other aspects.\n")


def by_ids(positions, ids):
    wanted = list(dict.fromkeys(i.upper() for i in ids))
    found = {p["id"]: p for p in positions if p["id"] in wanted}
    missing = [i for i in wanted if i not in found]
    lines = table("| Author | Id | Aspects | Position | Source |", [])
    notes = []
    if missing:
        notes.append(f"Not found: {bounded(missing)}.")
    reserve = size("\n".join(notes)) + LIST_BYTES + 200
    used, left = size("\n".join(lines)) + 1, []
    for p in positions:
        if p["id"] not in wanted:
            continue
        line = f"| {p['author']} | {p['id']} | {', '.join(p['aspects'])} | {p['position']} | {p['source']} |"
        if left or used + size(line) + 1 + reserve > CAP:
            left.append(p["id"])
        else:
            lines.append(line)
            used += size(line) + 1
    if left:
        notes.insert(0, f"Not printed, over the {CAP:,}-byte cap: {bounded(left)}. Ask for them in another call.")
    return "\n".join(lines + ([""] + notes if notes else [])) + "\n"


def main(argv):
    p = argparse.ArgumentParser(
        description="Print ask-the-gang positions from references/positions.tsv as a Markdown table. "
                    f"Reads one file and writes nothing. Output stays within {CAP:,} bytes of UTF-8.")
    p.add_argument("--terms", help="comma-separated words; prints the positions whose text holds any of "
                                   "them, case-insensitive, across all aspects, shortened, grouped by author")
    p.add_argument("--aspect", choices=ASPECTS, help="keep only positions filed under this aspect")
    p.add_argument("--author", help="comma-separated short names, full names, or surnames")
    p.add_argument("--ids", help="comma-separated ids, printed in full with their source; "
                                 "--terms, --aspect, and --author are ignored")
    args = p.parse_args(argv)
    if not args.terms and not args.ids:
        p.error("give --terms or --ids")
    sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    positions = load_positions()
    if args.ids:
        sys.stdout.write(by_ids(positions, split_list(args.ids)))
        return 0
    order = list(dict.fromkeys(p["author"] for p in positions))
    authors, unknown = pick_authors(order, args.author)
    notice = (f"No positions in the file for: {bounded(unknown)}. Authors in the file: {', '.join(order)}.\n"
              if unknown else "")
    sys.stdout.write(notice)
    if authors:
        sys.stdout.write(search(positions, split_list(args.terms), args.aspect, authors, CAP - size(notice)))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

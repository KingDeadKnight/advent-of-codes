"""Crée le dossier du jour :  python aoc.py        (jour courant)
                            python aoc.py 3      (jour 3)
                            python aoc.py 3 -y 2025
"""
import argparse
from datetime import datetime
from pathlib import Path

TEMPLATE = '''\
# https://adventofcode.com/{year}/day/{day}
from pathlib import Path


def part1(data: str):
    lines = data.splitlines()
    return None


def part2(data: str):
    lines = data.splitlines()
    return None


if __name__ == "__main__":
    here = Path(__file__).parent
    for name in ("example.txt", "input.txt"):
        data = (here / name).read_text().strip("\\n")
        if data:
            print(f"{{name:12}} partie 1 : {{part1(data)}}   partie 2 : {{part2(data)}}")
'''

now = datetime.now()
parser = argparse.ArgumentParser()
parser.add_argument("day", type=int, nargs="?", default=now.day)
parser.add_argument("-y", "--year", type=int, default=now.year)
args = parser.parse_args()

folder = Path(__file__).parent / str(args.year) / f"day{args.day:02d}"
folder.mkdir(parents=True, exist_ok=True)
for name in ("example.txt", "input.txt"):
    (folder / name).touch()
solution = folder / "solution.py"
if not solution.exists():
    solution.write_text(TEMPLATE.format(year=args.year, day=args.day))
print(f"{solution}\nhttps://adventofcode.com/{args.year}/day/{args.day}")

# https://adventofcode.com/2026/day/1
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
        data = (here / name).read_text().strip("\n")
        if data:
            print(f"{name:12} partie 1 : {part1(data)}   partie 2 : {part2(data)}")

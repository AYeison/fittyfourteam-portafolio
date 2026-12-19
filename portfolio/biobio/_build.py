from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "shared"))
from build import build_site

if __name__ == "__main__":
    build_site("biobio")

import json
import re
from typing import Dict, List

RIASEC_MARKERS = {
    "Realistic": "// Realistic (R)",
    "Investigative": "// Investigative (I)",
    "Artistic": "// Artistic (A)",
    "Social": "// Social (S)",
    "Enterprising": "// Enterprising (E)",
    "Conventional": "// Conventional (C)",
}

CATEGORY_HEADER_RE = re.compile(r"===\s*([^=]+?)\s*===")

def load_knowledge_base(path: str) -> str:
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def parse_categories_flat(content: str) -> List[Dict]:
    categories: List[Dict] = []

    riasec_positions = {}
    for code, marker in RIASEC_MARKERS.items():
        pos = content.find(marker)
        if pos != -1:
            riasec_positions[code] = pos

    sorted_codes = sorted(riasec_positions.items(), key=lambda x: x[1])

    for i, (_code, start_pos) in enumerate(sorted_codes):
        end_pos = sorted_codes[i + 1][1] if i + 1 < len(sorted_codes) else len(content)

        section_content = content[start_pos:end_pos]
        marker = content[start_pos: start_pos + 50]
        for m in RIASEC_MARKERS.values():
            if m in marker:
                section_content = section_content.replace(m, "", 1).strip()
                break

        headers = list(CATEGORY_HEADER_RE.finditer(section_content))
        for j, match in enumerate(headers):
            cat_start = match.end()
            cat_end = headers[j + 1].start() if j + 1 < len(headers) else len(section_content)
            cat_blob = section_content[cat_start:cat_end].strip()

            if not cat_blob:
                continue

            parsed = json.loads(cat_blob)
            categories.append(parsed)

    return categories
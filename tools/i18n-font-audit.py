#!/usr/bin/env python3
"""Audit local font files and key-script glyph coverage for Fé Survivor.

Run from any directory: python3 tools/i18n-font-audit.py
Requires fontTools for cmap inspection; without it, verifies asset paths only.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "fonts"
REQUIRED = {
    "Inter/Inter-VariableFont_opsz,wght.ttf": "Latin Extended and Cyrillic fallback",
    "Press_Start_2P/PressStart2P-Regular.ttf": "pixel headings",
    "Pixelify_Sans/PixelifySans-VariableFont_wght.ttf": "pixel body",
    "Noto_Sans_SC/NotoSansSC-VariableFont_wght.ttf": "Simplified Chinese",
    "Noto_Sans_TC/NotoSansTC-VariableFont_wght.ttf": "Traditional Chinese",
    "Noto_Sans_KR/NotoSansKR-VariableFont_wght.ttf": "Korean Hangul",
    "Noto_Sans_JP/NotoSansJP-VariableFont_wght.ttf": "Japanese kana and kanji",
    "DotGothic16/DotGothic16-Regular.ttf": "Japanese pixel-style fallback",
}
TESTS = {
    "Inter/Inter-VariableFont_opsz,wght.ttf": "ȘȚĂÂÎ șțăâî АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ абвгдеёжзийклмнопрстуфхцчшщъыьэюя ҐЄІЇґєії",
    "Noto_Sans_SC/NotoSansSC-VariableFont_wght.ttf": "简体中文测试",
    "Noto_Sans_TC/NotoSansTC-VariableFont_wght.ttf": "繁體中文測試",
    "Noto_Sans_KR/NotoSansKR-VariableFont_wght.ttf": "한글 테스트",
    "Noto_Sans_JP/NotoSansJP-VariableFont_wght.ttf": "日本語の表示確認",
    "DotGothic16/DotGothic16-Regular.ttf": "日本語の表示確認",
}

errors = []
for rel, purpose in REQUIRED.items():
    path = FONTS / rel
    if path.is_file() and path.stat().st_size > 0:
        print(f"PASS arquivo: {rel} ({path.stat().st_size:,} bytes) — {purpose}")
    else:
        errors.append(f"arquivo ausente/vazio: {rel}")

try:
    from fontTools.ttLib import TTFont
except Exception:
    print("INFO fontTools ausente: cobertura de glifos não foi inspecionada.")
else:
    for rel, sample in TESTS.items():
        path = FONTS / rel
        if not path.is_file():
            continue
        font = TTFont(str(path), lazy=True)
        cmap = set().union(*(set(table.cmap) for table in font["cmap"].tables))
        missing = sorted({ord(ch) for ch in sample if not ch.isspace()} - cmap)
        if missing:
            chars = " ".join(f"U+{cp:04X} ({chr(cp)})" for cp in missing)
            errors.append(f"{rel}: glifos ausentes no conjunto de teste: {chars}")
            print(f"FAIL glifos: {rel}: {chars}")
        else:
            print(f"PASS glifos: {rel}: conjunto de teste completo")
        font.close()

    for rel in ("Press_Start_2P/PressStart2P-Regular.ttf", "Pixelify_Sans/PixelifySans-VariableFont_wght.ttf"):
        path = FONTS / rel
        if not path.is_file():
            continue
        font = TTFont(str(path), lazy=True)
        cmap = set().union(*(set(table.cmap) for table in font["cmap"].tables))
        sample = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ абвгдеёжзийклмнопрстуфхцчшщъыьэюя ҐЄІЇґєії"
        missing = sorted({ord(ch) for ch in sample if not ch.isspace()} - cmap)
        if missing:
            print(f"INFO fallback necessário em {rel}: " + " ".join(chr(cp) for cp in missing))
        else:
            print(f"PASS cobertura cirílica decorativa: {rel}")
        font.close()

css = (FONTS / "fonts.css").read_text(encoding="utf-8")
for family in ("Noto Sans SC", "Noto Sans TC", "Noto Sans KR", "Noto Sans JP", "Inter"):
    if f"font-family: '{family}'" not in css:
        errors.append(f"fonts.css não declara @font-face para {family}")
    else:
        print(f"PASS @font-face: {family}")

if errors:
    print("\nAUDITORIA DE FONTES REPROVADA")
    for error in errors:
        print(" - " + error)
    raise SystemExit(1)
print("\nAUDITORIA DE FONTES APROVADA")

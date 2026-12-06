# Verifica que cada mp3 de guia-tts diga el texto de su entrada del
# manifiesto (transcripción con faster-whisper, modelo small, es).
# Uso: ~/workspace/whisper-venv/bin/python scripts/check-fixed-tts-audio.py
import json, re, sys
from pathlib import Path

from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "scripts" / "fixed-tts-texts.json").read_text())
OUT = ROOT / "client" / "public" / "guia-tts"

expected = {}
for e in MANIFEST["exercises"]:
    expected[e["file"]] = e["text"]
for g in MANIFEST["greeting"]:
    expected[g["file"]] = g["text"]

def norm(s):
    import unicodedata
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = re.sub(r"[^\w\s]", " ", s)
    words = re.sub(r"\s+", " ", s).strip().split()
    # Whisper escribe los números como palabras ("un minuto", "noventa
    # grados"); el manifiesto los trae como dígitos. Se normalizan igual
    # en ambos lados para que la comparación sea justa.
    NUM = {"un": "1", "uno": "1", "una": "1", "dos": "2", "tres": "3",
           "cuatro": "4", "cinco": "5", "seis": "6", "siete": "7",
           "ocho": "8", "nueve": "9", "diez": "10", "veinte": "20",
           "treinta": "30", "noventa": "90", "cien": "100", "ciento": "100"}
    return " ".join(NUM.get(w, w) for w in words)

model = WhisperModel("small", device="cpu", compute_type="int8")
bad = 0
checked = 0
only = set(sys.argv[1:])
for f in sorted(OUT.glob("*.mp3")):
    if only and f.name not in only:
        continue
    if f.name not in expected:
        print(f"EXTRA (sin entrada en manifiesto): {f.name}")
        continue
    segs, _ = model.transcribe(str(f), language="es")
    heard = " ".join(s.text for s in segs).strip()
    exp, got = norm(expected[f.name]), norm(heard)
    checked += 1
    # Comparación por palabras: el texto esperado debe estar casi
    # completo en lo escuchado (Whisper puede variar puntuación y
    # alguna palabra suelta).
    exp_words, got_words = exp.split(), got.split()
    missing = [w for w in exp_words if w not in got_words]
    ratio = 1 - len(missing) / max(1, len(exp_words))
    status = "OK " if ratio >= 0.97 else "MAL"
    if ratio < 0.97:
        bad += 1
    print(f"{status} {f.name} ({ratio:.0%} palabras): faltan {missing[:8]}")
    if ratio < 0.97:
        print(f"    esperado: {expected[f.name][:160]}")
        print(f"    escuchado: {heard[:160]}")
print(f"\n{checked} verificados, {bad} con diferencias.")
sys.exit(1 if bad else 0)

#!/usr/bin/env python3
"""Importa los datos de app.db (SQLite) a Neon Postgres por el Data API
HTTPS (/sql), sin conexión directa pg (puerto 5432 bloqueado en esta VM).

Espejo de scripts/import-from-sqlite.ts:
- password_hash/salt se copian tal cual; sesiones, membresías y códigos
  se conservan (nadie pierde días pagados ni su marca gratis).
- Las columnas de tiempo en SQLite son epoch-ms (o null) y en Postgres
  timestamptz: se convierten a ISO al insertar.
- De una sola corrida sobre tablas vacías: si una tabla destino ya tiene
  filas, se detiene para no duplicar.

Uso:
  SQLITE_PATH=.import/app-fresh.db node ~/workspace/tools/run-with-env.mjs \
    .env.local python3 scripts/import-from-sqlite-dataapi.py
"""
import json
import os
import sqlite3
import sys
import urllib.request
from datetime import datetime, timezone
from urllib.parse import urlparse

TABLES = [
    ("accounts", ["created_at"]),
    ("sessions", ["created_at"]),
    (
        "memberships",
        ["payment_reported_at", "active_until", "code_expires_at", "code_sent_at", "updated_at"],
    ),
    (
        "access_codes",
        [
            "code_expires_at", "code_sent_at", "trial_started_at", "trial_ends_at",
            "payment_reported_at", "active_until", "ingreso_code_expires_at",
            "ingreso_code_sent_at", "pay_code_expires_at", "pay_code_sent_at",
            "created_at", "updated_at",
        ],
    ),
    ("profiles", ["updated_at"]),
    ("evaluations", ["created_at"]),
    ("food_logs", ["created_at"]),
    ("suggestions", ["created_at", "reviewed_at"]),
    ("workout_logs", ["created_at"]),
]


def load_conn_str() -> str:
    conn = os.environ.get("DATABASE_URL_UNPOOLED") or os.environ.get("DATABASE_URL")
    if not conn:
        raise SystemExit("Falta DATABASE_URL (o DATABASE_URL_UNPOOLED).")
    return conn


class DataApi:
    def __init__(self, conn_str: str):
        self.conn_str = conn_str
        u = urlparse(conn_str)
        self.endpoint = f"https://{u.hostname}/sql"

    def sql(self, query: str, params=None):
        body = {"query": query}
        if params is not None:
            body["params"] = params
        req = urllib.request.Request(
            self.endpoint,
            data=json.dumps(body).encode(),
            headers={
                "Content-Type": "application/json",
                "Neon-Connection-String": self.conn_str,
                "Neon-Raw-Text-Output": "true",
                "Neon-Array-Mode": "true",
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=60) as res:
            return json.loads(res.read().decode())

    def count(self, table: str) -> int:
        r = self.sql(f'SELECT COUNT(*)::int AS n FROM "{table}"')
        return int(r["rows"][0][0])


def to_pg_value(value, is_time: bool):
    if value is None:
        return None
    if is_time:
        return datetime.fromtimestamp(int(value) / 1000, tz=timezone.utc).isoformat()
    return value


def main() -> int:
    sqlite_path = os.environ.get("SQLITE_PATH")
    if not sqlite_path:
        raise SystemExit("Falta SQLITE_PATH (ruta al app.db).")
    api = DataApi(load_conn_str())
    src = sqlite3.connect(f"file:{sqlite_path}?mode=ro", uri=True)
    src.row_factory = sqlite3.Row

    for name, time_cols in TABLES:
        exists = src.execute(
            "SELECT name FROM sqlite_master WHERE type='table' AND name=?", (name,)
        ).fetchone()
        if not exists:
            print(f"{name}: no existe en el origen (se salta)")
            continue
        existing = api.count(name)
        if existing > 0:
            print(f"ERROR: la tabla destino {name} ya tiene {existing} filas: importación detenida para no duplicar.")
            return 1
        rows = src.execute(f'SELECT * FROM "{name}"').fetchall()
        if not rows:
            print(f"{name}: 0 filas en el origen")
            continue
        cols = [d[0] for d in src.execute(f'SELECT * FROM "{name}" LIMIT 0').description]
        placeholders = ", ".join(f"${i + 1}" for i in range(len(cols)))
        col_list = ", ".join(f'"{c}"' for c in cols)
        for row in rows:
            values = [to_pg_value(row[c], c in time_cols) for c in cols]
            api.sql(f'INSERT INTO "{name}" ({col_list}) VALUES ({placeholders})', values)
        api.sql(
            f"SELECT setval(pg_get_serial_sequence('{name}', 'id'), "
            f"(SELECT COALESCE(MAX(id), 1) FROM \"{name}\"))"
        )
        check = api.count(name)
        print(f"{name}: {len(rows)} filas en origen -> {check} en destino")
        if check != len(rows):
            print(f"ERROR: conteo distinto en {name}: revisa y limpia antes de reintentar.")
            return 1
    print("Importación completa y verificada. Ya puedes poner MIGRATION_MODE=0 y compartir el enlace.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

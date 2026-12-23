#!/usr/bin/env python3
"""Vistas y descargas de Zenodo para recursos-abiertos.html.

Lee los DOI de concepto marcados con data-metricas="…" en la página y guarda
sus cifras (suma de todas las versiones) en assets/metricas.json.
Si una consulta falla, conserva la última cifra buena con su fecha.

Uso: python3 _herramientas/metricas.py
Lo ejecuta cada lunes .github/workflows/metricas.yml.
"""
import datetime
import json
import pathlib
import re
import sys
import time
import urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PAGINA = RAIZ / "recursos-abiertos.html"
SALIDA = RAIZ / "assets" / "metricas.json"
API = "https://zenodo.org/api/records/"
INTENTOS = 3
COLOMBIA = datetime.timezone(datetime.timedelta(hours=-5))


def consultar(concepto):
    """Devuelve (vistas, descargas) o lanza una excepción si la respuesta no sirve."""
    pedido = urllib.request.Request(API + concepto, headers={"User-Agent": "metricas-zenodo/1.0"})
    with urllib.request.urlopen(pedido, timeout=30) as r:
        d = json.load(r)
    if str(d.get("conceptrecid")) != concepto:
        raise ValueError("la respuesta es de otra obra")
    vistas, descargas = d["stats"]["views"], d["stats"]["downloads"]
    if type(vistas) is not int or type(descargas) is not int or vistas <= 0 or descargas < 0:
        raise ValueError(f"cifras no válidas: {vistas}, {descargas}")
    return vistas, descargas


def main():
    conceptos = list(dict.fromkeys(re.findall(r'data-metricas="(\d+)"', PAGINA.read_text(encoding="utf-8"))))
    if not conceptos:
        sys.exit("No hay libros marcados con data-metricas en la página.")
    previas = json.loads(SALIDA.read_text(encoding="utf-8")) if SALIDA.exists() else {}
    hoy = datetime.datetime.now(COLOMBIA).date().isoformat()
    cifras, buenas = {}, 0

    for concepto in conceptos:
        previa = previas.get(concepto)
        for intento in range(1, INTENTOS + 1):
            try:
                vistas, descargas = consultar(concepto)
                # Las cifras son acumuladas: una caída a menos de la mitad es un fallo de Zenodo.
                if previa and (vistas * 2 < previa["vistas"] or descargas * 2 < previa["descargas"]):
                    raise ValueError(f"caída sospechosa: {vistas}, {descargas}")
                cifras[concepto] = {"vistas": vistas, "descargas": descargas, "fecha": hoy}
                buenas += 1
                print(f"{concepto}: {vistas} vistas, {descargas} descargas")
                break
            except Exception as e:
                error = e
                time.sleep(2 * intento)
        else:
            print(f"::warning::{concepto}: {error}. Se conserva la cifra anterior.")
            if previa:
                cifras[concepto] = previa
        time.sleep(1)

    if not buenas:
        sys.exit("Zenodo no respondió para ningún libro; no se cambió nada.")
    SALIDA.write_text(json.dumps(cifras, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()

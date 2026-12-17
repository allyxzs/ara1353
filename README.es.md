<p align="center"><img src="assets/demo.gif" alt="ARA1353 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA1353 logo" width="120"></p>

# ARA 1353 — Explorador de Danza

**Una constelación de ritmos — conexiones y curiosidades entre las danzas que listas.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1353/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1353 conecta danzas que comparten familia, origen o tempo cercano (hasta 10 BPM), las ordena por cuántas conexiones tiene cada una e informa el tempo medio, la danza central y avisos de danzas aisladas. Las curiosidades salen de tus datos: danza más antigua, tempo más rápido, familia más amplia.

- Constelación como héroe: danzas como estrellas, rasgos compartidos como líneas
- Grafo de conexiones con ranking de centro y avisos de aislamiento
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1353 — Explorador de Danza](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. (TypeScript, solo biblioteca estándar)

```bash
./bin/ara1353 demo
./bin/ara1353 explore exemplo/dancas.json
./bin/ara1353 grafico assets/grafico.svg
./bin/ara1353 serve   # http://127.0.0.1:13530
make check
```

## Demo determinista

```text
ARA 1353 — Dance Explorer (demo, 2026-12-17)
- Breakdance   street     USA        115 BPM links=3
- Hip-hop      street     USA        95 BPM links=3
- Samba        latin      Brazil     100 BPM links=3
- Tango        ballroom   Argentina  120 BPM links=3
- Ballet       classical  France     90 BPM links=2
- Flamenco     folk       Spain      120 BPM links=2
- Salsa        latin      Cuba       180 BPM links=2
- Waltz        ballroom   Austria    180 BPM links=2
8 dances · 10 connections · mean 125 BPM · hub Breakdance
oldest Ballet (1661) · fastest Salsa (180 BPM)
```

## Ejemplo de entrada

Datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión. Mira [`exemplo/`](exemplo/)

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | interfaz web trilingüe |
| GET | `/api/health` | `{"ok":true,"agente":"ara1353","porta":13530}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/explore` | analiza tu JSON de entrada |

## Pruebas

```bash
make check
```

Pruebas unitarias/de integración, verificación trilingüe (mismas claves i18n en EN/PT/ES, README enlazados), diff del gráfico determinista y demo en copia limpia.

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin llamadas de red, sin CDN, sin telemetría, sin cuentas. Tu entrada nunca sale de esta máquina.

## Límites honestos

Las conexiones se calculan solo de los rasgos que proporcionas (familia, origen, BPM, desde) — un tempo compartido es una curiosidad, no una afirmación histórica. Fechas y tempos de la demo son referencias aproximadas y ampliamente citadas, no una enciclopedia.

## Licencia

MIT © 2026 allyxzs

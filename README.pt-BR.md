<p align="center"><img src="assets/demo.gif" alt="ARA1353 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA1353 logo" width="120"></p>

# ARA 1353 — Explorador de Dança

**Uma constelação de ritmos — conexões e curiosidades entre as danças que você lista.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1353/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1353 conecta danças que compartilham família, origem ou andamento próximo (até 10 BPM), ordena pela quantidade de conexões de cada uma e reporta andamento médio, a dança central e avisos de danças isoladas. As curiosidades vêm dos seus dados: dança mais antiga, andamento mais rápido, família mais ampla.

- Constelação como herói: danças como estrelas, traços compartilhados como linhas
- Grafo de conexões com ranking de centro e avisos de isolamento
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1353 — Explorador de Dança](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. (TypeScript, só biblioteca padrão)

```bash
./bin/ara1353 demo
./bin/ara1353 explore exemplo/dancas.json
./bin/ara1353 grafico assets/grafico.svg
./bin/ara1353 serve   # http://127.0.0.1:13530
make check
```

## Demo determinística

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

## Exemplo de entrada

Dados fictícios e fixos (data de referência 2026-12-17), totalmente offline. Veja [`exemplo/`](exemplo/)

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | interface web trilíngue |
| GET | `/api/health` | `{"ok":true,"agente":"ara1353","porta":13530}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/explore` | analisa seu JSON de entrada |

## Testes

```bash
make check
```

Testes unitários/de integração, conferência trilíngue (mesmas chaves i18n em EN/PT/ES, READMEs linkados), diff do gráfico determinístico e demo em cópia limpa.

## Privacidade

Roda só em `127.0.0.1`, sem chamadas de rede, sem CDN, sem telemetria, sem contas. Sua entrada nunca sai desta máquina.

## Limites honestos

As conexões são calculadas só dos traços que você fornece (família, origem, BPM, desde) — andamento compartilhado é curiosidade, não afirmação histórica. Datas e andamentos da demo são referências aproximadas e amplamente citadas, não uma enciclopédia.

## Licença

MIT © 2026 allyxzs

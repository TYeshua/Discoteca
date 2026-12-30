(function(){"use strict";var p=`"""Acha as batidas de uma música. Roda no Pyodide, só com NumPy, uma vez por música."""
import numpy as np

SR, N, HOP = 11025, 1024, 256
FPS = SR / HOP
LENTO, RAPIDO, PREFERIDO = 62, 185, 112  # batidas por minuto


def _suave(x, k):
    k = max(1, int(k))
    return np.convolve(x, np.ones(k) / k, "same")


def _espectro(x):
    """Quanto a música 'ataca' e quanto ela soa, quadro a quadro."""
    quadros = 1 + (len(x) - N) // HOP
    janela = np.hanning(N).astype(np.float32)
    f = np.fft.rfftfreq(N, 1 / SR)
    grave = f < 160
    ataque, bumbo, volume = (np.zeros(quadros, np.float32) for _ in range(3))
    # o Pyodide é de 32 bits: sliding_window_view estoura no meio do caminho, as_strided não
    vistas = np.lib.stride_tricks.as_strided(x, (quadros, N), (HOP * x.itemsize, x.itemsize))
    antes = None
    for i in range(0, quadros, 512):
        e = np.abs(np.fft.rfft(vistas[i:i + 512] * janela, axis=1)).astype(np.float32)
        n = len(e)
        volume[i:i + n] = np.sqrt((e ** 2).mean(axis=1))
        nivel = np.log1p(e * 2)
        sobe = np.maximum(np.diff(np.vstack([nivel[:1] if antes is None else antes, nivel]), axis=0), 0)
        ataque[i:i + n] = sobe.mean(axis=1)
        bumbo[i:i + n] = sobe[:, grave].mean(axis=1)
        antes = nivel[-1:]
    return ataque, bumbo, volume


def _realce(a):
    """Tira o fundo e iguala trechos fracos e fortes, para o refrão não mandar no verso."""
    a = np.maximum(a - _suave(a, FPS), 0)
    return a / (np.sqrt(_suave(a ** 2, 6 * FPS)) + 0.15 * a.std() + 1e-9)


def _andamento(ataque):
    """Período em quadros ao longo da música: o melhor caminho entre os andamentos de cada trecho."""
    largura, passo = int(FPS * 9), int(FPS)
    folga = np.pad(ataque, largura // 2)
    centros = np.arange(0, len(ataque), passo)
    t = 1 << int(np.ceil(np.log2(2 * largura)))
    janela = np.hanning(largura)
    ac = np.stack([np.fft.irfft(np.abs(np.fft.rfft(folga[c:c + largura] * janela, t)) ** 2)[: int(FPS * 4.2)] for c in centros])
    ac /= ac[:, :1] + 1e-9
    bpm = np.exp(np.linspace(np.log(LENTO), np.log(RAPIDO), 110))
    lag = 60 * FPS / bpm

    def em(l):
        i = l.astype(int)
        return ac[:, i] * (1 - (l - i)) + ac[:, i + 1] * (l - i)

    nota = em(lag) + 0.5 * em(2 * lag) + 0.25 * em(4 * lag)
    nota = nota * np.exp(-0.5 * (np.log2(bpm / PREFERIDO) / 0.8) ** 2)
    # a música inteira pesa: um trecho confuso segue o andamento dos vizinhos
    nota = nota + 0.6 * nota.mean(axis=0)
    troca = -9 * np.abs(np.log2(bpm[:, None] / bpm[None, :]))
    soma, volta = nota[0].copy(), []
    for linha in nota[1:]:
        c = soma[None, :] + troca
        j = c.argmax(axis=1)
        volta.append(j)
        soma = c[np.arange(len(bpm)), j] + linha
    k = [int(soma.argmax())]
    for j in reversed(volta):
        k.append(int(j[k[-1]]))
    return np.interp(np.arange(len(ataque)), centros, lag[k[::-1]])


def _batidas(ataque, periodo):
    """Programação dinâmica (Ellis, 2007), com o andamento podendo mudar no caminho."""
    quadros = len(ataque)
    soma, volta = ataque.astype(np.float64).copy(), np.full(quadros, -1)
    ultimo = int(periodo[-1])
    for i in range(int(2 * periodo[0]) + 1, quadros):
        p = periodo[i]
        passos = np.arange(max(-i, -int(1.6 * p)), -int(0.6 * p) + 1)
        c = soma[i + passos] - 90 * np.log(-passos / p) ** 2
        j = int(c.argmax())
        soma[i] += c[j]
        volta[i] = i + passos[j]
    b = [int(soma[-ultimo:].argmax()) + quadros - ultimo]
    while volta[b[-1]] >= 0:
        b.append(int(volta[b[-1]]))
    return np.array(b[::-1])


def analisar(x):
    """x: mono, 11025 Hz. Devolve batidas (s), a força de cada uma e o volume da música a cada meio segundo (0 a 1)."""
    x = np.ascontiguousarray(x, dtype=np.float32)
    ataque, bumbo, volume = _espectro(x)
    g = _realce(bumbo)
    a = _realce(ataque) + 0.6 * g
    b = _batidas(a, _andamento(a))
    # violão e chimbal no contratempo enganam; quem marca o tempo é o grave
    meio = (b[:-1] + b[1:]) // 2
    pico = np.maximum(g, np.maximum(np.roll(g, 1), np.roll(g, -1)))
    if pico[b].mean() < 0.8 * pico[meio].mean():
        b = meio
    # só onde há música: nada de piscar no silêncio do começo e do fim
    som = np.flatnonzero(volume > 0.04 * np.percentile(volume, 90))
    b = b[(b >= som[0] - 4) & (b <= som[-1])]
    # a batida cai no pico de ataque mais próximo, com precisão menor que um quadro
    perto = np.stack([a[np.clip(b + d, 0, len(a) - 1)] for d in (-1, 0, 1)])
    curva = perto[0] - 2 * perto[1] + perto[2]
    ajuste = np.where(curva < -1e-6, 0.5 * (perto[0] - perto[2]) / np.where(curva < -1e-6, curva, 1), 0)
    tempos = (b + np.clip(ajuste, -0.5, 0.5)) * HOP / SR + N / 2 / SR
    forca = perto.max(axis=0)
    forca = np.clip(forca / (np.percentile(forca, 80) + 1e-9), 0, 1)
    passo = int(FPS / 2)
    db = 20 * np.log10(_suave(volume, 2 * FPS) + 1e-6)[::passo]
    baixo, alto = np.percentile(db, [12, 92])
    nivel = np.clip((db - baixo) / max(alto - baixo, 5), 0, 1)
    return {"batidas": tempos.astype(np.float32), "forca": forca.astype(np.float32), "nivel": nivel.astype(np.float32),
            "passo": passo * HOP / SR, "bpm": float(60 / np.median(np.diff(tempos)))}
`;const s="https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";let l=null;async function m(){const{loadPyodide:e}=await import(`${s}pyodide.mjs`),a=await e({indexURL:s});return await a.loadPackage("numpy"),a.runPython(p),a}self.onmessage=async e=>{const{id:a,samples:c}=e.data;try{const n=await(l??(l=m()));n.globals.set("entrada",c),n.runPython("saida = analisar(np.asarray(entrada.to_py()))");const o=n.globals.get("saida"),t=u=>{const i=o.get(u),r=i.getBuffer("f32"),f=r.data.slice();return r.release(),i.destroy(),f},d={beats:t("batidas"),strength:t("forca"),level:t("nivel"),step:o.get("passo")};o.destroy(),n.runPython("del entrada, saida"),self.postMessage({id:a,rhythm:d})}catch(n){self.postMessage({id:a,error:n instanceof Error?n.message:String(n)})}}})();

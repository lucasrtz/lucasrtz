// Perfis das bordas (seção transversal), em centímetros.
// x = 0 é a frente da bancada; y = 0 é a face de cima. A bancada segue para x negativo.
export const L = 60; // profundidade da bancada (cm)

function arc(cx, cy, r, a0, a1, n = 18) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

const R = 1.2; // raio do meio boleado / meia cana

export const PERFIS = [
  {
    id: 'slim', nome: 'slim',
    sub: 'borda reta, arestas polidas',
    ideal: 'banheiros, lavabos e projetos modernos',
    pts: [[-L, 0], [-0.15, 0], [0, -0.15], [0, -1.85], [-0.15, -2], [-L, -2]],
    costuras: [],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -2, label: 'espessura\nda pedra' }],
    chamadas: [{ x: -0.07, y: -0.07, label: 'arestas polidas', dy: -2.2, dx: -1.5 }],
  },
  {
    id: 'meia-esquadria', nome: 'meia esquadria',
    sub: 'duas peças unidas a 45°',
    ideal: 'ilhas e áreas gourmet',
    pts: [[-L, 0], [0, 0], [0, -4], [-2, -4], [-2, -2], [-L, -2]],
    costuras: [[[0, 0], [-2, -2]]],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -4, label: '4 cm' }, { t: 'h', y: 0.9, x0: -2, x1: 0, label: '2 cm', acima: true }],
    chamadas: [{ x: -1, y: -1, label: 'corte a 45°', dy: -3.4, dx: -3.2 }],
  },
  {
    id: 'boleado', nome: 'boleado',
    sub: 'borda totalmente arredondada',
    ideal: 'casas com crianças e áreas de muita circulação',
    pts: [[-L, 0], [-1, 0], ...arc(-1, -1, 1, 90, -90), [-L, -2]],
    costuras: [],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -2, label: '2 cm' }],
    chamadas: [{ x: 0, y: -1, label: 'arredondado', dy: -3, dx: -1.2 }],
  },
  {
    id: 'boleado-duplo', nome: 'boleado duplo',
    sub: 'bancada + filete colado por baixo',
    ideal: 'cozinhas e lavatórios clássicos',
    pts: [[-L, 0], [-1, 0], ...arc(-1, -1, 1, 90, -90), ...arc(-1, -3, 1, 90, -90).slice(1), [-5, -4], [-5, -2], [-L, -2]],
    costuras: [[[-5, -2], [-1, -2]]],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -2, label: '2 cm' }, { t: 'v', x: 1.1, y0: -2, y1: -4, label: '2 cm' }],
    chamadas: [{ x: -3.5, y: -2, label: 'filete colado', dy: 4.2, dx: -3.5, abaixo: true }],
  },
  {
    id: 'meio-boleado', nome: 'meio boleado',
    sub: 'arredondado só em cima',
    ideal: 'a cozinha do dia a dia',
    pts: [[-L, 0], [-R, 0], ...arc(-R, -R, R, 90, 0), [0, -2], [-L, -2]],
    costuras: [],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -2, label: '2 cm' }],
    chamadas: [{ x: -0.35, y: -0.35, label: 'arredondado em cima', dy: -2.8, dx: -2.4 }],
  },
  {
    id: 'meia-cana-invertida', nome: 'meia cana\ninvertida',
    sub: 'arredondado só embaixo',
    ideal: 'peças com visual mais leve',
    pts: [[-L, 0], [0, 0], [0, -2 + R], ...arc(-R, -2 + R, R, 0, -90), [-L, -2]],
    costuras: [],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -2, label: '2 cm' }],
    chamadas: [{ x: -0.35, y: -1.65, label: 'arredondado embaixo', dy: 4.4, dx: -2.6, abaixo: true }],
  },
  {
    id: 'saarinen', nome: 'saarinen',
    sub: 'rampa por baixo',
    ideal: 'bancadas e mesas de design',
    pts: [[-L, 0], [0, 0], [0, -0.5], [-5, -2], [-L, -2]],
    costuras: [],
    cotas: [{ t: 'v', x: 1.1, y0: 0, y1: -0.5, label: '0,5 cm' }, { t: 'v', x: 1.1, y0: -0.5, y1: -2, label: '1,5 cm' },
            { t: 'v', x: -8, y0: 0, y1: -2, label: '2 cm', esquerda: true }],
    chamadas: [{ x: -2.5, y: -1.25, label: 'rampa por baixo', dy: 4.6, dx: -2.5, abaixo: true }],
  },
];

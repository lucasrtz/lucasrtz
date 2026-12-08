// Roteiro do vídeo "Como projetar uma cozinha que funciona" (Arti'z Gran).
// Tempos em segundos. Palavras entre *asteriscos* ficam destacadas na legenda.
// cam: l = ponto para onde a câmera olha, w = largura visível (m), az/el = ângulos (graus).
// Cozinha: bancada ao longo de x, frente em z = 0,02, tampo a 0,93 m.

export const CENAS = [
  { // 0 abertura
    t0: 0, t1: 4.2, cam: { l: [-0.4, 1.3, 0.2], w: 4.3, az: 25, el: 28 },
    titulo: 'Como projetar\numa cozinha que\n*funciona* de verdade?',
  },
  { // 1
    t0: 4.2, t1: 10, cam: { l: [-0.3, 0.95, 0], w: 3.6, az: 20, el: 25 },
    tags: [{ t: 4.3, txt: 'uma bancada linda' }],
    legs: [[4.3, 6.32, 'Você compra uma *bancada* linda.', 6.02], [6.32, 9.92, '*Cuba* de um lado, *cooktop* do outro.', 8.24]],
    etiq: [{ txt: 'CUBA', cls: 'tag', at: [-0.85, 1.25, -0.3], t0: 7.1, t1: 10 },
           { txt: 'COOKTOP', cls: 'tag', at: [0.6, 1.2, -0.3], t0: 8.3, t1: 10 }],
  },
  { // 2
    t0: 10, t1: 15, cam: { l: [-0.75, 0.7, 0.05], w: 2.1, az: 58, el: 30 },
    tags: [{ t: 10.1, tipo: 'MAS', txt: 'a torneira pinga' }],
    legs: [[10.1, 11.88, 'Mas a torneira *pinga*…', 11.83], [11.83, 14.09, 'na *bancada*, no *armário*…', 13.81], [14.09, 14.92, 'no *chão*!', 14.85]],
    etiq: [{ txt: 'bancada', cls: 'x', at: [-0.45, 1.0, 0.05], t0: 11.8, t1: 15 },
           { txt: 'chão', cls: 'x', at: [-0.4, 0.08, 0.35], t0: 13.4, t1: 15 }],
  },
  { // 3
    t0: 15, t1: 21, cam: { l: [-0.95, 0.9, -0.15], w: 1.6, az: 15, el: 52 },
    tags: [{ t: 15.1, tipo: 'ENTÃO', txt: 'rebaixo italiano' }],
    legs: [[15.1, 17.01, 'Então você faz um *rebaixo* *italiano*', 16.96], [16.96, 18.16, 'em volta da *cuba*.', 17.89], [18.16, 20.92, 'Agora a *água* fica na *pedra*.', 19.72]],
    etiq: [{ txt: 'rebaixo italiano', cls: 'med', at: [-0.85, 1.0, 0.0], t0: 16.6, t1: 21 },
           { txt: 'água na pedra ✓', cls: 'ok', at: [-0.4, 1.02, -0.1], t0: 19.2, t1: 21 }],
    nota: 'profundidade do rebaixo exagerada para visualização',
  },
  { // 4
    t0: 21, t1: 25, cam: { l: [0.45, 0.4, 0.05], w: 1.9, az: 62, el: 14 },
    tags: [{ t: 21.1, tipo: 'MAS', txt: 'o pé bate' }],
    legs: [[21.1, 23.06, 'Mas você vai lavar a *louça*…', 22.74], [23.06, 24.92, 'e o *pé* *bate* no armário.', 24.67]],
    etiq: [{ txt: 'TOC!', cls: 'pop', at: [0.3, 0.35, 0.15], t0: 23.8, t1: 24.95 }],
  },
  { // 5
    t0: 25, t1: 31, cam: { l: [0.45, 0.4, 0.05], w: 1.9, az: 62, el: 14 },
    tags: [{ t: 25.1, tipo: 'ENTÃO', txt: 'recua o rodapé' }],
    legs: [[25.1, 27.02, 'Então você *recua* o *rodapé*:', 26.71], [27.02, 28.47, '*10* *cm* de altura,', 28.33], [28.47, 29.61, '*7* de fundo.', 29.34], [29.61, 30.92, 'Agora o *pé* *encaixa*.', 30.83]],
    etiq: [{ txt: '10 cm', cls: 'med', at: [0.98, 0.05, 0.0], t0: 26.9, t1: 31 },
           { txt: '7 cm', cls: 'med', at: [0.85, 0.2, -0.06], t0: 28.0, t1: 31 },
           { txt: 'encaixa ✓', cls: 'ok', at: [0.3, 0.22, 0.25], t0: 29.7, t1: 31 }],
    cotas: [{ a: [0.88, 0.0, -0.09], b: [0.88, 0.1, -0.09], t0: 26.8 }, { a: [0.88, 0.105, -0.02], b: [0.88, 0.105, -0.09], t0: 27.95 }],
    nota: 'medida usual · ajuste conforme o projeto',
  },
  { // 6
    t0: 31, t1: 41, cam: { l: [-0.8, 0.85, 0.2], w: 4.4, az: 15, el: 45 },
    tags: [{ t: 31.1, tipo: 'AGORA', txt: 'você cozinha' }, { t: 37.3, tipo: 'MAS', txt: 'vai e volta' }],
    legs: [[31.05, 32.64, 'Agora você *cozinha*!', 32.39], [32.64, 34.41, 'Pega o *tomate*, corre pra *cuba*,', 34.36], [34.36, 35.61, 'começa a *cortar*…', 35.29], [35.61, 37.33, 'a *cebola*!', 36.46], [37.33, 38.8, 'Volta pra *geladeira*.', 38.47], [38.8, 41.01, 'Vai e *volta*, o dia *todo*.', 40.96]],
    etiq: [{ txt: 'A CEBOLA!', cls: 'pop', at: [-0.15, 2.05, 0.4], t0: 35.65, t1: 37.0 }],
  },
  { // 7
    t0: 41, t1: 51, cam: { l: [-0.8, 1.15, 0.1], w: 4.0, az: 12, el: 28 },
    tags: [{ t: 41.1, tipo: 'ENTÃO', txt: 'siga a ordem' }],
    legs: [[41.1, 42.69, 'Então você segue a *ordem*:', 42.44], [42.69, 43.39, '*Pegar*.', 43.12], [43.39, 44.21, '*Lavar*.', 43.95], [44.21, 44.96, '*Cortar*.', 44.71], [44.96, 45.96, 'E *cozinhar*.', 45.64], [45.96, 47.97, 'E deixa pelo menos *90* *cm*', 47.92], [47.92, 50.92, 'entre a *cuba* e o *cooktop*.', 49.53]],
    etiq: [{ txt: 'PEGAR', cls: 'tag', at: [-2.25, 2.05, 0.05], t0: 42.7, t1: 51 },
           { txt: 'LAVAR', cls: 'tag', at: [-0.85, 1.2, -0.25], t0: 43.4, t1: 51 },
           { txt: 'CORTAR', cls: 'tag', at: [-0.15, 1.2, -0.25], t0: 44.2, t1: 51 },
           { txt: 'COZINHAR', cls: 'tag', at: [0.6, 1.2, -0.25], t0: 45.0, t1: 51 },
           { txt: '90 cm', cls: 'med', at: [-0.15, 0.98, 0.08], t0: 46.4, t1: 51 }],
    cotas: [{ a: [-0.6, 0.945, 0.06], b: [0.3, 0.945, 0.06], t0: 46.1 }],
    nota: 'bancada livre recomendada entre a cuba e o cooktop',
  },
  { // 8
    t0: 51, t1: 55, cam: { l: [0.7, 0.7, 0.1], w: 2.2, az: 40, el: 25 },
    tags: [{ t: 51.1, tipo: 'MAS', txt: 'cooktop na ponta' }],
    legs: [[51.1, 53.34, 'Mas o *cooktop* fica na *ponta*…', 53.07], [53.34, 54.97, 'e você *esbarra* na *panela*!', 54.92]],
    etiq: [{ txt: 'CLANG!', cls: 'pop', at: [1.05, 1.2, 0.35], t0: 53.8, t1: 54.95 }],
  },
  { // 9
    t0: 55, t1: 60, cam: { l: [0.85, 0.8, 0.0], w: 2.2, az: 68, el: 25 },
    tags: [{ t: 55.1, tipo: 'ENTÃO', txt: 'espaço do lado' }],
    legs: [[55.1, 56.69, 'Então você deixa *30* *cm*', 56.64], [56.64, 59.92, 'de bancada do *lado*.', 57.92]],
    etiq: [{ txt: '30 cm', cls: 'med', at: [1.075, 0.99, 0.08], t0: 56.9, t1: 60 }],
    cotas: [{ a: [0.9, 0.945, 0.06], b: [1.25, 0.945, 0.06], t0: 56.7 }],
    nota: 'medida mínima usual ao lado do cooktop',
  },
  { // 10
    t0: 60, t1: 64, cam: { l: [0.0, 1.1, -0.5], w: 2.4, az: 12, el: 18 },
    tags: [{ t: 60.1, tipo: 'MAS', txt: 'gordura e água' }],
    legs: [[60.1, 62.04, 'Mas a *gordura* suja a *parede*,', 61.9], [62.04, 63.92, 'e a *água* escorre pra *trás*.', 63.63]],
    etiq: [{ txt: 'parede', cls: 'x', at: [0.62, 1.42, -0.6], t0: 60.9, t1: 64 },
           { txt: 'atrás da bancada', cls: 'x', at: [-0.85, 1.12, -0.58], t0: 62.2, t1: 64 }],
  },
  { // 11
    t0: 64, t1: 70, cam: { l: [0.0, 1.1, -0.5], w: 2.4, az: 12, el: 18 },
    tags: [{ t: 64.1, tipo: 'ENTÃO', txt: 'frontão e revestimento' }],
    legs: [[64.1, 67.19, 'Então você coloca um *frontão* de *10* *cm* na cuba,', 67.0], [67.19, 69.92, 'e reveste de *pedra* até a *coifa*.', 69.18]],
    etiq: [{ txt: '10 cm', cls: 'med', at: [-0.4, 1.06, -0.56], t0: 65.8, t1: 70 },
           { txt: 'pedra até a coifa', cls: 'med', at: [0.6, 1.3, -0.55], t0: 68.2, t1: 70 }],
  },
  { // 12
    t0: 70, t1: 73.5, cam: { l: [-0.2, 0.95, -0.2], w: 1.7, az: 25, el: 40 },
    tags: [{ t: 70.1, tipo: 'MAS', txt: 'a própria sombra' }],
    legs: [[70.1, 71.48, 'Mas à *noite*…', 70.94], [71.48, 73.42, 'você corta na própria *sombra*.', 73.07]],
    etiq: [{ txt: 'sombra', cls: 'x', at: [-0.15, 0.96, -0.12], t0: 71.7, t1: 73.5 }],
  },
  { // 13
    t0: 73.5, t1: 78, cam: { l: [-0.25, 1.15, -0.3], w: 1.8, az: -35, el: 6 },
    tags: [{ t: 73.6, tipo: 'ENTÃO', txt: 'LED embaixo do armário' }],
    legs: [[73.6, 75.48, 'Então você esconde uma fita de *LED*', 75.43], [75.43, 77.92, 'embaixo do armário, perto da *borda*.', 77.31]],
    etiq: [{ txt: 'LED', cls: 'med', at: [-0.15, 1.42, -0.29], t0: 75.0, t1: 78 }],
  },
  { // 14
    t0: 78, t1: 81.5, cam: { l: [-0.15, 1.25, -0.2], w: 1.9, az: 50, el: 10 },
    tags: [{ t: 78.1, tipo: 'MAS', txt: 'a cabeça bate' }],
    legs: [[78.1, 81.42, 'Mas a *cabeça* bate no *armário*.', 80.0]],
    etiq: [{ txt: 'TOC!', cls: 'pop', at: [-0.05, 1.65, 0.05], t0: 79.3, t1: 81.3 }],
  },
  { // 15
    t0: 81.5, t1: 86, cam: { l: [-0.15, 1.25, -0.2], w: 1.9, az: 50, el: 10 },
    tags: [{ t: 81.6, tipo: 'ENTÃO', txt: 'aéreo mais alto' }],
    legs: [[81.55, 83.13, 'Então você sobe o *aéreo*', 83.08], [83.08, 85.16, 'pra uns *60* *cm* da bancada.', 84.81], [85.16, 86.01, '*Perfeito*!', 85.96]],
    etiq: [{ txt: '60 cm', cls: 'med', at: [0.12, 1.23, -0.27], t0: 83.2, t1: 86 }],
    cotas: [{ a: [0.12, 0.93, -0.27], b: [0.12, 1.53, -0.27], t0: 83.0 }],
    nota: 'altura usual entre bancada e armário aéreo',
  },
  { // 16
    t0: 86, t1: 89.5, cam: { l: [-0.2, 0.85, 0.7], w: 3.8, az: 10, el: 20 },
    tags: [{ t: 86.1, tipo: 'MAS', txt: 'onde sentar?' }],
    legs: [[86.1, 89.42, 'Mas não tem onde *sentar* pra *comer*.', 87.77]],
    etiq: [{ txt: '?', cls: 'pop', at: [0.2, 2.0, 1.4], t0: 87.0, t1: 89.5 }],
  },
  { // 17
    t0: 89.5, t1: 97, cam: { l: [-0.2, 0.85, 1.2], w: 4.0, az: 14, el: 30 },
    tags: [{ t: 89.6, tipo: 'ENTÃO', txt: 'uma ilha' }],
    legs: [[89.6, 91.18, 'Então você faz uma *ilha*:', 90.97], [91.18, 93.22, '*110* *cm* pra *circular*,', 93.05], [93.22, 96.92, 'e *60* *cm* por *pessoa* sentada.', 95.47]],
    etiq: [{ txt: '110 cm', cls: 'med', at: [-1.3, 0.1, 0.56], t0: 91.5, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [-0.55, 1.62, 2.3], t0: 94.6, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [0.0, 1.62, 2.3], t0: 94.9, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [0.55, 1.62, 2.3], t0: 95.2, t1: 97 }],
    cotas: [{ a: [-1.0, 0.02, 0.02], b: [-1.0, 0.02, 1.1], t0: 91.3 }],
    nota: 'medidas usuais · ajuste conforme o projeto',
  },
  { // 18
    t0: 97, t1: 102.7, cam: { l: [-0.5, 0.8, 0.7], w: 5.0, az: 20, el: 28 },
    tags: [{ t: 97.1, txt: 'uma cozinha que funciona' }],
    legs: [[97.05, 100.16, '*Pegar*. *Lavar*. *Cortar*. *Cozinhar*.', 99.86], [100.16, 102.63, 'Agora sim, uma cozinha que *funciona*.', 102.58]],
    etiq: [{ txt: 'PEGAR', cls: 'tag', at: [-2.25, 2.05, 0.05], t0: 97.05, t1: 102.7 },
           { txt: 'LAVAR', cls: 'tag', at: [-0.85, 1.2, -0.25], t0: 97.74, t1: 102.7 },
           { txt: 'CORTAR', cls: 'tag', at: [-0.15, 1.2, -0.25], t0: 98.55, t1: 102.7 },
           { txt: 'COZINHAR', cls: 'tag', at: [0.6, 1.2, -0.25], t0: 99.31, t1: 102.7 }],
  },
  { // 19 fechamento
    t0: 102.7, t1: 107, cam: { l: [-0.5, 0.8, 0.7], w: 5.0, az: 20, el: 28 }, fim: true,
  },
];

export const DUR = 107;

// efeitos sonoros pontuais (além dos "pops" de cada etiqueta)
export const SFX = [
  { t: 0.55, s: 'whoosh' }, { t: 1.55, s: 'thud' },
  { t: 10.3, s: 'drips', d: 4.6 }, { t: 16.0, s: 'stone' },
  { t: 23.8, s: 'bonk' }, { t: 26.0, s: 'stone' }, { t: 29.6, s: 'ok' },
  { t: 34.45, s: 'chop', d: 1.1 }, { t: 53.8, s: 'clang' }, { t: 55.8, s: 'stone' },
  { t: 64.9, s: 'stone' }, { t: 67.3, s: 'stone' }, { t: 70.1, s: 'dark' }, { t: 75.0, s: 'click' },
  { t: 79.3, s: 'bonk' }, { t: 82.3, s: 'stone' }, { t: 90.1, s: 'stone' }, { t: 102.7, s: 'whoosh' },
];

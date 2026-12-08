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
    legs: [[4.4, 6.8, 'Você compra uma *bancada* linda.'], [6.9, 9.9, '*Cuba* de um lado, *cooktop* do outro.']],
    etiq: [{ txt: 'CUBA', cls: 'tag', at: [-0.85, 1.25, -0.3], t0: 7.1, t1: 10 },
           { txt: 'COOKTOP', cls: 'tag', at: [0.6, 1.2, -0.3], t0: 8.3, t1: 10 }],
  },
  { // 2
    t0: 10, t1: 15, cam: { l: [-0.75, 0.7, 0.05], w: 2.1, az: 58, el: 30 },
    tags: [{ t: 10.1, tipo: 'MAS', txt: 'a torneira pinga' }],
    legs: [[10.2, 11.6, 'Mas a torneira *pinga*'], [11.6, 13.3, 'na *bancada*, no *armário*…'], [13.3, 14.95, 'no *chão*!']],
    etiq: [{ txt: 'bancada', cls: 'x', at: [-0.45, 1.0, 0.05], t0: 11.8, t1: 15 },
           { txt: 'chão', cls: 'x', at: [-0.4, 0.08, 0.35], t0: 13.4, t1: 15 }],
  },
  { // 3
    t0: 15, t1: 21, cam: { l: [-0.95, 0.9, -0.15], w: 1.6, az: 15, el: 52 },
    tags: [{ t: 15.1, tipo: 'ENTÃO', txt: 'rebaixo italiano' }],
    legs: [[15.2, 17.4, 'Então você faz um *rebaixo* *italiano*'], [17.4, 18.6, 'em volta da *cuba*.'], [18.7, 20.9, 'Agora a *água* fica na *pedra*.']],
    etiq: [{ txt: 'rebaixo italiano', cls: 'med', at: [-0.85, 1.0, 0.0], t0: 16.6, t1: 21 },
           { txt: 'água na pedra ✓', cls: 'ok', at: [-0.4, 1.02, -0.1], t0: 19.2, t1: 21 }],
    nota: 'profundidade do rebaixo exagerada para visualização',
  },
  { // 4
    t0: 21, t1: 25, cam: { l: [0.45, 0.4, 0.05], w: 1.9, az: 62, el: 14 },
    tags: [{ t: 21.1, tipo: 'MAS', txt: 'o pé bate' }],
    legs: [[21.2, 22.8, 'Mas você vai lavar a *louça*…'], [22.8, 24.9, 'e o *pé* *bate* no armário.']],
    etiq: [{ txt: 'TOC!', cls: 'pop', at: [0.3, 0.35, 0.15], t0: 23.15, t1: 24.6 }],
  },
  { // 5
    t0: 25, t1: 31, cam: { l: [0.45, 0.4, 0.05], w: 1.9, az: 62, el: 14 },
    tags: [{ t: 25.1, tipo: 'ENTÃO', txt: 'recua o rodapé' }],
    legs: [[25.2, 26.8, 'Então você *recua* o *rodapé*:'], [26.8, 28.0, '*10* *cm* de altura,'], [28.0, 29.0, '*7* de fundo.'], [29.0, 30.9, 'Agora o *pé* *encaixa*.']],
    etiq: [{ txt: '10 cm', cls: 'med', at: [0.98, 0.05, 0.0], t0: 26.9, t1: 31 },
           { txt: '7 cm', cls: 'med', at: [0.85, 0.2, -0.06], t0: 28.0, t1: 31 },
           { txt: 'encaixa ✓', cls: 'ok', at: [0.3, 0.22, 0.25], t0: 29.7, t1: 31 }],
    cotas: [{ a: [0.88, 0.0, -0.09], b: [0.88, 0.1, -0.09], t0: 26.8 }, { a: [0.88, 0.105, -0.02], b: [0.88, 0.105, -0.09], t0: 27.95 }],
    nota: 'medida usual · ajuste conforme o projeto',
  },
  { // 6
    t0: 31, t1: 41, cam: { l: [-0.8, 0.85, 0.2], w: 4.4, az: 15, el: 45 },
    tags: [{ t: 31.1, tipo: 'AGORA', txt: 'você cozinha' }, { t: 37.0, tipo: 'MAS', txt: 'vai e volta' }],
    legs: [[31.2, 32.6, 'Agora você *cozinha*!'], [32.6, 34.6, 'Pega o *tomate*, corre pra *cuba*,'], [34.6, 35.8, 'começa a *cortar*…'],
           [35.8, 37.0, 'a *cebola*!'], [37.0, 38.6, 'Volta pra *geladeira*.'], [38.6, 40.9, 'Vai e *volta*, o dia *todo*.']],
    etiq: [{ txt: 'A CEBOLA!', cls: 'pop', at: [-0.15, 2.05, 0.4], t0: 35.9, t1: 37.2 }],
  },
  { // 7
    t0: 41, t1: 51, cam: { l: [-0.8, 1.15, 0.1], w: 4.0, az: 12, el: 28 },
    tags: [{ t: 41.1, tipo: 'ENTÃO', txt: 'siga a ordem' }],
    legs: [[41.2, 42.7, 'Então você segue a *ordem*:'], [42.8, 43.6, '*Pegar*.'], [43.6, 44.4, '*Lavar*.'], [44.4, 45.2, '*Cortar*.'],
           [45.2, 46.5, 'E *cozinhar*.'], [46.6, 48.4, 'E deixa pelo menos *90* *cm*'], [48.4, 50.9, 'entre a *cuba* e o *cooktop*.']],
    etiq: [{ txt: 'PEGAR', cls: 'tag', at: [-2.25, 2.05, 0.05], t0: 42.8, t1: 51 },
           { txt: 'LAVAR', cls: 'tag', at: [-0.85, 1.2, -0.25], t0: 43.6, t1: 51 },
           { txt: 'CORTAR', cls: 'tag', at: [-0.15, 1.2, -0.25], t0: 44.4, t1: 51 },
           { txt: 'COZINHAR', cls: 'tag', at: [0.6, 1.2, -0.25], t0: 45.2, t1: 51 },
           { txt: '90 cm', cls: 'med', at: [-0.15, 0.98, 0.08], t0: 47.0, t1: 51 }],
    cotas: [{ a: [-0.6, 0.945, 0.06], b: [0.3, 0.945, 0.06], t0: 46.7 }],
    nota: 'bancada livre recomendada entre a cuba e o cooktop',
  },
  { // 8
    t0: 51, t1: 55, cam: { l: [0.7, 0.7, 0.1], w: 2.2, az: 40, el: 25 },
    tags: [{ t: 51.1, tipo: 'MAS', txt: 'cooktop na ponta' }],
    legs: [[51.2, 53.0, 'Mas o *cooktop* fica na *ponta*…'], [53.0, 54.9, 'e você *esbarra* na *panela*!']],
    etiq: [{ txt: 'CLANG!', cls: 'pop', at: [1.05, 1.2, 0.35], t0: 53.45, t1: 54.9 }],
  },
  { // 9
    t0: 55, t1: 60, cam: { l: [0.85, 0.8, 0.0], w: 2.2, az: 68, el: 25 },
    tags: [{ t: 55.1, tipo: 'ENTÃO', txt: 'espaço do lado' }],
    legs: [[55.2, 56.8, 'Então você deixa *30* *cm*'], [56.8, 59.0, 'de bancada do *lado*.']],
    etiq: [{ txt: '30 cm', cls: 'med', at: [1.075, 0.99, 0.08], t0: 56.9, t1: 60 }],
    cotas: [{ a: [0.9, 0.945, 0.06], b: [1.25, 0.945, 0.06], t0: 56.7 }],
    nota: 'medida mínima usual ao lado do cooktop',
  },
  { // 10
    t0: 60, t1: 64, cam: { l: [0.0, 1.1, -0.5], w: 2.4, az: 12, el: 18 },
    tags: [{ t: 60.1, tipo: 'MAS', txt: 'gordura e água' }],
    legs: [[60.2, 61.8, 'Mas a *gordura* suja a *parede*'], [61.8, 63.9, 'e a *água* escorre pra *trás*.']],
    etiq: [{ txt: 'parede', cls: 'x', at: [0.62, 1.42, -0.6], t0: 60.9, t1: 64 },
           { txt: 'atrás da bancada', cls: 'x', at: [-0.85, 1.12, -0.58], t0: 62.2, t1: 64 }],
  },
  { // 11
    t0: 64, t1: 70, cam: { l: [0.0, 1.1, -0.5], w: 2.4, az: 12, el: 18 },
    tags: [{ t: 64.1, tipo: 'ENTÃO', txt: 'frontão e revestimento' }],
    legs: [[64.2, 66.4, 'Então você coloca um *frontão* de *10* *cm*'], [66.4, 69.2, 'e reveste de *pedra* até a *coifa*.']],
    etiq: [{ txt: '10 cm', cls: 'med', at: [-0.4, 1.06, -0.56], t0: 65.8, t1: 70 },
           { txt: 'pedra até a coifa', cls: 'med', at: [0.6, 1.3, -0.55], t0: 67.6, t1: 70 }],
  },
  { // 12
    t0: 70, t1: 73.5, cam: { l: [-0.2, 0.95, -0.2], w: 1.7, az: 25, el: 40 },
    tags: [{ t: 70.1, tipo: 'MAS', txt: 'a própria sombra' }],
    legs: [[70.2, 71.2, 'Mas à *noite*…'], [71.2, 73.4, 'você corta na própria *sombra*.']],
    etiq: [{ txt: 'sombra', cls: 'x', at: [-0.15, 0.96, -0.12], t0: 71.7, t1: 73.5 }],
  },
  { // 13
    t0: 73.5, t1: 78, cam: { l: [-0.25, 1.15, -0.3], w: 1.8, az: -35, el: 6 },
    tags: [{ t: 73.6, tipo: 'ENTÃO', txt: 'LED embaixo do armário' }],
    legs: [[73.7, 75.6, 'Então você esconde uma fita de *LED*'], [75.6, 77.9, 'embaixo do armário, perto da *borda*.']],
    etiq: [{ txt: 'LED', cls: 'med', at: [-0.15, 1.42, -0.29], t0: 74.5, t1: 78 }],
  },
  { // 14
    t0: 78, t1: 81.5, cam: { l: [-0.15, 1.25, -0.2], w: 1.9, az: 50, el: 10 },
    tags: [{ t: 78.1, tipo: 'MAS', txt: 'a cabeça bate' }],
    legs: [[78.2, 81.4, 'Mas a *cabeça* bate no *armário*.']],
    etiq: [{ txt: 'TOC!', cls: 'pop', at: [-0.05, 1.65, 0.05], t0: 79.85, t1: 81.3 }],
  },
  { // 15
    t0: 81.5, t1: 86, cam: { l: [-0.15, 1.25, -0.2], w: 1.9, az: 50, el: 10 },
    tags: [{ t: 81.6, tipo: 'ENTÃO', txt: 'aéreo mais alto' }],
    legs: [[81.7, 83.0, 'Então você sobe o *aéreo*'], [83.0, 84.8, 'pra uns *60* *cm* da bancada.'], [84.8, 85.9, '*Perfeito*!']],
    etiq: [{ txt: '60 cm', cls: 'med', at: [0.12, 1.23, -0.27], t0: 83.2, t1: 86 }],
    cotas: [{ a: [0.12, 0.93, -0.27], b: [0.12, 1.53, -0.27], t0: 83.0 }],
    nota: 'altura usual entre bancada e armário aéreo',
  },
  { // 16
    t0: 86, t1: 89.5, cam: { l: [-0.2, 0.85, 0.7], w: 3.8, az: 10, el: 20 },
    tags: [{ t: 86.1, tipo: 'MAS', txt: 'onde sentar?' }],
    legs: [[86.2, 89.4, 'Mas não tem onde *sentar* pra *comer*.']],
    etiq: [{ txt: '?', cls: 'pop', at: [0.2, 2.0, 1.4], t0: 87.0, t1: 89.5 }],
  },
  { // 17
    t0: 89.5, t1: 97, cam: { l: [-0.2, 0.85, 1.2], w: 4.0, az: 14, el: 30 },
    tags: [{ t: 89.6, tipo: 'ENTÃO', txt: 'uma ilha' }],
    legs: [[89.7, 91.2, 'Então você faz uma *ilha*:'], [91.2, 93.2, '*110* *cm* pra *circular*'], [93.2, 96.9, 'e *60* *cm* por *pessoa* sentada.']],
    etiq: [{ txt: '110 cm', cls: 'med', at: [-1.3, 0.1, 0.56], t0: 91.5, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [-0.55, 1.62, 2.3], t0: 94.6, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [0.0, 1.62, 2.3], t0: 94.9, t1: 97 },
           { txt: '60 cm', cls: 'med', at: [0.55, 1.62, 2.3], t0: 95.2, t1: 97 }],
    cotas: [{ a: [-1.0, 0.02, 0.02], b: [-1.0, 0.02, 1.1], t0: 91.3 }],
    nota: 'medidas usuais · ajuste conforme o projeto',
  },
  { // 18
    t0: 97, t1: 102, cam: { l: [-0.5, 0.8, 0.7], w: 5.0, az: 20, el: 28 },
    tags: [{ t: 97.1, txt: 'uma cozinha que funciona' }],
    legs: [[97.2, 99.4, '*Pegar*. *Lavar*. *Cortar*. *Cozinhar*.'], [99.5, 101.9, 'Agora sim, uma cozinha que *funciona*.']],
    etiq: [{ txt: 'PEGAR', cls: 'tag', at: [-2.25, 2.05, 0.05], t0: 97.3, t1: 102 },
           { txt: 'LAVAR', cls: 'tag', at: [-0.85, 1.2, -0.25], t0: 97.85, t1: 102 },
           { txt: 'CORTAR', cls: 'tag', at: [-0.15, 1.2, -0.25], t0: 98.4, t1: 102 },
           { txt: 'COZINHAR', cls: 'tag', at: [0.6, 1.2, -0.25], t0: 98.95, t1: 102 }],
  },
  { // 19 fechamento
    t0: 102, t1: 107, cam: { l: [-0.5, 0.8, 0.7], w: 5.0, az: 20, el: 28 }, fim: true,
  },
];

export const DUR = 107;

// efeitos sonoros pontuais (além dos "pops" de cada etiqueta)
export const SFX = [
  { t: 0.55, s: 'whoosh' }, { t: 1.55, s: 'thud' },
  { t: 10.3, s: 'drips', d: 4.6 }, { t: 16.0, s: 'stone' },
  { t: 23.15, s: 'bonk' }, { t: 26.0, s: 'stone' }, { t: 29.6, s: 'ok' },
  { t: 34.7, s: 'chop', d: 1.1 }, { t: 53.45, s: 'clang' }, { t: 55.8, s: 'stone' },
  { t: 64.9, s: 'stone' }, { t: 66.8, s: 'stone' }, { t: 70.1, s: 'dark' }, { t: 74.4, s: 'click' },
  { t: 79.85, s: 'bonk' }, { t: 82.3, s: 'stone' }, { t: 90.1, s: 'stone' }, { t: 102.1, s: 'whoosh' },
];

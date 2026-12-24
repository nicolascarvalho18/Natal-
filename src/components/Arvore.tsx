import { bolinhas } from '../data/textos';

interface Props {
  abertas: Set<number>;
  aoTocar: (indice: number) => void;
}

// Posições das 12 bolinhas sobre a árvore (x%, y%)
const POSICOES: Array<[number, number]> = [
  [50, 14], [42, 24], [58, 24], [35, 35], [50, 36], [65, 35],
  [28, 47], [44, 49], [59, 49], [72, 47], [38, 61], [60, 61],
];

const LUZINHAS = Array.from({ length: 46 }, (_, i) => {
  const y = 10 + (i / 46) * 58;
  const largura = 6 + (y - 10) * 0.62;
  const x = 50 + Math.sin(i * 2.399) * largura;
  return { x, y, cor: ['#ffd97a', '#ff8a7a', '#9ad1ff', '#ffb3d9'][i % 4], atraso: (i % 9) * 0.28 };
});

export default function Arvore({ abertas, aoTocar }: Props) {
  return (
    <div className="arvore-wrap">
      <div className="estrela" aria-hidden="true">★</div>
      <svg className="arvore-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="50,4 78,72 22,72" fill="#0e3d24" />
        <polygon points="50,16 84,84 16,84" fill="#0a331e" opacity="0.92" />
        <rect x="46" y="82" width="8" height="10" fill="#4a2c17" />
      </svg>
      {LUZINHAS.map((l, i) => (
        <span
          key={i}
          className="luzinha"
          style={{ left: `${l.x}%`, top: `${l.y}%`, background: l.cor, boxShadow: `0 0 10px 3px ${l.cor}`, animationDelay: `${l.atraso}s` }}
          aria-hidden="true"
        />
      ))}
      {bolinhas.map((b, i) => (
        <button
          key={b.foto}
          type="button"
          className={`bolinha${abertas.has(i) ? ' aberta' : ''}`}
          style={{ left: `${POSICOES[i][0]}%`, top: `${POSICOES[i][1]}%`, animationDelay: `${0.5 + i * 0.35}s` }}
          onClick={() => aoTocar(i)}
          aria-label={`Abrir bolinha ${i + 1}: ${b.titulo}`}
        >
          <img src={b.foto} alt="" loading="lazy" />
          <span className="bolinha-numero">{i + 1}</span>
        </button>
      ))}
      <div className="chao" aria-hidden="true" />
    </div>
  );
}

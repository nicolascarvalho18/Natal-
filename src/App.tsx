import { useMemo, useRef, useState } from 'react';
import Arvore from './components/Arvore';
import Neve from './components/Neve';
import { CaixinhaDeMusica } from './components/Musica';
import { bolinhas, carta, dedicatoria, vales } from './data/textos';

type Tela = 'abertura' | 'arvore' | 'final';

export default function App() {
  const [tela, setTela] = useState<Tela>('abertura');
  const [abertas, setAbertas] = useState<Set<number>>(new Set());
  const [bolinhaAberta, setBolinhaAberta] = useState<number | null>(null);
  const [valeAberto, setValeAberto] = useState<number | null>(null);
  const [valesAbertos, setValesAbertos] = useState<Set<number>>(new Set());
  const [cartaAberta, setCartaAberta] = useState(false);
  const [musicaTocando, setMusicaTocando] = useState(false);
  const musica = useRef(new CaixinhaDeMusica());

  const progresso = useMemo(
    () => Math.round(((abertas.size + valesAbertos.size + (cartaAberta ? 1 : 0)) / (bolinhas.length + vales.length + 1)) * 100),
    [abertas, valesAbertos, cartaAberta],
  );
  const jornadaCompleta = abertas.size === bolinhas.length && valesAbertos.size === vales.length && cartaAberta;

  const abrirPresente = () => {
    musica.current.iniciar();
    setMusicaTocando(true);
    setTela('arvore');
    window.scrollTo({ top: 0 });
  };

  const alternarMusica = () => {
    if (musicaTocando) { musica.current.parar(); setMusicaTocando(false); }
    else { musica.current.iniciar(); setMusicaTocando(true); }
  };

  const tocarBolinha = (i: number) => {
    setAbertas((antes) => new Set(antes).add(i));
    setBolinhaAberta(i);
  };

  const tocarVale = (i: number) => {
    setValesAbertos((antes) => new Set(antes).add(i));
    setValeAberto(i);
  };

  if (tela === 'abertura') {
    return (
      <main className="pagina abertura">
        <Neve />
        <div className="lua" aria-hidden="true" />
        <div className="abertura-caixa">
          <p className="abertura-kicker">Natal · Nicolas &amp; Ana Clara</p>
          <h1>{dedicatoria.titulo}</h1>
          <p className="abertura-sub">{dedicatoria.subtitulo}</p>
          <button type="button" className="botao-ouro" onClick={abrirPresente}>
            Abrir meu presente
          </button>
          <p className="abertura-assinatura">{dedicatoria.assinatura}</p>
        </div>
      </main>
    );
  }

  if (tela === 'final') {
    return (
      <main className="pagina final">
        <Neve />
        <div className="coracoes" aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 13) * 0.45}s`, fontSize: `${14 + (i % 5) * 6}px` }}>♥</span>
          ))}
        </div>
        <h1 className="final-titulo">Eu te amo, Ana Clara</h1>
        <p className="final-sub">Feliz Natal, meu amor. Que venham muitas outras fotos pra nossa árvore.</p>
        <div className="mosaico">
          {bolinhas.map((b, i) => (
            <img key={b.foto} src={b.foto} alt={b.titulo} style={{ animationDelay: `${i * 0.12}s` }} loading="lazy" />
          ))}
        </div>
        <p className="final-assinatura">— Nicolas</p>
        <button type="button" className="botao-contorno" onClick={() => setTela('arvore')}>
          Voltar pra árvore
        </button>
      </main>
    );
  }

  return (
    <main className="pagina">
      <Neve />
      <div className="lua" aria-hidden="true" />
      <header className="topo">
        <p className="topo-kicker">A árvore de vocês</p>
        <h1>Nicolas &amp; Ana Clara</h1>
        <div className="progresso" role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100}>
          <div className="progresso-barra" style={{ width: `${progresso}%` }} />
        </div>
        <p className="progresso-texto">
          {abertas.size} de {bolinhas.length} bolinhas · {valesAbertos.size} de {vales.length} presentes{cartaAberta ? ' · carta lida' : ''}
        </p>
        <button type="button" className="botao-musica" onClick={alternarMusica}>
          {musicaTocando ? 'Parar a musiquinha' : 'Tocar a musiquinha'}
        </button>
      </header>

      <Arvore abertas={abertas} aoTocar={tocarBolinha} />

      <section className="secao">
        <h2>Presentes embaixo da árvore</h2>
        <div className="presentes">
          {vales.map((v, i) => (
            <button key={v.titulo} type="button" className={`presente${valesAbertos.has(i) ? ' aberto' : ''}`} onClick={() => tocarVale(i)}>
              <span className="presente-laco" aria-hidden="true" />
              <span>{valesAbertos.has(i) ? v.titulo : `Presente ${i + 1}`}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="secao">
        <h2>Por último, a carta</h2>
        {!cartaAberta ? (
          <button type="button" className="envelope" onClick={() => setCartaAberta(true)}>
            <span className="selo" aria-hidden="true">♥</span>
            <span>Abrir a carta selada</span>
          </button>
        ) : (
          <article className="carta">
            <h3>{carta.titulo}</h3>
            {carta.paragrafos.map((p, i) => (
              <p key={i} style={{ animationDelay: `${i * 0.7}s` }}>{p}</p>
            ))}
            <p className="carta-assinatura">{carta.assinatura}</p>
          </article>
        )}
      </section>

      {jornadaCompleta && (
        <section className="secao surpresa-chamada">
          <h2>Você abriu tudo...</h2>
          <p>Então recebe a última surpresa.</p>
          <button type="button" className="botao-ouro" onClick={() => { setTela('final'); window.scrollTo({ top: 0 }); }}>
            Ver a surpresa final
          </button>
        </section>
      )}

      <footer className="rodape">Feito com amor, por Nicolas, para Ana Clara · Natal</footer>

      {bolinhaAberta !== null && (
        <div className="modal-fundo" role="dialog" aria-modal="true" aria-label={bolinhas[bolinhaAberta].titulo} onClick={() => setBolinhaAberta(null)}>
          <article className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={bolinhas[bolinhaAberta].foto} alt={bolinhas[bolinhaAberta].titulo} />
            <h3>{bolinhas[bolinhaAberta].titulo}</h3>
            <p className="bilhete">
              {bolinhas[bolinhaAberta].bilhete.split(' ').map((palavra, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.045}s` }}>{palavra} </span>
              ))}
            </p>
            <div className="modal-botoes">
              {bolinhaAberta < bolinhas.length - 1 && (
                <button type="button" className="botao-ouro" onClick={() => tocarBolinha(bolinhaAberta + 1)}>Próxima bolinha</button>
              )}
              <button type="button" className="botao-contorno" onClick={() => setBolinhaAberta(null)}>Fechar</button>
            </div>
          </article>
        </div>
      )}

      {valeAberto !== null && (
        <div className="modal-fundo" role="dialog" aria-modal="true" aria-label={vales[valeAberto].titulo} onClick={() => setValeAberto(null)}>
          <article className="modal vale" onClick={(e) => e.stopPropagation()}>
            <p className="vale-kicker">Vale presente · Nicolas para Ana Clara</p>
            <h3>{vales[valeAberto].titulo}</h3>
            <p className="bilhete">{vales[valeAberto].texto}</p>
            <p className="vale-validade">{vales[valeAberto].validade}</p>
            <button type="button" className="botao-contorno" onClick={() => setValeAberto(null)}>Guardar com carinho</button>
          </article>
        </div>
      )}
    </main>
  );
}

// Todos os textos do presente ficam aqui — é só editar este arquivo.
// As fotos estão embutidas em base64 em ./fotos.ts (foto-01 até foto-12).
import { fotos } from './fotos';

export const dedicatoria = {
  titulo: 'Um presente pra você, Ana Clara',
  subtitulo: 'Cada bolinha dessa árvore guarda um pedaço da nossa história. Toca nelas, uma por uma.',
  assinatura: '— Nicolas',
};

export interface Bolinha {
  foto: string;
  titulo: string;
  bilhete: string;
}

export const bolinhas: Bolinha[] = [
  { foto: fotos[0], titulo: 'Diante dela', bilhete: 'Esse beijo, com Nossa Senhora olhando pela gente. Se eu pudesse escolher um lugar pra guardar pra sempre, era esse: você, eu e a nossa fé abençoando tudo.' },
  { foto: fotos[1], titulo: 'Você e a arte', bilhete: 'Você pequenininha diante daquele mosaico gigante — e mesmo assim era você que chamava mais atenção. Sempre é.' },
  { foto: fotos[2], titulo: 'De costas pro mundo', bilhete: 'De costas pra câmera, olhando a cidade juntos. Não preciso ver seu rosto pra saber: é do seu lado que eu quero olhar pra tudo que vem.' },
  { foto: fotos[3], titulo: 'Luz de vela', bilhete: 'No meio de mil velas acesas, a luz mais bonita era você encostada em mim. Que cada pedido que a gente fez ali se realize — juntinhos.' },
  { foto: fotos[4], titulo: 'Mãos dadas', bilhete: 'De mãos dadas diante de Nossa Senhora Aparecida. É assim que eu quero atravessar a vida: segurando sua mão, sem soltar nunca.' },
  { foto: fotos[5], titulo: 'No ônibus', bilhete: 'Você enrolada na coberta de abacaxi, deitada em mim no ônibus. O melhor travesseiro do mundo sou eu, e o melhor lugar do mundo é onde você tá.' },
  { foto: fotos[6], titulo: 'Seu sorriso', bilhete: 'Esse sorriso com o ovo de Páscoa na mão... Ana Clara, seu sorriso é meu presente favorito em qualquer data do ano.' },
  { foto: fotos[7], titulo: 'Dia de praia', bilhete: 'Sol, mar, colete laranja e você fazendo biquinho do meu lado. Qualquer lugar vira o melhor lugar quando você tá junto.' },
  { foto: fotos[8], titulo: 'O periquitinho', bilhete: 'Até o periquitinho se apaixonou por você. Eu entendo ele perfeitamente — aconteceu comigo também.' },
  { foto: fotos[9], titulo: 'Pizza doce', bilhete: 'Pizza de chocolate com confete e você rindo do outro lado da mesa. A vida com você é doce assim: simples, gostosa e cheia de risada.' },
  { foto: fotos[10], titulo: 'Pertinho', bilhete: 'Pertinho assim, sem precisar de palavra nenhuma. É nesse silêncio grudado que eu tenho certeza de tudo.' },
  { foto: fotos[11], titulo: 'Na sala de aula', bilhete: 'Você fazendo graça na sala e eu fingindo pose. Até nos dias comuns, você transforma tudo em memória boa.' },
];

export interface Vale {
  titulo: string;
  texto: string;
  validade: string;
}

export const vales: Vale[] = [
  { titulo: 'Vale um abraço', texto: 'Daqueles demorados, sem pressa de soltar. Pode cobrar a qualquer hora, quantas vezes quiser.', validade: 'Validade: para sempre' },
  { titulo: 'Vale um filme juntinhos', texto: 'Você escolhe o filme, eu faço a pipoca e o cobertor é um só pra nós dois.', validade: 'Validade: para sempre' },
  { titulo: 'Vale um lanche a dois', texto: 'Pizza doce de novo? Ou o que você quiser. O importante é a companhia — e essa já tá garantida.', validade: 'Validade: para sempre' },
  { titulo: 'Vale um passeio de mãos dadas', texto: 'Sem destino certo, só a gente andando junto. Porque com você, o caminho é o melhor lugar.', validade: 'Validade: para sempre' },
];

export const carta = {
  titulo: 'Pra você, Ana Clara',
  paragrafos: [
    'Se você chegou até aqui, é porque abriu cada bolinha dessa árvore — e cada uma delas é um motivo pelo qual eu agradeço por ter você na minha vida.',
    'A gente já viveu tanta coisa: viagem de ônibus com coberta de abacaxi, pizza doce, praia, sala de aula e aquele dia diante de Nossa Senhora, de mãos dadas. Cada foto dessa árvore é uma prova de que a nossa história é de verdade.',
    'Neste Natal, meu maior presente não cabe embaixo de árvore nenhuma: é você. Seu sorriso, seu abraço, seu jeito de transformar dia comum em dia especial.',
    'Que o ano que vem traga ainda mais fotos pra pendurar nessa árvore. Eu prometo estar em todas elas, do seu lado, segurando sua mão.',
    'Feliz Natal, meu amor.',
  ],
  assinatura: 'Eu te amo, Ana Clara. — Nicolas',
};

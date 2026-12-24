# Árvore de Natal — Nicolas & Ana Clara

Presente digital de Natal: árvore interativa com as 12 fotos do casal nas bolinhas,
bilhete em cada uma, 4 presentes com vales, carta final e surpresa com mosaico.
A musiquinha de caixinha de música (Noite Feliz) toca via WebAudio, sem arquivo externo.

## Rodar no computador

```bash
npm install
npm run dev
```

Abre o endereço que o Vite mostrar (geralmente http://localhost:5173).

## Gerar a versão final (build)

```bash
npm run build
```

O resultado fica na pasta `dist/`. Para testar essa versão: `npm run preview`.

## Publicar (Vercel)

1. Importe este repositório na Vercel.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Depois do deploy, a Vercel gera o link público para mandar para a Ana Clara.

Atenção: o repositório pode ser privado, mas o link publicado abre para qualquer
pessoa que tiver o endereço. Mande o link só para ela.

## Onde trocar textos e fotos

- **Textos** (dedicatória, bilhetes das 12 bolinhas, vales e carta): `src/data/textos.ts`
- **Fotos**: embutidas em base64 em `src/data/fotos.ts` (foto-01 até foto-12),
  porque a rota de push usada só aceita arquivos de texto UTF-8. Para trocar uma
  foto, gere o data URI dela (`data:image/jpeg;base64,...`) e substitua a linha.
- **Visual**: `src/styles.css`
- **Componentes**: `src/components/` (árvore, neve e música)

## Estrutura

- `src/App.tsx` — telas (abertura, árvore, surpresa final) e modais
- `src/components/Arvore.tsx` — árvore, luzinhas e bolinhas com foto
- `src/components/Neve.tsx` — neve caindo (canvas)
- `src/components/Musica.ts` — caixinha de música via WebAudio
- `src/data/textos.ts` — todos os textos editáveis
- `src/data/fotos.ts` — as 12 fotos embutidas em base64 (data URIs)

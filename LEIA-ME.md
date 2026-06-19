# TELEBOLA — placar teletexto do futebol brasileiro

Site no estilo teletexto com jogos ao vivo, escalações (titulares e reservas),
lances minuto a minuto (gols com assistência, cartões e substituições),
classificação e artilharia. Funciona como **app** no celular (tela cheia).

Competições com **dados reais** pela API Futebol: Série A, Copa do Brasil,
Copa do Mundo, Libertadores e Sul-Americana.
Série B e C **não são cobertas** pela API — ficam em modo demonstração.

> Se você só abrir o `index.html` direto no navegador, ele já funciona em
> **modo demonstração** (dados de exemplo). Para placar real, siga abaixo.

---

## Arquivos do projeto
- `index.html` — o site (a telinha teletexto)
- `manifest.webmanifest` e `icon.svg` — para "Adicionar à tela de início" virar app
- `api/futebol.js` — mini servidor que guarda sua chave secreta e busca os dados
- `LEIA-ME.md` — este guia

---

## Passo 1 — Pegue sua chave na API Futebol
1. Acesse **api-futebol.com.br** e crie uma conta.
2. Copie sua **chave** (API Key) no painel.
   - Para só testar de graça, dá para usar a chave de teste pública:
     `test_a8c37778328495ac24c5d0d3c3923b`
   - Lances ao vivo e escalações completas dependem de um **plano pago**.
     No gratuito você já tem tabela, jogos e resultados.

## Passo 2 — Suba os arquivos no GitHub (dá para fazer no celular)
1. Crie uma conta em **github.com** (se não tiver) e toque em **New repository**.
   Dê um nome (ex.: `telebola`), deixe **Public**, e crie.
2. Dentro do repositório: **Add file → Create new file**.
   - No campo do nome, digite `index.html` e cole o conteúdo do arquivo. Commit.
   - Repita para `manifest.webmanifest`, `icon.svg`.
   - Para o servidor, no nome digite `api/futebol.js` (com a barra — o GitHub
     cria a pasta sozinho) e cole o conteúdo. Commit.

## Passo 3 — Publique na Vercel (grátis)
1. Acesse **vercel.com**, toque em **Sign up** e entre **com o GitHub**.
2. **Add New… → Project → Import** o repositório `telebola`.
3. Antes de finalizar, abra **Environment Variables** e adicione:
   - **Name:** `API_FUTEBOL_KEY`
   - **Value:** sua chave (ou a de teste acima)
4. Toque em **Deploy** e espere. No fim a Vercel te dá um link tipo
   `https://telebola.vercel.app`.

## Passo 4 — Vire um app no celular
1. Abra o link no **Chrome (Android)** ou **Safari (iPhone)**.
2. Menu do navegador → **Adicionar à tela de início**.
3. Pronto: abre em tela cheia com ícone próprio.

---

## Preencher os IDs das outras competições
No app, vá em **888 (Configurar)** e toque em **Descobrir IDs dos campeonatos**.
Copie o número de cada competição e preencha no topo do `index.html`:

```js
const COMP_IDS = {
  serieA:    10,
  copaBR:    0,   // coloque o ID da Copa do Brasil
  copaMundo: 0,   // coloque o ID da Copa do Mundo
};
```
Salve no GitHub (editar arquivo → commit) e a Vercel republica sozinha.

## Observações
- O servidor tem um cache curto para economizar o limite do seu plano.
- Os nomes dos campos de lances/escalação podem variar conforme o plano; se
  algum lance não aparecer, é geralmente isso (ou o plano não inclui ao vivo).
- A chave fica só no servidor (variável de ambiente). Nunca aparece no navegador.

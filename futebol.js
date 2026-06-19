// /api/futebol.js  —  Mini servidor (Vercel) que guarda sua chave secreta
// e repassa as buscas para a API Futebol. A chave NUNCA chega no navegador.
//
// Configure na Vercel a variável de ambiente:  API_FUTEBOL_KEY
// (pode usar a chave de teste pública pra começar: test_a8c37778328495ac24c5d0d3c3923b)

export default async function handler(req, res) {
  const key = process.env.API_FUTEBOL_KEY;
  if (!key) {
    return res.status(500).json({ erro: "Defina a variável API_FUTEBOL_KEY nas configurações da Vercel." });
  }

  // path vem do navegador, ex.: /api/futebol?path=/campeonatos/10/tabela
  let path = req.query.path;
  if (Array.isArray(path)) path = path[0];
  if (!path || typeof path !== "string" || !path.startsWith("/")) {
    return res.status(400).json({ erro: "Parâmetro 'path' inválido." });
  }
  // segurança: só deixa consultar a própria API (sem sair do host nem subir de pasta)
  if (path.includes("://") || path.includes("..")) {
    return res.status(400).json({ erro: "Caminho não permitido." });
  }

  const url = "https://api.api-futebol.com.br/v1" + path;
  try {
    const r = await fetch(url, { headers: { Authorization: "Bearer " + key } });
    const texto = await r.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    // cache curto na borda da Vercel: alivia o limite de requisições do seu plano
    res.setHeader("Cache-Control", "s-maxage=20, stale-while-revalidate=40");
    return res.status(r.status).send(texto);
  } catch (e) {
    return res.status(502).json({ erro: "Falha ao consultar a API Futebol.", detalhe: String(e) });
  }
}

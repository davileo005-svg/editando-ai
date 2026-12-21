// Proteção: a página não funciona dentro de outro site (evita "clickjacking").
if (window.top !== window.self) {
  document.documentElement.innerHTML = "";
  window.top.location = window.self.location.href;
}
// Fala direto com o login do Supabase, sem bibliotecas de fora.
// A chave abaixo é a pública (feita para ficar no navegador); os dados são protegidos pelas regras do banco.
// Nada fica guardado no navegador: o login só existe na memória desta aba.
const SB_URL = "https://dnymlmkotbrqedoaqsaj.supabase.co";
const SB_CHAVE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRueW1sbWtvdGJycWVkb2Fxc2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NTYxMjksImV4cCI6MjExMTQzMjEyOX0.G3VaDn9xNmHhx45yxkvE5Q8e3G9HbhLGNkPwlRWJCg4";

async function sbPedir(caminho, metodo, corpo, token) {
  const h = { apikey: SB_CHAVE, "Content-Type": "application/json" };
  if (token) h.Authorization = "Bearer " + token;
  let r;
  try {
    r = await fetch(SB_URL + caminho, { method: metodo, headers: h, body: corpo == null ? undefined : JSON.stringify(corpo), credentials: "omit", referrerPolicy: "no-referrer" });
  } catch (e) { return { ok: false, status: 0, dados: {} }; }
  let dados = {};
  try { dados = await r.json(); } catch (e) {}
  return { ok: r.ok, status: r.status, dados };
}
function mostrar(id, texto, ok) { const m = document.getElementById(id); m.className = "msg " + (ok ? "ok" : "erro"); m.textContent = texto; }
function senhaFraca(s) {
  if (s.length < 8) return "A senha precisa ter pelo menos 8 caracteres.";
  if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s)) return "A senha precisa ter letras e números.";
  return null;
}

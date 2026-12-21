// Lê o código do link de "Esqueci minha senha" e já apaga ele da barra de endereço e do histórico.
const params = new URLSearchParams(location.hash.slice(1) || location.search.slice(1));
let token = params.get("type") === "recovery" ? params.get("access_token") : null;
if (location.hash || location.search) history.replaceState(null, "", location.pathname);

(async () => {
  const espera = document.getElementById("espera");
  if (!token) { espera.textContent = 'Este link venceu ou já foi usado. No app, toque de novo em "Esqueci minha senha".'; return; }
  const r = await sbPedir("/auth/v1/user", "GET", null, token);
  if (!r.ok) { token = null; espera.textContent = 'Este link venceu ou já foi usado. No app, toque de novo em "Esqueci minha senha".'; return; }
  document.getElementById("form").style.display = "block";
  espera.style.display = "none";
})();

document.getElementById("btn").onclick = async () => {
  const b = document.getElementById("btn");
  const a = document.getElementById("s1").value, c = document.getElementById("s2").value;
  const fraca = senhaFraca(a);
  if (fraca) return mostrar("msg", fraca, false);
  if (a !== c) return mostrar("msg", "As duas senhas não são iguais.", false);
  if (!token) return mostrar("msg", 'Este link venceu. No app, toque de novo em "Esqueci minha senha".', false);
  b.disabled = true;
  const r = await sbPedir("/auth/v1/user", "PUT", { password: a }, token);
  if (!r.ok) {
    b.disabled = false;
    const m = JSON.stringify(r.dados).toLowerCase();
    if (m.includes("different")) return mostrar("msg", "A senha nova precisa ser diferente da antiga.", false);
    if (m.includes("weak") || m.includes("characters")) return mostrar("msg", "Senha fraca: use 8 caracteres ou mais, com letras e números.", false);
    return mostrar("msg", 'Não deu certo. Peça um link novo no app, em "Esqueci minha senha".', false);
  }
  // Sai da conta em todos os aparelhos: se alguém estava usando a conta, perde o acesso.
  await sbPedir("/auth/v1/logout?scope=global", "POST", null, token);
  token = null;
  document.getElementById("s1").value = document.getElementById("s2").value = "";
  mostrar("msg", "Senha nova salva! Por segurança, saímos da sua conta em todos os aparelhos. Volte para o app e entre com a senha nova.", true);
};

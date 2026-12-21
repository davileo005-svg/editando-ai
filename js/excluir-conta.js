document.getElementById("btn").onclick = async () => {
  const b = document.getElementById("btn");
  const email = document.getElementById("email").value.trim(), senha = document.getElementById("senha").value;
  if (!email || !senha) return mostrar("msg", "Digite o e-mail e a senha.", false);
  if (!confirm("Excluir a sua conta para sempre? Não dá para desfazer.")) return;
  b.disabled = true;
  const login = await sbPedir("/auth/v1/token?grant_type=password", "POST", { email, password: senha });
  document.getElementById("senha").value = "";
  if (!login.ok || !login.dados.access_token) { b.disabled = false; return mostrar("msg", "E-mail ou senha errados.", false); }
  const r = await sbPedir("/functions/v1/excluir-conta", "POST", {}, login.dados.access_token);
  if (r.ok) mostrar("msg", "Pronto. A sua conta e os dados dela foram excluídos.", true);
  else {
    await sbPedir("/auth/v1/logout", "POST", null, login.dados.access_token);
    b.disabled = false;
    mostrar("msg", "Não deu certo agora. Tente de novo ou fale com o suporte.", false);
  }
};

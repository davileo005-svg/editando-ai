// Chave pública do Supabase (feita para ficar no navegador; os dados são protegidos pelas regras do banco).
const sb = supabase.createClient("https://dnymlmkotbrqedoaqsaj.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRueW1sbWtvdGJycWVkb2Fxc2FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NTYxMjksImV4cCI6MjExMTQzMjEyOX0.G3VaDn9xNmHhx45yxkvE5Q8e3G9HbhLGNkPwlRWJCg4");
function mostrar(id, texto, ok) { const m = document.getElementById(id); m.className = "msg " + (ok ? "ok" : "erro"); m.textContent = texto; }

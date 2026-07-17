const STORAGE_KEY = "usuarioLojaCar";

function PegarUsuario() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (erro) {
    return [];
  }
}

function SalvarUsuario(usuarios) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
}

function MostrarMensagem(element, texto, tipo = "sucesso") {
  if (!element) return;

  element.textContent = texto;
  element.style.color = tipo === "erro" ? "#b91c1c" : "#15803d";
}

function CadastrarUsuario(event) {
  event.preventDefault();

  const mensagem = document.getElementById("mensagemCadastro");
  const usuario = document.getElementById("cadastrousuario")?.value.trim();
  const senha = document.getElementById("cadastrosenha")?.value;

  if (!usuario || !senha) {
    MostrarMensagem(mensagem, "Preencha usuário e senha", "erro");
    return;
  }

  const usuarios = PegarUsuario();
  const jaExiste = usuarios.some(
    (item) => item.usuario.toLowerCase() === usuario.toLowerCase()
  );

  if (jaExiste) {
    MostrarMensagem(mensagem, "Esse usuário já existe", "erro");
    return;
  }

  usuarios.push({ usuario, senha });
  SalvarUsuario(usuarios);

  MostrarMensagem(mensagem, "Usuário cadastrado com sucesso");
  document.getElementById("formcadastro")?.reset();

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

function RealizarLogin(event) {
  event.preventDefault();

  const mensagem = document.getElementById("mensagemLogin");
  const usuario = document.getElementById("campusuario")?.value.trim();
  const senha = document.getElementById("campsenha")?.value;

  if (!usuario || !senha) {
    MostrarMensagem(mensagem, "Preencha usuário e senha", "erro");
    return;
  }

  const usuarios = PegarUsuario();
  const usuarioValido = usuarios.find(
    (item) =>
      item.usuario.toLowerCase() === usuario.toLowerCase() &&
      item.senha === senha
  );

  if (!usuarioValido) {
    MostrarMensagem(mensagem, "Usuário ou senha inválidos", "erro");
    return;
  }

  localStorage.setItem("usuarioLogado", usuario);
  MostrarMensagem(mensagem, "Login realizado com sucesso");

  setTimeout(() => {
    window.location.href = "site.html";
  }, 800);
}

document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.getElementById("formcadastro");
  if (formCadastro) {
    formCadastro.addEventListener("submit", CadastrarUsuario);
  }

  const formLogin = document.getElementById("formlogin");
  if (formLogin) {
    formLogin.addEventListener("submit", RealizarLogin);
  }
});

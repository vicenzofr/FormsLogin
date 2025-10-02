async function verificarUsuario() {
  console.log("TESTE VERIFICACAO");

  try {
    const emailLogin = document.getElementById("emailLogin").value;
    const passwordLogin = document.getElementById("passwordLogin").value;

    const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailLogin, password: passwordLogin }),
    });

    const data = await response.json();

    if (!response.ok) {
      window.alert(data.message);
      return { success: false, message: data.message };
    }

    window.alert("LOGADO COM SUCESSO!");
    return { success: true, user: data.user };
  } catch (error) {
    console.error("Erro:", error.message);
  }
}

document.getElementById("verificarConta").addEventListener("click", (e) => {
  e.preventDefault();
  verificarUsuario().then((result) => console.log(result));
});

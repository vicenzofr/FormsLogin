async function verificarUsuario(){

    console.log("TESTE VERIFICACAO")
        try{
            const emailLogin = document.getElementById("emailLogin").value
            const passwordLogin = document.getElementById("passwordLogin").value

            const conteudo = JSON.stringify({
                email: emailLogin, 
                password:passwordLogin
            })
            
            // const response  = await fetch("http://localhost:4000/users", {
            //     method: "GET",
            //     headers: { "Content-Type": "application/json" },
            //     body: conteudo,
            // });  
            const response = await fetch(
                `http://localhost:4000/users?email=${encodeURIComponent(emailLogin)}&password=${encodeURIComponent(passwordLogin)}`
            );

            console.log("banco aberto")

            const data = await response.json()
           
            if (!data) {
                window.alert("Usuário não encontrado");
                return { success: false, message: "Usuário não encontrado" };
            }
            console.log(data)

            // console.log(data.password)
            // console.log(passwordLogin, "abu")

            if (data.password !== passwordLogin) {
            window.alert("Senha incorreta");
            return { success: false, message: "Senha incorreta" };
        }

            // Se a senha for verificada (aqui é um exemplo simples, use bcrypt para senhas reais)
            // const isCorrectPassword = password === registeredUser.senha;
            // if (!isCorrectPassword) {
            //     return { success: false, message: "Senha incorreta" };
            // }

            return { success: true, user: data, message:"DEU CERTO"};
        }catch(error){
            console.error("Erro:", error.message);
        }
    }

    document.getElementById("verificarConta").addEventListener("click", (e) => {
        e.preventDefault()
        verificarUsuario().then(result => console.log(result))
})  
function CreateAccount(){
    const email = document.getElementById("email")
    const password= document.getElementById("password")
    const formSubmit = document.getElementById("submit")

    console.log("TESTE")
    const addUser = async() =>{
        try{
            const conteudo = JSON.stringify({
                email: email.value, 
                password:password.value
            })
            console.log("Usuario adicionado: pre post ", conteudo)

            const response = await fetch("http://localhost:4000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: conteudo,
            });             

            if(!response.ok)throw new Error("Erro em adicionar o usuario")
            const data = await response.json()
            console.log("Usuario adicionado: pos post", data)
            window.alert("POS POST")
        }catch(error){
            console.error("Erro:", error.message);
        }
    }

    console.log("TESTE APOS O DB")

    email.onchange = function(){
        console.log("Teste email")
    }

    password.onchange = function(){
        console.log("Teste Senha")
    }

    formSubmit.onclick =  function(e){
        // window.alert("Pos-post")
        e.preventDefault();
        console.log("POS POST")
        addUser();
    }
}

CreateAccount();



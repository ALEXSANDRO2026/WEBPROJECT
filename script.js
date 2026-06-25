
document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("meuFormulario");

    if (formulario) {
        formulario.addEventListener("submit", function(event) {
  
            if (nome === "" || email === "") {
                alert("Por favor, preencha os campos obrigatórios.");
                return;
            }

            alert("Mensagem enviada! Cadastro realizado com sucesso no programa Farmácia ViverBem.");
            
            
            formulario.reset();
        });
    }
});
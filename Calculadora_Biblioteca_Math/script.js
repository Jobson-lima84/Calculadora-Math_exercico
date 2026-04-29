document.getElementById("botaoCalcular").addEventListener("click", function () {
    let campoTexto = document.getElementById("entradaNumero").value;
    let containerResultados = documento.getElementById("areaResultado");
    let num = parseFloat(campoTexto);

    if (isNaN(num)) {
        containerResultados.innerHTML = "<span style='color:red'>Erro: Digite um número válido.</span>";
        return;
    }

    let listaCalculos = [
        { desc: "Valor Absoluto (Math.abs)", res: Math.abs(num) },
        {desc: "Raiz Quadrada (Math.sqrt)", res: num >= 0 ? Math.sqrt(num).toFixed(4) : "Inválido"},
        {
            
        }
    ]
}
)
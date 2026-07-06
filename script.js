const campoCep = document.getElementById("cep");

campoCep.addEventListener("input", () => {

    let valor = campoCep.value.replace(/\D/g, "");

    if (valor.length > 8)
        valor = valor.substring(0, 8);

    if (valor.length > 5)
        valor = valor.replace(/^(\d{5})(\d)/, "$1-$2");

    campoCep.value = valor;

});

async function consultar() {

    const resultado = document.getElementById("resultado");

    let cep = campoCep.value.replace(/\D/g, "");

    if (cep.length !== 8) {

        resultado.innerHTML = `
            <h3 style="color:red;">
                Digite um CEP válido.
            </h3>
        `;

        return;

    }

    resultado.innerHTML = `
        <p>Consultando CEP...</p>
    `;

    try {

        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {

            throw new Error("Erro na consulta.");

        }

        const dados = await resposta.json();

        if (dados.erro) {

            resultado.innerHTML = `
                <h3 style="color:red;">
                    CEP não encontrado.
                </h3>
            `;

            return;

        }

        let html = `

            <h3>Endereço encontrado</h3>

            <p>

                <strong>${dados.logradouro || "Logradouro não informado"}</strong><br>

                ${dados.bairro || ""}<br>

                ${dados.localidade} - ${dados.uf}

            </p>

        `;

        if (CONFIG.cidadesDelivery.includes(dados.localidade)) {

            html += `

                <h2 style="color:green;">

                    ✅ Delivery disponível

                </h2>

                <p>

                    Sua região possui entrega rápida.

                </p>

                <a
                    href="https://wa.me/${CONFIG.whatsapp}?text=Olá! Consultei meu CEP (${dados.cep}) e minha região possui Delivery. Gostaria de fazer um orçamento."
                    target="_blank">

                    <button>

                        Pedir pelo WhatsApp

                    </button>

                </a>

            `;

        } else {

            html += `

                <h2 style="color:#F56A00;">

                    📦 Entrega via Mercado Livre

                </h2>

                <p>

                    Entregamos para todo o Brasil.

                </p>

                <a
                    href="${CONFIG.mercadoLivre}"
                    target="_blank">

                    <button>

                        Comprar no Mercado Livre

                    </button>

                </a>

            `;

        }

        resultado.innerHTML = html;

    } catch (erro) {

        resultado.innerHTML = `

            <h3 style="color:red;">

                Erro ao consultar o CEP.

            </h3>

            <p>

                Verifique sua conexão e tente novamente.

            </p>

        `;

        console.error(erro);

    }

}
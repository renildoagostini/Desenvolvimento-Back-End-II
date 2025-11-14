window.addEventListener("load", function() {
  createTr();
});

document.getElementById("btregistar").addEventListener("click", registrar);

async function statusServidor() {
  const URL = "http://localhost:3000";

  try {
    const response = await fetch(URL, {
      method: "GET",
      mode: "cors",
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "text/plain",
      },
    });

    const resposta = await response.text();
    console.log(resposta);
  } catch (error) {
    console.error("Ocorreu um erro:", error);
  }
}
statusServidor();

// Lista todos os produtos
async function listarProdutos() {
  const URL = "http://localhost:3000/produtos";
  try {
    const response = await fetch(URL, {
      method: "GET",
      mode: "cors",
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });

    const produtos = await response.json();
    console.log(produtos);
    return produtos;
  } catch (error) {
    console.error("Ocorreu um erro:", error);
  }
}

// Busca um produto pelo código
async function buscarProdutoPorCodigo(codigo) {
  const URL = "http://localhost:3000/produto?codigo=" + codigo;
  try {
    const response = await fetch(URL, {
      method: "GET",
      mode: "cors",
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });

    const produto = await response.json();
    return produto;
  } catch (error) {
    console.error("Ocorreu um erro:", error);
  }
}

// Salva (cadastra) um novo produto
async function salvar(produto) {
  const URL = "http://localhost:3000";
  try {
    const response = await fetch(URL, {
      method: "POST",
      mode: "cors",
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });

    const novoProduto = await response.json();
    return novoProduto;
  } catch (error) {
    console.error("Ocorreu um erro:", error);
  }
}

// Atualiza um produto existente
async function atualizar(codigo, produto) {
  const URL = "http://localhost:3000/" + codigo;
  try {
    const response = await fetch(URL, {
      method: "PUT",
      mode: "cors",
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });

    const produtoAlterado = await response.json();
    return produtoAlterado;
  } catch (error) {
    console.error("Ocorreu um erro:", error);
  }
}

// Exclui um produto pelo código
async function excluir(codigo) {
  const URL = "http://localhost:3000/" + codigo;

  const response = await fetch(URL, {
    method: "DELETE",
    mode: "cors",
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  });

  console.log(response);

  if (response.ok) {
    return true;
  } else {
    return false;
  }
}

const getTableBody = document.querySelector("tbody");

async function createTr() {
  const produtos = await listarProdutos();

  // Percorre a lista de produtos e
  // cria as linhas da tabela
  const tr = produtos
    .map((produto) => {
      return `<tr>
          <td>${produto.codigo}</td>  
          <td>${produto.descricao}</td>  
          <td>${produto.marca}</td>
          <td>${produto.valor}</td>
          <td>
            <button type="button" class="btn btn-secondary btn-sm" onclick="editar(${produto.codigo})">
              <i class="bi bi-pencil-square"></i>
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deletar(${produto.codigo})">
              <i class="bi bi-trash"></i>
            </button>
          </td>  
        </tr>`;
    })
    .join("");
  getTableBody.innerHTML = tr;
}

// Obtém as referências do formulário
const form = document.getElementById("formulario");
const nomeIdentificador = document.getElementById("identificador");
const descricaoForm = document.getElementById("descricao");
const marcaForm = document.getElementById("marca");
const valorForm = document.getElementById("valor");

// Função principal para registrar (cadastrar ou alterar)
function registrar() {
  const codigo = nomeIdentificador.value;

  // Verifica o tipo da operação:
  // se será cadastrar um novo registro ou alterar um existente
  if (codigo == "" || codigo == "0") {
    cadastrar();
  } else {
    alterar();
  }
}

// Cadastra um novo produto
async function cadastrar() {
  const produto = {
    codigo: 0, // O código será gerado pelo back-end
    descricao: descricaoForm.value,
    marca: marcaForm.value,
    valor: valorForm.value,
  };

  const novoProduto = await salvar(produto);
  console.log(novoProduto);

  // Atualiza os dados da tabela
  createTr();

  // Limpa o formulário
  form.reset();
}

// Altera um produto existente
async function alterar() {
  const produto = {
    codigo: nomeIdentificador.value,
    descricao: descricaoForm.value,
    marca: marcaForm.value,
    valor: valorForm.value,
  };

  console.log(produto);

  const produtoAlterado = await atualizar(produto.codigo, produto);
  console.log(produtoAlterado);

  // Atualiza os dados da tabela
  createTr();

  // Limpa o formulário
  form.reset();
}

// Edita um produto (preenche o formulário com os dados do produto)
async function editar(codigo) {
  const produto = await buscarProdutoPorCodigo(codigo);
  console.log(produto);

  nomeIdentificador.value = produto.codigo;
  descricaoForm.value = produto.descricao;
  marcaForm.value = produto.marca;
  valorForm.value = produto.valor;
}

// Exclui um produto
async function deletar(codigo) {
  const status = await excluir(codigo);

  if (status) {
    console.log("Registro excluído com sucesso");
  } else {
    console.log("Falha ao excluir o registro");
  }

  // Atualiza os dados da tabela
  createTr();
}

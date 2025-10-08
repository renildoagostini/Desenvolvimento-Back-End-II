import Produto from "./modelo/produtos";
import RepositorioProdutoImpl from "./repositorio/impl/repositorio-produto-impl";

const repositorio = new RepositorioProdutoImpl();

//Lista de todos os registro de produtos cadastrados
//console.log("##########Lista de Produtos##########")
//console.log(repositorio.listarTodos());


//Cria um novo registro do produto
//const incluirProduto = new Produto(
    //repositorio.obterProximoCodigo(),
    //"leite",
    //"xxx,",
    //5.75
//);

//Salva o registro do produto
//console.log("##########Salvar Produto##########");
//repositorio.salvar(incluirProduto);
//console.log(repositorio.listarTodos());

//Busca pelo ID
//console.log("-------- Buscar por ID ------");
//const buscaProduto = repositorio.buscarPorCodigo(1);
//console.log(buscaProduto);

//Atualizar registro
//console.log("-------- Atualizar Registro ------");
//buscaProduto.descricao = "arroz integral";
//buscaProduto.valor = 15.50;
///repositorio.atualizar(buscaProduto.codigo, buscaProduto);
//console.log(repositorio.listarTodos());

//Excluir Registro
//console.log("##########Excluir produto##########");
//repositorio.excluir(2);
//console.log(repositorio.listarTodos());

//Busca pelo Codigo
console.log("-------- Buscar por Código ------");
const buscaProduto = repositorio.buscarPorCodigo(1);
console.log(buscaProduto);




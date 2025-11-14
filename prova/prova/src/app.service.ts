import { Injectable } from '@nestjs/common';
import { Produto } from './modelo/produto';

@Injectable()
export class AppService {

  //Array de prodes
  private listaProdutos:Array<Produto> = [];

  constructor(){
    const prod1 = new Produto(1,'Arroz','Calafate', 21.90);
    const prod2 = new Produto(2,'Feijao','Carioca', 11.25);
    const prod3 = new Produto(3,'Acucar','Leste', 17.00);

    //Adiciona os objetos ao array
    this.listaProdutos.push(prod1, prod2, prod3);

    console.log(this.listaProdutos);
  }

  public listarTodos():Array<Produto>{
    return this.listaProdutos;
  } 

  public buscarPorCodigo(codigo:number): Produto {
    return this.listaProdutos.find(produto => produto.codigo == codigo)!;

  }

  public salvar(produto:Produto): Produto{  

    //Cria um novo registro
    const incluirProduto = new Produto(
      this.obterProximoCodigo(), 
      produto.descricao,
      produto.marca,
      produto.valor
    );

    this.listaProdutos.push(incluirProduto);    
    return incluirProduto;
  }

  public atualizar(codigo:number, produto:Produto): Produto{
    //Encontra o índice do registro que será atualizado
    let indice = this.listaProdutos.findIndex(
      produto => produto.codigo == codigo
    );

    //Atualiza o registro
    this.listaProdutos[indice] = produto;
    return produto;
  }

  public excluir(codigo:number): void{
    //Encontra o índice do registro que será removido
    let indice = this.listaProdutos.findIndex(
      produto => produto.codigo == codigo
    );

    //Remove o registo do array
    this.listaProdutos.splice(indice, 1);
  }

  //Apenas para simular a chave incremental do banco de dados
  //Retorna o próximo valor do identificado para que não 
  //haja duplicidade de identificadores
  public obterProximoCodigo(): number{
      
    if(this.listaProdutos.length == 0){
      return 1
    }else{
      //Obtém o último registro do array
      let ultimoRegistro = this.listaProdutos[
          this.listaProdutos.length - 1
      ];

      //Incrementa o identificador 
      //para ser usado um novo registro
      return ultimoRegistro.codigo + 1;
    }
  }
}

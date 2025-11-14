import { Injectable } from '@nestjs/common';
import { Livro } from './modelo/livro';

@Injectable()
export class AppService {
  private listaLivros: Livro[] = [];

  constructor() {
    const liv1 = new Livro(1, 'teste', 'O Senhor dos Aneis', 2008, 50.00);
    const liv2 = new Livro(2, 'teste', 'O Rei Leão', 2010, 40.00);
    const liv3 = new Livro(3, 'teste', 'Tropa de Elite', 2017, 30.00);

    this.listaLivros.push(liv1, liv2, liv3);
  }

  public listarTodos(): Livro[] {
    return this.listaLivros;
  }

  public buscarPorCodigo(codigo: number): Livro {
    const livro = this.listaLivros.find(l => l.codigo === codigo);
    if (!livro) {
      throw new Error(`Livro com código ${codigo} não encontrado.`);
    }
    return livro;
  }

  public salvar(livro: Livro): Livro {
    const incluirLivro = new Livro(
      this.obterProximoCodigo(),
      livro.isbn,
      livro.titulo,
      livro.ano,
      livro.preco
    );

    this.listaLivros.push(incluirLivro);
    return incluirLivro;
  }

  public atualizar(codigo: number, livro: Livro): Livro {
    const indice = this.listaLivros.findIndex(l => l.codigo === codigo);

    if (indice === -1) {
      throw new Error(`Livro com código ${codigo} não encontrado.`);
    }

    this.listaLivros[indice] = { ...livro, codigo };
    return this.listaLivros[indice];
  }

  public excluir(codigo: number): void {
    const indice = this.listaLivros.findIndex(l => l.codigo === codigo);

    if (indice === -1) {
      throw new Error(`Livro com código ${codigo} não encontrado.`);
    }

    this.listaLivros.splice(indice, 1);
  }

  private obterProximoCodigo(): number {
    if (this.listaLivros.length === 0) {
      return 1;
    }
    const ultimoRegistro = this.listaLivros[this.listaLivros.length - 1];
    return ultimoRegistro.codigo + 1;
  }
}

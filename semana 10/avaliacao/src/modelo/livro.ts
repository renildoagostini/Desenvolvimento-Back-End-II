export class Livro{
    codigo: number;
    isbn: string;
    titulo: string;
    ano: number;
    preco: number;

    constructor(codigo: number, isbn: string, titulo: string, ano: number, preco: number){
        this.codigo = codigo;
        this.isbn = isbn;
        this.titulo = titulo;
        this.ano = ano;
        this.preco = preco;
    }
}
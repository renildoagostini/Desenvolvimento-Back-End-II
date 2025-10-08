export default class Cliente{
    id: number;
    nome: string;
    email: string;
    anoNascimento: number;

    constructor(id: number, nome: string, email: string, anonascimento: number){
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.anoNascimento = anonascimento;
    }
}
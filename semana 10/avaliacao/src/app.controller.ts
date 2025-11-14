import { Controller, Get, Post, Put, Delete, Query, Body, Param, } from '@nestjs/common';
import { AppService } from './app.service';
import { Livro } from './modelo/livro';

@Controller()
export class AppController {

  constructor(private readonly appService: AppService) {}

  @Get() //Exemplo: http://localhost:3000
  getStatus(): string {
    return "O node está rodando: " + new Date();
  }

  @Get("/livros") //Exemplo: http://localhost:3000/livros
  listarTodosLivros():Array<Livro> {
    console.log("Entrou no método: listarTodosLivros "+ new Date());

    return this.appService.listarTodos();
  }

  @Get("/livro") //Exemplo: http://localhost:3000?codigo=1
  public buscarPorCodigo(@Query('codigo') codigo:number): Livro {
    console.log("Entrou no método: buscarPorCodigo "+ new Date());

    return this.appService.buscarPorCodigo(codigo);
  }

  @Post()
  public salvar(@Body() livro: Livro):Livro{
    console.log("Entrou no método: salvar");

    return this.appService.salvar(livro);
  }

  @Put(':codigo')
  public alterar(@Param('codigo') codigo: number, @Body() livro: Livro ) : Livro{
    console.log("Entrou no método: alterar "+ new Date());
      
    return this.appService.atualizar(codigo, livro);
  }

  @Delete(':codigo')
  public excluir(@Param('codigo') codigo: number){
    console.log("Entrou no método: delete "+ new Date());

    this.appService.excluir(codigo);
  }
}


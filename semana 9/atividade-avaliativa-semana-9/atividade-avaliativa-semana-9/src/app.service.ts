import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '<h1>Meu nome é Renildo Ribeiro Agostini</h1>';
  }
}

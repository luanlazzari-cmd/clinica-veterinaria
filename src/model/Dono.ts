import { Pessoa } from "./Pessoa";

export class Dono extends Pessoa {
  constructor(nome: string, cpf: string, telefone: string, email: string = "") {
    super(nome, cpf, telefone, email);
  }
}
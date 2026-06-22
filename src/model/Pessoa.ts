export declare class Pessoa {
  private _nome;
  private _cpf;
  private _telefone;
  private _email;
  constructor(_nome: string, _cpf: string, _telefone: string, _email: string);
  get nome(): string;
  get cpf(): string;
  get telefone(): string;
  get email(): string;
  static validarCPF(cpf: string): boolean;
}
export class Pessoa {
  constructor(
    private readonly _nome: string,
    private readonly _cpf: string,
    private _telefone: string,
    private _email: string
  ) {}

  get nome(): string {
    return this._nome;
  }

  get cpf(): string {
    return this._cpf;
  }

  get telefone(): string {
    return this._telefone;
  }

  get email(): string {
    return this._email;
  }

  atualizarContato(telefone: string, email: string): void {
    this._telefone = telefone;
    this._email = email;
  }

  static validarCPF(cpf: string): boolean {
    return cpf !== null && cpf.length === 11;
  }
}

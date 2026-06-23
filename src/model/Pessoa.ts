export class Pessoa {
  private _nome: string;
  private _cpf: string;
  private _telefone: string;
  private _email: string;

  public getNome(): string{
    return this._nome;
  }

  public getCpf(): string{
    return this._cpf;
  }

public getTelefone(): string{
    return this._telefone;
  }

  public getEmail(): string{
    return this._email;
  }


  constructor(nome: string, cpf: string, telefone: string, email: string) {
    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._email = email;
  }

  static validarCPF(cpf: string): boolean {
    return cpf !== null && cpf.length === 11;
  }
}

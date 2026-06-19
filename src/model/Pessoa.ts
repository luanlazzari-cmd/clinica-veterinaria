export class Pessoa {
  private _nome: string;
  private _cpf: string;
  private _telefone: string;
  private _email: string;

  public get nome(): string {
    return this._nome;
  }
  
  public get cpf(): string {
    return this._cpf;
  }
  
  public get telefone(): string {
    return this._telefone;
  }
  public set telefone(value: string) {
    this._telefone = value;
  }
  
  public get email(): string {
    return this._email;
  }
  public set email(value: string) {
    this._email = value;
  }

  constructor(nome: string, cpf: string, telefone: string, email: string) {
    //Garante que o cpf que for criado tenha as mesmas regras que o método validarCPF
    if (!Pessoa.validarCPF(cpf)) {
      throw new Error("CPF inválido. Deve conter exatamente 11 dígitos numéricos.");
    }

    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._email = email;
  }

  static validarCPF(cpf: string): boolean {
    return cpf !== null && cpf.trim().length === 11;
  }
}

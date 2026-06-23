export class Pessoa {
  private _nome: string;
  private _cpf: string;
  private _telefone: string;
  private _email: string;

  constructor(nome: string, cpf: string, telefone: string, email: string) {
    if (!Pessoa.validarCPF(cpf)) {
      throw new Error("CPF inválido: " + cpf);
    }
    if (!nome || nome.trim().length === 0) {
      throw new Error("Nome é obrigatório");
    }

    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._email = email;
  }

  get nome(): string {
    return this._nome;
  }

  get cpf(): string {
    return this._cpf;
  }

  get telefone(): string {
    return this._telefone;
  }

  set telefone(novoTelefone: string) {
    this._telefone = novoTelefone;
  }

  get email(): string {
    return this._email;
  }

  set email(novoEmail: string) {
    if (!novoEmail.includes("@")) {
      throw new Error("Email inválido: " + novoEmail);
    }
    this._email = novoEmail;
  }

  static validarCPF(cpf: string): boolean {
    return cpf !== null && cpf !== undefined && cpf.length === 11;
  }
}


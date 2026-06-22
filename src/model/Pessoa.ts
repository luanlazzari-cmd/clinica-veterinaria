export class Pessoa {
  private _nome: string;
  private _cpf: string;
  private _telefone: string;
  private _email: string;

  constructor(nome: string, cpf: string, telefone: string, email: string) {
    if (!Pessoa.validarCPF(cpf)) throw new Error("CPF inválido: " + cpf);
    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._email = email;
  }

  get nome(): string { return this._nome; }
  get cpf(): string { return this._cpf; }
  get telefone(): string { return this._telefone; }
  get email(): string { return this._email; }

  set telefone(valor: string) {
    if (!valor || valor.length < 8) throw new Error("Telefone inválido");
    this._telefone = valor;
  }

  set email(valor: string) {
    if (!valor || !valor.includes("@")) throw new Error("Email inválido");
    this._email = valor;
  }

  static validarCPF(cpf: string): boolean {
    return cpf !== null && cpf.length === 11;
  }
}
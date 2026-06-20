export class Pessoa {
  private _nome: string;
  private _cpf: string;
  private _telefone: string;
  private _email: string;

  constructor(nome: string, cpf: string, telefone: string, email: string) {
    if (!nome || nome.trim().length === 0) throw new Error("Nome é obrigatório.");
    
    // Usando o método de validação logo na criação do objeto (Fail-Fast)
    if (!Pessoa.validarCPF(cpf)) throw new Error("CPF inválido. Deve conter 11 dígitos numéricos.");
    
    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._email = email;
  }

  public get nome(): string { return this._nome; }
  public get cpf(): string { return this._cpf; }
  public get telefone(): string { return this._telefone; }
  public get email(): string { return this._email; }

  public atualizarTelefone(novoTelefone: string): void {
    if (!novoTelefone) throw new Error("Telefone inválido.");
    this._telefone = - novoTelefone;
  }

  public atualizarEmail(novoEmail: string): void {
    if (!novoEmail || !novoEmail.includes("@")) throw new Error("E-mail inválido.");
    this._email = novoEmail;
  }

  public static validarCPF(cpf: string): boolean {
    if (!cpf) return false;
    const cpfLimpo = cpf.replace(/\D/g, "");
    return cpfLimpo.length === 11;
  }
}
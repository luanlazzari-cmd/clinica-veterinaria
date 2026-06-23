export class Medicamento {
  private _nome: string;
  private _tipo: string;
  private _preco: number;
  private _quantidade: number;
  private _validade: string;

  constructor(
    nome: string,
    tipo: string,
    preco: number,
    quantidade: number,
    validade: string
  ) {
    this._nome = nome;
    this._tipo = tipo;
    this._preco = preco;
    this._quantidade = quantidade;
    this._validade = validade;
  }

  public getNome(): string {
    return this._nome;
  }

  public getTipo(): string {
    return this._tipo;
  }

  public getPreco(): number {
    return this._preco;
  }

  public getQuantidade(): number {
    return this._quantidade;
  }

  public setQuantidade(value: number): void {
    this._quantidade = value;
  }

  public getValidade(): string {
    return this._validade;
  }
}
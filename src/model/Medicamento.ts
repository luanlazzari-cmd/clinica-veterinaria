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

  get nome(): string {
    return this._nome;
  }

  get tipo(): string {
    return this._tipo;
  }

  get preco(): number {
    return this._preco;
  }

  get quantidade(): number {
    return this._quantidade;
  }

  get validade(): string {
    return this._validade;
  }

  reduzirQuantidade(qtd: number): void {
    this._quantidade -= qtd;
  }
}

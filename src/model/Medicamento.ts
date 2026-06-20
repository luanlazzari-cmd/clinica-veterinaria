export class Medicamento {
  private _nome: string;
  private _tipo: string;
  private _preco: number;
  private _quantidade: number;
  private _validade: Date; 

  constructor(nome: string, tipo: string, preco: number, quantidade: number, validadeStr: string) {
    if (preco < 0) throw new Error("Preço não pode ser negativo.");
    if (quantidade < 0) throw new Error("Quantidade não pode ser negativa.");

    this._nome = nome;
    this._tipo = tipo;
    this._preco = preco;
    this._quantidade = quantidade;
    this._validade = new Date(validadeStr);
  }

  public get nome(): string { return this._nome; }
  public get tipo(): string { return this._tipo; }
  public get preco(): number { return this._preco; }
  public get quantidade(): number { return this._quantidade; }
  public get validade(): Date { return this._validade; }

  public reduzirQuantidade(qtd: number): void {
    if (qtd <= 0) throw new Error("A quantidade de baixa deve ser maior que zero.");
    if (this._quantidade < qtd) throw new Error("Estoque insuficiente para " + this._nome);
    this._quantidade -= qtd;
  }
}
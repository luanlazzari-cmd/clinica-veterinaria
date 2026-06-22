export declare class Medicamento {
  private _nome;
  private _tipo;
  private _preco;
  private _quantidade;
  private _validade;
  constructor(_nome: string, _tipo: string, _preco: number, _quantidade: number, _validade: string);
  get nome(): string;
  get tipo(): string;
  get preco(): number;
  get quantidade(): number;
  get validade(): string;
  reduzirQuantidade(qtd: number): void;
}
export declare class Estoque {
  private readonly _itens;
  get itens(): readonly Medicamento[];
  adicionar(medicamento: Medicamento): void;
  darBaixa(nomeMedicamento: string, qtd: number): boolean;
  getItens(): readonly Medicamento[];
  imprimirEstoque(): void;
  alertarEstoqueBaixo(): void;
}

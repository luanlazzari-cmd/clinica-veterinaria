export class Medicamento {
  constructor(
    private readonly _nome: string,
    private readonly _tipo: string,
    private readonly _preco: number,
    private _quantidade: number,
    private readonly _validade: string
  ) {}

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

  baixar(qtd: number): void {
    this._quantidade -= qtd;
  }
}

export class Estoque {
  static Medicamento = Medicamento;

  private readonly _itens: Medicamento[] = [];

  adicionar(m: Medicamento): void {
    this._itens.push(m);
  }

  darBaixa(nomeMedicamento: string, qtd: number): boolean {
    for (const m of this._itens) {
      if (m.nome === nomeMedicamento) {
        try {
          if (m.quantidade < qtd) {
            throw new Error("Estoque insuficiente");
          }
          m.baixar(qtd);
          return true;
        } catch (e) {
          return false;
        }
      }
    }

    return false;
  }

  getItens(): readonly Medicamento[] {
    return [...this._itens];
  }

  imprimirEstoque(): void {
    console.log("===== ESTOQUE =====");
    for (const m of this._itens) {
      console.log(
        m.nome +
          " | " +
          m.tipo +
          " | Qtd: " +
          m.quantidade +
          " | Validade: " +
          m.validade +
          " | R$" +
          m.preco
      );
    }
  }

  alertarEstoqueBaixo(): void {
    for (const m of this._itens) {
      if (m.quantidade < 5) {
        console.log("ALERTA: estoque baixo para " + m.nome);
      }
    }
  }
}

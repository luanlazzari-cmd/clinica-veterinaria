export class Medicamento {
  private readonly _nome: string;
  private readonly _tipo: string;
  private readonly _preco: number;
  private _quantidade: number;
  private readonly _validade: string;

  constructor(
    nome: string | null | undefined,
    tipo: string | null | undefined,
    preco: number,
    quantidade: number,
    validade: string | null | undefined
  ) {
    if (nome == null || nome.trim().length === 0) {
      throw new Error("Nome do medicamento obrigatório");
    }

    if (tipo == null || tipo.trim().length === 0) {
      throw new Error("Tipo do medicamento obrigatório");
    }

    if (!Number.isFinite(preco) || preco < 0) {
      throw new Error("Preço do medicamento inválido");
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) {
      throw new Error("Quantidade do medicamento inválida");
    }

    if (validade == null || validade.trim().length === 0) {
      throw new Error("Validade do medicamento obrigatória");
    }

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

  baixar(qtd: number): void {
    if (!Number.isInteger(qtd) || qtd <= 0) {
      throw new Error("Quantidade de baixa inválida");
    }

    if (qtd > this._quantidade) {
      throw new Error("Estoque insuficiente");
    }

    this._quantidade -= qtd;
  }
}

export class Estoque {
  static Medicamento = Medicamento;

  private readonly _itens: Medicamento[] = [];

  adicionar(m: Medicamento): void {
    this._itens.push(m);
  }

  darBaixa(nomeMedicamento: string | null | undefined, qtd: number): boolean {
    if (nomeMedicamento == null || nomeMedicamento.trim().length === 0) {
      return false;
    }

    if (!Number.isInteger(qtd) || qtd <= 0) {
      return false;
    }

    for (const m of this._itens) {
      if (m.nome === nomeMedicamento) {
        if (m.quantidade < qtd) {
          return false;
        }

        m.baixar(qtd);
        return true;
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

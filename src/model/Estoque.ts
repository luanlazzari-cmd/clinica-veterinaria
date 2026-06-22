export class Estoque {
  static Medicamento = class {
    nome: string;
    tipo: string;
    preco: number;
    quantidade: number;
    validade: string;

    constructor(
      nome: string,
      tipo: string,
      preco: number,
      quantidade: number,
      validade: string
    ) {
      this.nome = nome;
      this.tipo = tipo;
      this.preco = preco;
      this.quantidade = quantidade;
      this.validade = validade;
    }
  };

  private itens: InstanceType<typeof Estoque.Medicamento>[] = [];

  adicionar(m: InstanceType<typeof Estoque.Medicamento>): void {
    this.itens.push(m);
  }

  remover(nome: string): boolean {
    const index = this.itens.findIndex(m => m.nome === nome);
    if (index !== -1) {
      this.itens.splice(index, 1);
      return true;
    }
    return false;
  }

  darBaixa(nomeMedicamento: string, qtd: number): boolean {
    for (const m of this.itens) {
      if (m.nome === nomeMedicamento) {
        if (m.quantidade < qtd) {
          return false;
        }
        m.quantidade -= qtd;
        return true;
      }
    }
    return false;
  }

  getItens(): InstanceType<typeof Estoque.Medicamento>[] {
    return [...this.itens];
  }

  imprimirEstoque(): void {
    console.log("===== ESTOQUE =====");
    for (const m of this.itens) {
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
    for (const m of this.itens) {
      if (m.quantidade < 5) {
        console.log("ALERTA: estoque baixo para " + m.nome);
      }
    }
  }
}
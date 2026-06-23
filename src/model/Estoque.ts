import { Medicamento } from "./Medicamento";

export class Estoque {
  private _itens: Medicamento[] = [];

  adicionar(m: Medicamento): void {
    this._itens.push(m);
  }

  darBaixa(nomeMedicamento: string, qtd: number): boolean {
    if (qtd <= 0) return false;

    for (const m of this._itens) {
      if (m.getNome() === nomeMedicamento) {
        if (m.getQuantidade() < qtd) {
          return false;
        }

        m.setQuantidade(m.getQuantidade() - qtd);
        return true;
      }
    }

    return false;
  }

  getItens(): Medicamento[] {
    return this._itens;
  }

  imprimirEstoque(): void {
    console.log("===== ESTOQUE =====");

    for (const m of this._itens) {
      console.log(
        `${m.getNome()} | ${m.getTipo()} | Qtd: ${m.getQuantidade()} | Validade: ${m.getValidade()} | R$${m.getPreco()}`
      );
    }
  }

  alertarEstoqueBaixo(): void {
    for (const m of this._itens) {
      if (m.getQuantidade() < 5) {
        console.log("ALERTA: estoque baixo para " + m.getNome());
      }
    }
  }
}
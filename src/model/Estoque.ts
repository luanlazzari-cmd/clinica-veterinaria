import { Medicamento } from "./Medicamento";

export class Estoque {
  private _itens: Medicamento[] = [];

  adicionar(medicamento: Medicamento): void {
    this._itens.push(medicamento);
  }

  darBaixa(nomeMedicamento: string, quantidade: number): boolean {
    for (const m of this._itens) {
      if (m.nome === nomeMedicamento) {
        if (m.quantidade < quantidade) {
          return false;
        }
        m.quantidade -= quantidade;
        return true;
      }
    }

    return false;
  }

  getItens(): Medicamento[] {
    //Retorna uma cópia para o mundo externo não destruir o estoque real
    return [...this._itens];
  }

  imprimirEstoque(): string {
    let resultado = "===== ESTOQUE =====\n";
    for (const m of this._itens) {
      resultado += `${m.nome} | ${m.tipo} | Qtd: ${m.quantidade} | Validade: ${m.validade} | R$${m.preco}\n`;
    }

    return resultado;
  }

  alertarEstoqueBaixo(): string[] {
    const alertas: string[] = [];
    for (const m of this._itens) {
      if (m.quantidade < 5) {
        alertas.push("ALERTA: estoque baixo para " + m.nome);
      }
    }
    return alertas;
  }
}

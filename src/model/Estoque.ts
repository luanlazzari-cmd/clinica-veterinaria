import { Medicamento } from "./Medicamento";

export class Estoque {
  private _itens: Medicamento[] = [];
  public adicionar(m: Medicamento): void {
    if (!m) throw new Error("Medicamento inválido.");
    this._itens.push(m);
  }
  public darBaixa(nomeMedicamento: string, qtd: number): boolean {
    const medicamento = this._itens.find(m => m.nome === nomeMedicamento);
    if (!medicamento) return false;

    try {
      medicamento.reduzirQuantidade(qtd);
      return true;
    } catch (e) {
      return false;
    }
  }
  public getItens(): ReadonlyArray<Medicamento> {
    return this._itens;
  }
}
export type TipoMedicamento = "antibiotico" | "anti-inflamatorio" | "vacina" | "analgesico" | "pomada";

//Classe medicamento é declarada fora para o TypeScript aceitar o encapsulamento como private
class Medicamento {
    private _nome: string;
    private _tipo: TipoMedicamento;
    private _preco: number;
    private _quantidade: number;
    private _validade: string;

    public get nome(): string {
      return this._nome;
    }
    
    public get tipo(): TipoMedicamento {
      return this._tipo;
    }
    
    public get preco(): number {
      return this._preco;
    }
    public set preco(value: number) {
      if (value < 0) throw new Error("Preço não pode ser negativo");
      this._preco = value;
    }
  
    public get quantidade(): number {
      return this._quantidade;
    }
    public set quantidade(value: number) {
      if (value < 0) throw new Error("Quantidade não pode ser negativa");
      this._quantidade = value;
    }
    
    public get validade(): string {
      return this._validade;
    }

    constructor(
      nome: string,
      tipo: TipoMedicamento,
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
  };

export class Estoque {
  //mantém a compatibilidade com o outro arquivo do projeto
  static Medicamento = Medicamento

  private _itens: Medicamento[] = [];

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
          m.quantidade -= qtd;
          return true;
        } catch (e) {
          return false;
        }
      }
    }

    return false;
  }

  getItens(): Medicamento[] {
    //Retorna uma cópia para o mundo externo não destruir o estoque real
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

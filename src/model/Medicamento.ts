export type TipoMedicamento = "antibiotico" | "anti-inflamatorio" | "vacina" | "analgesico" | "pomada";

export class Medicamento {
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
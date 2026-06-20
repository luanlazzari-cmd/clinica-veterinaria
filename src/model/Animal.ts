// 1. Definição dos tipos conhecidos que o TypeScript precisa reconhecer
export type Especie = "cachorro" | "gato" | "passaro" | "reptil";
export type Porte = "pequeno" | "medio" | "grande";
export interface Dono {
  nome: string;
  telefone: string;
  cpf: string;
}
export class Animal {

  private _nome: string;
  private _idade: number;
  private _peso: number;
  private _especie: Especie;
  private _porte: Porte;
  private _dono: Dono;
  private _raca: string;
  private _vacinado: boolean;
  private _ehCastrado?: boolean;
  private _pelagem?: string;
  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: Especie,
    porte: Porte,
    dono: Dono,
    raca: string,
    vacinado: boolean,
    ehCastrado?: boolean,
    pelagem?: string
  ) {
    this._nome = nome;
    this._idade = idade;
    this._peso = peso;
    this._especie = especie;
    this._porte = porte;
    this._dono = dono;
    this._raca = raca;
    this._vacinado = vacinado;
    this._ehCastrado = ehCastrado;
    this._pelagem = pelagem;
  }
  public get nome(): string { return this._nome; }
  public get especie(): Especie { return this._especie; }
  public get porte(): Porte { return this._porte; }
  public get peso(): number { return this._peso; }
  public get dono(): Dono { return this._dono; }
  public getCategoriaVacina(): string {
    let categoria = "";
    
    if (this._especie === "cachorro") {
      if (this._porte === "pequeno") categoria = "V8-pequeno";
      else if (this._porte === "medio") categoria = "V8-medio";
      else categoria = "V10-grande";
    } else if (this._especie === "gato") {
      categoria = "V4-felino";
    }

    if (categoria && this._especie === "cachorro") {
      categoria += this._vacinado ? "-reforco" : "-primaria";
    }

    return categoria || "Geral";
  }
}
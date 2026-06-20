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
  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: Especie,
    porte: Porte,
    dono: Dono
  ) {
    if (idade < 0) throw new Error("Idade não pode ser negativa.");
    if (peso <= 0) throw new Error("Peso deve ser maior que zero.");
    this._nome = nome;
    this._idade = idade;
    this._peso = peso;
    this._especie = especie;
    this._porte = porte;
    this._dono = dono;
  }
  public get nome(): string { return this._nome; }
  public get especie(): Especie { return this._especie; }
  public get porte(): Porte { return this._porte; }
  public get peso(): number { return this._peso; }
  public get idade(): number { return this._idade; }
  public get dono(): Dono { return this._dono; }
  public alterarPeso(novoPeso: number): void {
    if (novoPeso <= 0) throw new Error("Peso inválido.");
    this._peso = novoPeso;
  }
  public fazerAniversario(): void {
    this._idade++;
  }
  public getCategoriaVacina(): string {
    if (this._especie === "cachorro") {
      if (this._porte === "pequeno") return "V8-pequeno";
      if (this._porte === "medio") return "V8-medio";
      return "V10-grande";
    } 
    if (this._especie === "gato") {
      return "V4-felino";
    }
    return "Geral";
  }
}
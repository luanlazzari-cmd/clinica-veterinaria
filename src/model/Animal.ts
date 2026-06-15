type Especie = "cachorro" | "gato" | "passaro" | "reptil";
export type Porte = "pequeno" | "medio" | "grande";

export class Animal {
  private _nome: string;
  private _idade: number;
  private _peso: number;
  private _especie: Especie;
  private _porte: Porte;
  private _nomeDono: string;
  private _telefoneDono: string;
  private _cpfDono: string;

  //setters só são utilizados em atributos que faz sentido mudar. Idade, peso e telefone mudam com o tempo, portanto recebem GET e SET.
  public get nome(): string {
    return this._nome;
  }
  
  public get idade(): number {
    return this._idade;
  }
  public set idade(value: number) {
    if (value < 0) throw new Error("Idade inválida");
    this._idade = value;
  }
  
  public get peso(): number {
    return this._peso;
  }
  public set peso(value: number) {
    if (value <= 0) throw new Error("Peso deve ser maior que zero");
    this._peso = value;
  }
  
  public get especie(): Especie {
    return this._especie;
  }
  
  public get porte(): Porte {
    return this._porte;
  }
  
  public get nomeDono(): string {
    return this._nomeDono;
  }
  
  public get telefoneDono(): string {
    return this._telefoneDono;
  }
  public set telefoneDono(value: string) {
    this._telefoneDono = value;
  }
  
  public get cpfDono(): string {
    return this._cpfDono;
  }

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: Especie,
    porte: Porte,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string
  ) {
    this._nome = nome;
    this._idade = idade;
    this._peso = peso;
    this._especie = especie;
    this._porte = porte;
    this._nomeDono = nomeDono;
    this._telefoneDono = telefoneDono;
    this._cpfDono = cpfDono;
  }

  getCategoriaVacina(): string {
    if (this._especie === "cachorro") {
      if (this._porte === "pequeno") return "V8-pequeno";
      if (this._porte === "medio") return "V8-medio";
      return "V10-grande";
    } else if (this._especie === "gato") {
      return "V4-felino";
    }

    return "";
  }

  imprimirFicha(): void {
    console.log("========== FICHA DO ANIMAL ==========");
    console.log("Nome   : " + this._nome);
    console.log("Espécie: " + this._especie);
    console.log("Porte  : " + this._porte);
    console.log("Peso   : " + this._peso + " kg");
    console.log("Idade  : " + this._idade + " anos");
    console.log(
      "Dono   : " +
        this._nomeDono +
        " | CPF: " +
        this._cpfDono +
        " | Tel: " +
        this._telefoneDono
    );
    console.log("=====================================");
  }
}

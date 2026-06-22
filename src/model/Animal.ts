type Especie = "cachorro" | "gato" | "passaro" | "reptil";
type Porte = "pequeno" | "medio" | "grande";

export class Animal {
  constructor(
    private readonly _nome: string,
    private readonly _idade: number,
    private readonly _peso: number,
    private readonly _especie: string,
    private readonly _porte: string,
    private readonly _nomeDono: string,
    private readonly _telefoneDono: string,
    private readonly _cpfDono: string
  ) {}

  get nome(): string {
    return this._nome;
  }

  get idade(): number {
    return this._idade;
  }

  get peso(): number {
    return this._peso;
  }

  get especie(): string {
    return this._especie;
  }

  get porte(): string {
    return this._porte;
  }

  get nomeDono(): string {
    return this._nomeDono;
  }

  get telefoneDono(): string {
    return this._telefoneDono;
  }

  get cpfDono(): string {
    return this._cpfDono;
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

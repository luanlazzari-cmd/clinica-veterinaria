export enum Especie {
  Cachorro = "cachorro",
  Gato = "gato",
  Passaro = "passaro",
  Reptil = "reptil",
}

export enum Porte {
  Pequeno = "pequeno",
  Medio = "medio",
  Grande = "grande",
}

export class Animal {
  constructor(
    private readonly _nome: string,
    private readonly _idade: number,
    private readonly _peso: number,
    private readonly _especie: Especie,
    private readonly _porte: Porte,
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

  get especie(): Especie {
    return this._especie;
  }

  get porte(): Porte {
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
    if (this._especie === Especie.Cachorro) {
      if (this._porte === Porte.Pequeno) return "V8-pequeno";
      if (this._porte === Porte.Medio) return "V8-medio";
      return "V10-grande";
    } else if (this._especie === Especie.Gato) {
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

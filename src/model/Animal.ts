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

export abstract class Animal {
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

  abstract getCategoriaVacina(): string;
}

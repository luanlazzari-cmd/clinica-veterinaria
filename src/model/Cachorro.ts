import { Animal, Porte } from "./Animal";
import { Pessoa } from "./Pessoa";
export declare class Cachorro extends Animal {
  private readonly _raca;
  private readonly _vacinado;
  constructor(nome: string, idade: number, peso: number, porte: Porte, _raca: string, _vacinado: boolean, dono: Pessoa);
  get raca(): string;
  get vacinado(): boolean;
  getCategoriaVacina(): string;
  imprimirFicha(): void;
}

import { Animal } from "./Animal";
import { Pessoa } from "./Pessoa";
export declare class Gato extends Animal {
  private _ehCastrado;
  private _pelagem;
  constructor(nome: string, idade: number, peso: number, _ehCastrado: boolean, _pelagem: string, dono: Pessoa);
  get ehCastrado(): boolean;
  get pelagem(): string;
  getCategoriaVacina(): string;
}

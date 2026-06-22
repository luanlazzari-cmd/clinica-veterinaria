import { Pessoa } from "./Pessoa";
export type Especie = "cachorro" | "gato" | "passaro" | "reptil";
export type Porte = "pequeno" | "medio" | "grande";
export declare abstract class Animal {
  private _nome;
  private _idade;
  private _peso;
  private _especie;
  private _porte;
  private readonly _dono;
  constructor(_nome: string, _idade: number, _peso: number, _especie: Especie, _porte: Porte, _dono: Pessoa);
  get nome(): string;
  get idade(): number;
  get peso(): number;
  get especie(): Especie;
  get porte(): Porte;
  get dono(): Pessoa;
  abstract getCategoriaVacina(): string;
  imprimirFicha(): void;
}

import { Animal } from "./Animal";
export declare class Consulta {
  private readonly _id;
  private readonly _animal;
  private readonly _veterinario;
  private readonly _dataHora;
  private readonly _valorConsulta;
  private _status;
  private _motivoCancelamento?;
  private _formaPagamento?;
  private _pago;
  constructor(_id: number, _animal: Animal, _veterinario: string, _dataHora: Date, _valorConsulta: number);
  get id(): number;
  get animal(): Animal;
  get veterinario(): string;
  get dataHora(): Date;
  get status(): string;
  get motivoCancelamento(): string | undefined;
  get valorConsulta(): number;
  get formaPagamento(): string | undefined;
  get pago(): boolean;
  registrarPagamento(forma: string): void;
  cancelar(motivo: string): void;
  imprimirResumo(): void;
}

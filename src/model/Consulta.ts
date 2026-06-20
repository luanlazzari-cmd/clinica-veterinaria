import { Animal } from "./Animal";


export type StatusConsulta = "agendada" | "realizada" | "cancelada";
export type FormaPagamento = "pix" | "cartao" | "dinheiro";

export class Consulta {
  private _id: number;
  private _animal: Animal;
  private _veterinario: string; 
  private _dataHora: Date;
  private _status: StatusConsulta;
  private _motivoCancelamento?: string;
  private _valorConsulta: number;
  private _formaPagamento?: FormaPagamento;
  private _pago: boolean;
  constructor(
    id: number,
    animal: Animal,
    veterinario: string,
    dataHora: Date,
    valorConsulta: number
  ) {
    if (!animal) throw new Error("O animal da consulta é obrigatório.");
    if (valorConsulta < 0) throw new Error("O valor da consulta não pode ser negativo.");
    if (!veterinario || veterinario.trim().length === 0) {
      throw new Error("O nome do veterinário é obrigatório.");
    }
    this._id = id;
    this._animal = animal;
    this._veterinario = veterinario;
    this._dataHora = dataHora;
    this._valorConsulta = valorConsulta;
    this._status = "agendada";
    this._pago = false;
  }
  public get id(): number { return this._id; }
  public get animal(): Animal { return this._animal; }
  public get veterinario(): string { return this._veterinario; }
  public get dataHora(): Date { return this._dataHora; }
  public get status(): StatusConsulta { return this._status; }
  public get motivoCancelamento(): string | undefined { return this._motivoCancelamento; }
  public get valorConsulta(): number { return this._valorConsulta; }
  public get formaPagamento(): FormaPagamento | undefined { return this._formaPagamento; }
  public get pago(): boolean { return this._pago; }
  public registrarPagamento(forma: FormaPagamento): void {
    if (this._pago) throw new Error("Esta consulta já foi paga.");
    if (this._status === "cancelada") throw new Error("Não é possível pagar uma consulta cancelada.");
    
    this._formaPagamento = forma;
    this._pago = true;
    this._status = "realizada";
  }
  public cancelar(motivo: string): void {
    if (!motivo || motivo.trim().length === 0) {
      throw new Error("É necessário informar o motivo do cancelamento.");
    }
    if (this._pago) throw new Error("Não é possível cancelar uma consulta que já foi paga.");
    this._status = "cancelada";
    this._motivoCancelamento = motivo;
  }
}

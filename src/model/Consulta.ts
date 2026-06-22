import { Animal } from "./Animal";

export enum StatusConsulta {
  Agendada = "agendada",
  Cancelada = "cancelada",
  Finalizada = "finalizada",
}

export enum FormaPagamento {
  Pix = "pix",
  Cartao = "cartao",
  Dinheiro = "dinheiro",
}

export class Consulta {
  private readonly _id: number;
  private readonly _animal: Animal;
  private readonly _veterinario: string;
  private readonly _dataHora: Date;
  private _status: StatusConsulta;
  private _motivoCancelamento?: string;
  private readonly _valorConsulta: number;
  private _formaPagamento?: FormaPagamento;
  private _pago: boolean;

  constructor(
    id: number,
    animal: Animal | null | undefined,
    veterinario: string | null | undefined,
    dataHora: Date | null | undefined,
    valorConsulta: number
  ) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID da consulta inválido");
    }

    if (animal == null) {
      throw new Error("Animal obrigatório");
    }

    if (veterinario == null || veterinario.trim().length === 0) {
      throw new Error("Veterinário obrigatório");
    }

    if (!(dataHora instanceof Date) || Number.isNaN(dataHora.getTime())) {
      throw new Error("Data da consulta inválida");
    }

    if (!Number.isFinite(valorConsulta) || valorConsulta < 0) {
      throw new Error("Valor da consulta inválido");
    }

    this._id = id;
    this._animal = animal;
    this._veterinario = veterinario;
    this._dataHora = dataHora;
    this._valorConsulta = valorConsulta;
    this._status = StatusConsulta.Agendada;
    this._pago = false;
  }

  get id(): number {
    return this._id;
  }

  get animal(): Animal {
    return this._animal;
  }

  get veterinario(): string {
    return this._veterinario;
  }

  get dataHora(): Date {
    return this._dataHora;
  }

  get status(): StatusConsulta {
    return this._status;
  }

  get motivoCancelamento(): string | undefined {
    return this._motivoCancelamento;
  }

  get valorConsulta(): number {
    return this._valorConsulta;
  }

  get formaPagamento(): FormaPagamento | undefined {
    return this._formaPagamento;
  }

  get pago(): boolean {
    return this._pago;
  }

  registrarPagamento(forma: FormaPagamento): void {
    this._formaPagamento = forma;
    this._pago = true;
  }

  cancelar(motivo: string | null | undefined): void {
    if (motivo == null || motivo.trim().length === 0) {
      throw new Error("Motivo de cancelamento obrigatório");
    }

    this._status = StatusConsulta.Cancelada;
    this._motivoCancelamento = motivo;
  }

  finalizar(): void {
    this._status = StatusConsulta.Finalizada;
  }

  imprimirResumo(): void {
    console.log(
      "[Consulta #" +
        this._id +
        "] " +
        this._animal.nome +
        " | Vet: " +
        this._veterinario +
        " | Status: " +
        this._status +
        " | Valor: R$" +
        this._valorConsulta +
        " | Pago: " +
        (this._pago ? "Sim" : "Não")
    );
  }
}

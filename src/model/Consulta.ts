import { Animal } from "./Animal";

export class Consulta {
  private _id: number;
  private _animal: Animal;
  private _veterinario: string;
  private _dataHora: Date;
  private _status: string;
  private _motivoCancelamento?: string | undefined;
  private _valorConsulta: number;
  private _formaPagamento?: string | undefined;
  private _pago: boolean;

  public get id(): number {
    return this._id;
  }

  public get animal(): Animal {
    return this._animal;
  }

  public get veterinario(): string {
    return this._veterinario;
  }

  public get dataHora(): Date {
    return this._dataHora;
  }

  public get status(): string {
    return this._status;
  }
  
  public get motivoCancelamento(): string | undefined {
    return this._motivoCancelamento;
  }
  
  public get valorConsulta(): number {
    return this._valorConsulta;
  }

  public get formaPagamento(): string | undefined {
    return this._formaPagamento;
  }

  public get pago(): boolean {
    return this._pago;
  }

  constructor(
    id: number,
    animal: Animal,
    veterinario: string,
    dataHora: Date,
    valorConsulta: number
  ) {
    try {
      if (animal === null) throw new Error("Animal não pode ser nulo");
      if (valorConsulta < 0) throw new Error("Valor da consulta não pode ser negativo");
      if (!veterinario || veterinario.trim().length === 0)
        throw new Error("Veterinário é obrigatório");
    } catch (e) {
      console.log("Aviso: " + (e as Error).message);
    }

    this._id = id;
    this._animal = animal;
    this._veterinario = veterinario;
    this._dataHora = dataHora;
    this._valorConsulta = valorConsulta;
    this._status = "agendada";
    this._pago = false;
  }

  registrarPagamento(forma: string): void {
    if (this._pago) {
      throw new Error("Esta consulta já foi paga.");
    }

    if (
      forma === "pix" ||
      forma === "cartao" ||
      forma === "dinheiro"
    ) {
      this._formaPagamento = forma;
      this._pago = true;
    } else {
      throw new Error("Forma de pagamento inválida: " + forma);
    }
  }

  cancelar(motivo: string): void {
    if (this._status === "cancelada") {
      throw new Error("Esta consulta já está cancelada.");
    }

    this._status = "cancelada";
    this._motivoCancelamento = motivo;
  }

  //método para mudar o status
  public finalizar(): void {
  this._status = "finalizada";
}

  imprimirResumo(): void {
    console.log(
      "[Consulta #" +
        this.id +
        "] " +
        this.animal.nome +
        " | Vet: " +
        this.veterinario +
        " | Status: " +
        this.status +
        " | Valor: R$" +
        this.valorConsulta +
        " | Pago: " +
        (this.pago ? "Sim" : "Não")
    );
  }
}

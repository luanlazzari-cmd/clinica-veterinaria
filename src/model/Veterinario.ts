import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";

export type EspecialidadeVet = "clinico" | "cirurgiao";
export type TipoConsulta = "rotina" | "emergencia";

export class Veterinario extends Pessoa {
  private _crmv: string;
  private _especialidade: EspecialidadeVet;
  private _historicoConsultas: Consulta[] = [];
  private _disponivel: boolean = true;

  public get crmv(): string {
    return this._crmv;
  }
  
  public get especialidade(): EspecialidadeVet {
    return this._especialidade;
  }
  
  //retorna uma cópia segura
  public get historicoConsultas(): Consulta[] {
    return [...this._historicoConsultas];
  }

  public get disponivel(): boolean {
    return this._disponivel;
  }

  // Permite alterar a disponibilidade de forma encapsulada
  public set disponivel(value: boolean) {
    this._disponivel = value;
  }

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: EspecialidadeVet
  ) {
    super(nome, cpf, telefone, email);

    if (!crmv || crmv.trim().length === 0) throw new Error("CRMV obrigatório");
    if (!especialidade || especialidade.trim().length === 0) throw new Error("Especialidade obrigatória");

    this._crmv = crmv;
    this._especialidade = especialidade;
  }

  calcularValorConsulta(tipoConsulta: TipoConsulta): number {
    if (this._especialidade === "clinico") {
      if (tipoConsulta === "rotina") return 150.0;
      if (tipoConsulta === "emergencia") return 300.0;
    } else if (this._especialidade === "cirurgiao") {
      if (tipoConsulta === "rotina") return 250.0;
      if (tipoConsulta === "emergencia") return 500.0;
    }

    return 0.0;
  }

  finalizarConsulta(c: Consulta): void {
    if (!c) throw new Error("Consulta inválida");

    c.finalizar(); //agora respeita o encapsulamento de Consulta
    this._historicoConsultas.push(c);
    this._disponivel = true;
  }
}

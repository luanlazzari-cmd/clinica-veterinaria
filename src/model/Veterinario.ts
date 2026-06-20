import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";

export type EspecialidadeVet = "clinico" | "cirurgiao";
export type TipoConsulta = "rotina" | "emergencia";

export class Veterinario extends Pessoa {
  private _crmv: string;
  private _especialidade: EspecialidadeVet;
  private _historicoConsultas: Consulta[] = [];
  private _disponivel: boolean = true;

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: EspecialidadeVet
  ) {
    super(nome, cpf, telefone, email);
    if (!crmv || crmv.trim().length === 0) throw new Error("CRMV obrigatório.");
    
    this._crmv = crmv;
    this._especialidade = especialidade || "clinico";
  }

  public get crmv(): string { return this._crmv; }
  public get especialidade(): EspecialidadeVet { return this._especialidade; }
  public get disponivel(): boolean { return this._disponivel; }
  
  public get historicoConsultas(): ReadonlyArray<Consulta> {
    return this._historicoConsultas;
  }

  public alterarDisponibilidade(status: boolean): void {
    this._disponivel = status;
  }

  public calcularValorConsulta(tipoConsulta: TipoConsulta): number {
    if (this._especialidade === "clinico") {
      return tipoConsulta === "rotina" ? 150.0 : 300.0;
    } 
    
    if (this._especialidade === "cirurgiao") {
      return tipoConsulta === "rotina" ? 250.0 : 500.0;
    }

    return 0.0;
  }

  public adicionarConsultaAoHistorico(consulta: Consulta): void {
    if (!consulta) throw new Error("Consulta inválida.");
    
    this._historicoConsultas.push(consulta);
    this._disponivel = true;
  }
}
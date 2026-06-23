import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";
import { Especialidade } from "./Especialidade";
import { TipoConsulta } from "./TipoConsulta";

const TABELA_PRECOS: Record<Especialidade, Record<TipoConsulta, number>> = {
  [Especialidade.Clinico]: {
    [TipoConsulta.Rotina]: 150.0,
    [TipoConsulta.Emergencia]: 300.0,
  },
  [Especialidade.Cirurgiao]: {
    [TipoConsulta.Rotina]: 250.0,
    [TipoConsulta.Emergencia]: 500.0,
  },
};

export class Veterinario extends Pessoa {
  crmv: string;
  especialidade: Especialidade;
  historicoConsultas: Consulta[] = [];
  disponivel: boolean = true;

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: Especialidade) {
    super(nome, cpf, telefone, email);
    this.crmv = crmv;
    this.especialidade = especialidade;
  }

  calcularValorConsulta(tipoConsulta: TipoConsulta): number {
    return TABELA_PRECOS[this.especialidade]?.[tipoConsulta] ?? 0.0;
  }

  finalizarConsulta(c: Consulta): void {
    c.status = "finalizada";
    this.historicoConsultas.push(c);
    this.disponivel = true;
  }
}

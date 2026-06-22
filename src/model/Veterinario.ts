import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";
import { EspecialidadeVet, StatusConsulta } from "../types/enums";

export class Veterinario extends Pessoa {
  crmv: string;
  especialidade: EspecialidadeVet;
  historicoConsultas: Consulta[] = [];
  disponivel: boolean = true;

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: EspecialidadeVet
  ) {
    super(nome, cpf, telefone, email);
    this.crmv = crmv;
    this.especialidade = especialidade;
  }

  calcularValorConsulta(tipoConsulta: string): number {
    if (this.especialidade === EspecialidadeVet.CLINICO) {
      if (tipoConsulta === "rotina") return 150.0;
      if (tipoConsulta === "emergencia") return 300.0;
    } else if (this.especialidade === EspecialidadeVet.CIRURGIAO) {
      if (tipoConsulta === "rotina") return 250.0;
      if (tipoConsulta === "emergencia") return 500.0;
    }

    return 0.0;
  }

  finalizarConsulta(c: Consulta): void {
    c.status = StatusConsulta.FINALIZADA;
    this.historicoConsultas.push(c);
    this.disponivel = true;
  }
}
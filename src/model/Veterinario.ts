import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";

export class Veterinario extends Pessoa {
  private crmv: string;
  private especialidade: string;
  private historicoConsultas: Consulta[] = [];
  private disponivel: boolean = true;

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: string,
  ) {
    super(nome, cpf, telefone, email);
    this.crmv = crmv;
    this.especialidade = especialidade;
  }

  getCrmv(): string {
    return this.crmv;
  }

  getEspecialidade(): string {
    return this.especialidade;
  }

  getHistoricoConsultas(): Consulta[] {
    return [...this.historicoConsultas];
  }

  isDisponivel(): boolean {
    return this.disponivel;
  }

  calcularValorConsulta(tipoConsulta: string): number {
    if (this.especialidade === "clinico") {
      if (tipoConsulta === "rotina") return 150.0;
      if (tipoConsulta === "emergencia") return 300.0;
    } else if (this.especialidade === "cirurgiao") {
      if (tipoConsulta === "rotina") return 250.0;
      if (tipoConsulta === "emergencia") return 500.0;
    }

    return 0.0;
  }

  finalizarConsulta(c: Consulta): void {
    c.finalizar();
    this.historicoConsultas.push(c);
    this.disponivel = true;
  }
}

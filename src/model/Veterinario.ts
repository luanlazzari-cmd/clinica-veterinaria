import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";

export enum EspecialidadeVeterinario {
  Clinico = "clinico",
  Cirurgiao = "cirurgiao",
}

export enum TipoConsulta {
  Rotina = "rotina",
  Emergencia = "emergencia",
}

export class Veterinario extends Pessoa {
  private readonly _crmv: string;
  private readonly _especialidade: EspecialidadeVeterinario;
  private readonly _historicoConsultas: Consulta[] = [];
  private _disponivel: boolean = true;

  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    email: string,
    crmv: string,
    especialidade: EspecialidadeVeterinario
  ) {
    super(nome, cpf, telefone, email);
    this._crmv = crmv;
    this._especialidade = especialidade;
  }

  get crmv(): string {
    return this._crmv;
  }

  get especialidade(): EspecialidadeVeterinario {
    return this._especialidade;
  }

  get historicoConsultas(): readonly Consulta[] {
    return [...this._historicoConsultas];
  }

  get disponivel(): boolean {
    return this._disponivel;
  }

  calcularValorConsulta(tipoConsulta: TipoConsulta): number {
    if (this._especialidade === EspecialidadeVeterinario.Clinico) {
      if (tipoConsulta === TipoConsulta.Rotina) return 150.0;
      if (tipoConsulta === TipoConsulta.Emergencia) return 300.0;
    } else if (this._especialidade === EspecialidadeVeterinario.Cirurgiao) {
      if (tipoConsulta === TipoConsulta.Rotina) return 250.0;
      if (tipoConsulta === TipoConsulta.Emergencia) return 500.0;
    }

    return 0.0;
  }

  finalizarConsulta(c: Consulta): void {
    c.finalizar();
    this._historicoConsultas.push(c);
    this._disponivel = true;
  }
}

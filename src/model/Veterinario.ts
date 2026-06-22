import { Pessoa } from "./Pessoa";
import { Consulta } from "./Consulta";
export declare class Veterinario extends Pessoa {
  crmv: string;
  especialidade: string;
  historicoConsultas: Consulta[];
  disponivel: boolean;
  constructor(nome: string, cpf: string, telefone: string, email: string, crmv: string, especialidade: string);
  calcularValorConsulta(tipoConsulta: string): number;
  finalizarConsulta(c: Consulta): void;
}
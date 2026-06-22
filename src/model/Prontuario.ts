import { Animal } from "./Animal";
interface Registravel {
  registrar(): void;
  atualizar(): void;
  deletar(): void;
  imprimir(): void;
  exportarCSV(): void;
  enviarEmail(): void;
}
export declare class Prontuario implements Registravel {
  private _id;
  private _animal;
  private _observacoes;
  private _dataCriacao;
  private _peso;
  private _diagnostico?;
  private _prescricao?;
  constructor(_id: number, _animal: Animal);
  get id(): number;
  get animal(): Animal;
  get observacoes(): string[];
  get dataCriacao(): Date;
  get peso(): number;
  get diagnostico(): string | undefined;
  get prescricao(): string | undefined;
  registrar(): void;
  atualizar(): void;
  deletar(): void;
  imprimir(): void;
  exportarCSV(): void;
  enviarEmail(): void;
  definirDiagnostico(diagnostico: string): void;
  definirPrescricao(prescricao: string): void;
  adicionarObservacao(obs: string): void;
}
export { };
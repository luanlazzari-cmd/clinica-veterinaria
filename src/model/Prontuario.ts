import { Animal } from "./Animal";

export class Prontuario {
  private _id: number;
  private _animal: Animal;
  private _observacoes: string[] = [];
  private _dataCriacao: Date;
  private _peso: number;
  private _diagnostico?: string;
  private _prescricao?: string;

  constructor(id: number, animal: Animal) {
    if (!animal) throw new Error("O animal é obrigatório para gerar um prontuário.");
    
    this._id = id;
    this._animal = animal;
    this._dataCriacao = new Date();
    this._peso = animal.peso; 
  }

  public get id(): number { return this._id; }
  public get animal(): Animal { return this._animal; }
  public get dataCriacao(): Date { return this._dataCriacao; }
  public get peso(): number { return this._peso; }
  public get diagnostico(): string | undefined { return this._diagnostico; }
  public get prescricao(): string | undefined { return this._prescricao; }

  public get observacoes(): ReadonlyArray<string> {
    return this._observacoes;
  }

  public adicionarObservacao(obs: string): void {
    if (!obs || obs.trim().length === 0) {
      throw new Error("A observação não pode ser um texto vazio.");
    }
    this._observacoes.push(obs);
  }

  public definirDiagnostico(diagnostico: string, prescricao?: string): void {
    if (!diagnostico || diagnostico.trim().length === 0) {
      throw new Error("O diagnóstico médico é obrigatório.");
    }
    this._diagnostico = diagnostico;
    this._prescricao = prescricao;
  }
}
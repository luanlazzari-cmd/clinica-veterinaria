import { Animal } from "./Animal";

interface Registravel {
  registrar(): void;
  atualizar(): void;
  deletar(): void;
  imprimir(): void;
  exportarCSV(): void;
  enviarEmail(): void;
}

export class Prontuario implements Registravel {
  private _id: number;
  private _animal: Animal;
  private _observacoes: string[] = [];
  private _dataCriacao: Date;
  private _peso: number;
  private _diagnostico?: string | undefined;
  private _prescricao?: string | undefined;

  public get id(): number {
    return this._id;
  }

  public get animal(): Animal {
    return this._animal;
  }

  //Retorna uma cópia da lista para o mundo externo não sabotar o array original
  public get observacoes(): string[] {
    return [...this._observacoes];
  }

  public get dataCriacao(): Date {
    return this._dataCriacao;
  }
  
  public get peso(): number {
    return this._peso;
  }
  public set peso(value: number) {
    if (value <= 0) throw new Error("O peso registrado no prontuário deve ser maior que zero.");
    this._peso = value;
  }
  
  public get diagnostico(): string | undefined {
    return this._diagnostico;
  }
  public set diagnostico(value: string | undefined) {
    this._diagnostico = value;
  }
  
  public get prescricao(): string | undefined {
    return this._prescricao;
  }
  public set prescricao(value: string | undefined) {
    this._prescricao = value;
  }

  constructor(id: number, animal: Animal) {
    if (!animal) throw new Error("Animal inválido para o prontuário.");

    this._id = id;
    this._animal = animal;
    this._dataCriacao = new Date();
    this._peso = animal.peso;
  }

  registrar(): void {
    console.log("Prontuário #" + this.id + " registrado.");
  }

  atualizar(): void {
    console.log("Prontuário atualizado.");
  }

  deletar(): void {
  }

  imprimir(): void {
    console.log(
      "Prontuário #" +
        this.id +
        " | Animal: " +
        this.animal.nome +
        " | Diagnóstico: " +
        this.diagnostico
    );
  }

  exportarCSV(): void {

  }

  enviarEmail(): void {
    console.log(
      "Enviando prontuário por email para " + this.animal.nomeDono
    );
  }

  adicionarObservacao(obs: string): void {
    if (!obs || obs.trim().length === 0) {
      throw new Error("A observação não pode ser vazia.");
    }
    this._observacoes.push(obs);
  }
}

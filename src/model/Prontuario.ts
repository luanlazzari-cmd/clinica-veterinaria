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
  private id: number;
  private animal: Animal;
  private observacoes: string[] = [];
  private dataCriacao: Date;
  private peso: number;
  private diagnostico?: string;
  private prescricao?: string;

  constructor(id: number, animal: Animal) {
    this.id = id;
    this.animal = animal;
    this.dataCriacao = new Date();
    this.peso = animal.getPeso();
  }

  getId(): number {
    return this.id;
  }

  getAnimal(): Animal {
    return this.animal;
  }

  getObservacoes(): string[] {
    return [...this.observacoes];
  }

  getDataCriacao(): Date {
    return this.dataCriacao;
  }

  getPeso(): number {
    return this.peso;
  }

  getDiagnostico(): string | undefined {
    return this.diagnostico;
  }

  getPrescricao(): string | undefined {
    return this.prescricao;
  }

  setDiagnostico(diagnostico: string): void {
    this.diagnostico = diagnostico;
  }

  setPrescricao(prescricao: string): void {
    this.prescricao = prescricao;
  }

  registrar(): void {
    console.log("Prontuário #" + this.id + " registrado.");
  }

  atualizar(): void {
    console.log("Prontuário atualizado.");
  }

  deletar(): void {}

  imprimir(): void {
    console.log(
      "Prontuário #" +
        this.id +
        " | Animal: " +
        this.animal.getNome() +
        " | Diagnóstico: " +
        this.diagnostico,
    );
  }

  exportarCSV(): void {}

  enviarEmail(): void {
    console.log(
      "Enviando prontuário por email para " + this.animal.getNomeDono(),
    );
  }

  adicionarObservacao(obs: string): void {
    this.observacoes.push(obs);
  }
}

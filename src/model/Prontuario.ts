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
  id: number;
  animal: Animal;
  observacoes: string[] = [];
  dataCriacao: Date;
  peso: number;
  diagnostico?: string;
  prescricao?: string;

  constructor(id: number, animal: Animal) {
    this.id = id;
    this.animal = animal;
    this.dataCriacao = new Date();
    this.peso = animal.getPeso(); // FIX ENCAPSULAMENTO
  }

  registrar(): void {
    console.log("Prontuário #" + this.id + " registrado.");
  }

  atualizar(): void {
    console.log("Prontuário atualizado.");
  }

  deletar(): void {
    // implementado depois
  }

  imprimir(): void {
    console.log(
      "Prontuário #" +
        this.id +
        " | Animal: " +
        this.animal.getNome() + // FIX
        " | Diagnóstico: " +
        this.diagnostico
    );
  }

  exportarCSV(): void {
    // implementado depois
  }

  enviarEmail(): void {
    console.log(
      "Enviando prontuário por email para " +
        this.animal.getNomeDono() // FIX
    );
  }

  adicionarObservacao(obs: string): void {
    this.observacoes.push(obs);
  }
}
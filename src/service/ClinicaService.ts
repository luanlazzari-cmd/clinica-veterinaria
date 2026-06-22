import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Veterinario } from "../model/Veterinario";
import { EspecieAnimal } from "../types/enums";
import { Formatador } from "../utils/Formatador";

export class ClinicaService {
  private animais: Animal[] = [];
  private consultas: Consulta[] = [];
  private veterinarios: Veterinario[] = [];
  private proximoIdConsulta: number = 1;

  // -----------------------------------------------------------------------
  // CADASTRO
  // -----------------------------------------------------------------------

  cadastrarAnimal(animal: Animal): void {
    this.animais.push(animal);
  }

  cadastrarVeterinario(vet: Veterinario): void {
    this.veterinarios.push(vet);
  }

  // -----------------------------------------------------------------------
  // AGENDAMENTO
  // -----------------------------------------------------------------------

  agendarConsulta(nomeAnimal: string, nomeVeterinario: string, dataHora: Date): Consulta {
    const animal = this.buscarAnimal(nomeAnimal);
    const vet = this.buscarVeterinario(nomeVeterinario);

    if (animal === undefined) {
      throw new Error("Animal não encontrado: " + nomeAnimal);
    }

    if (vet === undefined) {
      throw new Error("Veterinário não encontrado: " + nomeVeterinario);
    }

    if (!vet.disponivel) {
      throw new Error("Veterinário indisponível");
    }

    const c = new Consulta(
      this.proximoIdConsulta++,
      animal,
      nomeVeterinario,
      dataHora,
      150.0
    );
    this.consultas.push(c);

    return c;
  }

  // -----------------------------------------------------------------------
  // CANCELAMENTO
  // -----------------------------------------------------------------------

  cancelarConsulta(id: number, motivo: string): void {
    for (const c of this.consultas) {
      if (c.id === id) {
        c.cancelar(motivo);
        console.log(
          "SMS enviado para " +
            c.animal.nomeDono +
            ": sua consulta foi cancelada. Motivo: " +
            motivo
        );
        return;
      }
    }
  }

  // -----------------------------------------------------------------------
  // RELATÓRIO
  // -----------------------------------------------------------------------

  gerarRelatorioConsultas(): void {
    console.log("===== RELATÓRIO DE CONSULTAS =====");
    let total = 0;
    let receita = 0;

    for (const c of this.consultas) {
      Formatador.imprimirResumoConsulta(c);
      if (c.pago) receita += c.valorConsulta;
      total++;
    }

    console.log("Total: " + total + " | Receita: R$" + receita);
  }

  gerarRelatorioAnimais(): void {
    console.log("===== ANIMAIS CADASTRADOS =====");
    for (const a of this.animais) {
      Formatador.imprimirFichaAnimal(a);
    }
  }

  // -----------------------------------------------------------------------
  // DESCONTO
  // -----------------------------------------------------------------------

  calcularDesconto(c: Consulta): number {
    if (c.animal.especie === EspecieAnimal.CACHORRO && c.valorConsulta > 200) {
      return c.valorConsulta * 0.1;
    }
    if (c.animal.especie === EspecieAnimal.GATO) {
      return c.valorConsulta * 0.05;
    }

    return 0;
  }

  // -----------------------------------------------------------------------
  // BUSCA
  // -----------------------------------------------------------------------

  buscarAnimal(nome: string): Animal | undefined {
    for (const a of this.animais) {
      if (a.nome === nome) return a;
    }
    return undefined;
  }

  buscarVeterinario(nome: string): Veterinario | undefined {
    for (const v of this.veterinarios) {
      if (v.nome === nome) return v;
    }
    return undefined;
  }

  getAnimais(): readonly Animal[] { return this.animais; }
  getConsultas(): readonly Consulta[] { return this.consultas; }
  getVeterinarios(): readonly Veterinario[] { return this.veterinarios; }
}
import { Animal, Especie } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Veterinario } from "../model/Veterinario";
import { FormatadorClinica } from "../presentation/FormatadorClinica";

export class ClinicaService {
  private readonly _animais: Animal[] = [];
  private readonly _consultas: Consulta[] = [];
  private readonly _veterinarios: Veterinario[] = [];
  private _proximoIdConsulta: number = 1;

  get animais(): readonly Animal[] {
    return [...this._animais];
  }

  get consultas(): readonly Consulta[] {
    return [...this._consultas];
  }

  get veterinarios(): readonly Veterinario[] {
    return [...this._veterinarios];
  }

  cadastrarAnimal(animal: Animal): void {
    this._animais.push(animal);
  }

  cadastrarVeterinario(veterinario: Veterinario): void {
    this._veterinarios.push(veterinario);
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
      this._proximoIdConsulta++,
      animal,
      nomeVeterinario,
      dataHora,
      150.0
    );
    this._consultas.push(c);

    return c;
  }

  // -----------------------------------------------------------------------
  // CANCELAMENTO
  // -----------------------------------------------------------------------

  cancelarConsulta(id: number, motivo: string | null | undefined): void {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID da consulta inválido");
    }

    for (const c of this._consultas) {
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

    throw new Error("Consulta não encontrada: " + id);
  }

  // -----------------------------------------------------------------------
  // RELATÓRIO
  // -----------------------------------------------------------------------

  gerarRelatorioConsultas(): void {
    console.log("===== RELATÓRIO DE CONSULTAS =====");
    let total = 0;
    let receita = 0;

    for (const c of this.consultas) {
      console.log(FormatadorClinica.formatarResumoConsulta(c));
      if (c.pago) receita += c.valorConsulta;
      total++;
    }

    console.log("Total: " + total + " | Receita: R$" + receita);
  }

  gerarRelatorioAnimais(): void {
    console.log("===== ANIMAIS CADASTRADOS =====");
    for (const a of this.animais) {
      console.log(FormatadorClinica.formatarFichaAnimal(a));
    }
  }

  // -----------------------------------------------------------------------
  // DESCONTO
  // -----------------------------------------------------------------------

  calcularDesconto(c: Consulta): number {
    if (
      c.animal.especie === Especie.Cachorro &&
      c.valorConsulta > 200
    ) {
      return c.valorConsulta * 0.1;
    }
    if (c.animal.especie === Especie.Gato) {
      return c.valorConsulta * 0.05;
    }

    return 0;
  }

  // -----------------------------------------------------------------------
  // BUSCA
  // -----------------------------------------------------------------------

  buscarAnimal(nome: string): Animal | undefined {
    for (const a of this._animais) {
      if (a.nome === nome) return a;
    }

    return undefined;
  }

  buscarVeterinario(nome: string): Veterinario | undefined {
    for (const v of this._veterinarios) {
      if (v.nome === nome) return v;
    }
    
    return undefined;
  }
}

import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { TipoConsulta, Veterinario } from "../model/Veterinario";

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
      vet.calcularValorConsulta(TipoConsulta.Rotina)
    );
    this._consultas.push(c);

    return c;
  }

  cancelarConsulta(id: number, motivo: string | null | undefined): Consulta {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID da consulta inválido");
    }

    for (const c of this._consultas) {
      if (c.id === id) {
        c.cancelar(motivo);
        return c;
      }
    }

    throw new Error("Consulta não encontrada: " + id);
  }

  private buscarAnimal(nome: string): Animal | undefined {
    for (const a of this._animais) {
      if (a.nome === nome) return a;
    }

    return undefined;
  }

  private buscarVeterinario(nome: string): Veterinario | undefined {
    for (const v of this._veterinarios) {
      if (v.nome === nome) return v;
    }

    return undefined;
  }
}

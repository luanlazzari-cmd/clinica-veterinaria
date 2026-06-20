import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Veterinario } from "../model/Veterinario";

export class ClinicaService {
  private _animais: Animal[] = [];
  private _consultas: Consulta[] = [];
  private _veterinarios: Veterinario[] = [];
  private _proximoIdConsulta: number = 1;

  public get animais(): Animal[] {
    return [...this._animais];
  }
  
  public get consultas(): Consulta[] {
    return [...this._consultas];
  }

  public get veterinarios(): Veterinario[] {
    return [...this._veterinarios];
  }
  
  public get proximoIdConsulta(): number {
    return this._proximoIdConsulta;
  }

  //métodos para cadastras animais e veterinários
  public cadastrarAnimal(a: Animal): void {
    if (!a) throw new Error("Animal inválido");
    this._animais.push(a);
  }

  public cadastrarVeterinario(v: Veterinario): void {
    if (!v) throw new Error("Veterinário inválido");
    this._veterinarios.push(v);
  }

  // -----------------------------------------------------------------------
  // AGENDAMENTO
  // -----------------------------------------------------------------------

  agendarConsulta(nomeAnimal: string, nomeVeterinario: string, dataHora: Date): Consulta {
    let animal: Animal | undefined;
    let vet: Veterinario | undefined;

    for (const a of this._animais) {
      if (a.nome === nomeAnimal) {
        animal = a;
        break;
      }
    }

    for (const v of this._veterinarios) {
      if (v.nome === nomeVeterinario) {
        vet = v;
        break;
      }
    }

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

  cancelarConsulta(id: number, motivo: string): void {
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
  }

  // -----------------------------------------------------------------------
  // RELATÓRIO
  // -----------------------------------------------------------------------

  gerarRelatorioConsultas(): void {
    console.log("===== RELATÓRIO DE CONSULTAS =====");
    let total = 0;
    let receita = 0;

    for (const c of this._consultas) {
      console.log(c.imprimirResumo());
      if (c.pago) receita += c.valorConsulta;
      total++;
    }

    console.log("Total: " + total + " | Receita: R$" + receita);
  }

  gerarRelatorioAnimais(): void {
    console.log("===== ANIMAIS CADASTRADOS =====");
    for (const a of this._animais) {
      console.log(a.imprimirFicha());
    }
  }

  // -----------------------------------------------------------------------
  // DESCONTO
  // -----------------------------------------------------------------------

  calcularDesconto(c: Consulta): number {
    if (
      c.animal.especie === "cachorro" &&
      c.valorConsulta > 200
    ) {
      return c.valorConsulta * 0.1;
    }
    if (c.animal.especie === "gato") {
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

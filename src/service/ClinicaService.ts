import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Veterinario } from "../model/Veterinario";
import { NotificationService } from "./NotificationService";

export class ClinicaService {
  private _animais: Animal[] = [];
  private _consultas: Consulta[] = [];
  private _veterinarios: Veterinario[] = [];
  private _proximoIdConsulta: number = 1;

  constructor(private notificationService: NotificationService) {}

  // Getters protegidos
  public get animais(): ReadonlyArray<Animal> { return this._animais; }
  public get consultas(): ReadonlyArray<Consulta> { return this._consultas; }
  public get veterinarios(): ReadonlyArray<Veterinario> { return this._veterinarios; }

  public registrarAnimal(animal: Animal): void { this._animais.push(animal); }
  public registrarVeterinario(vet: Veterinario): void { this._veterinarios.push(vet); }

  public buscarAnimal(nome: string): Animal | undefined {
    return this._animais.find(a => a.nome.toLowerCase() === nome.toLowerCase());
  }

  public buscarVeterinario(nome: string): Veterinario | undefined {
    return this._veterinarios.find(v => v.nome.toLowerCase() === nome.toLowerCase());
  }

  public agendarConsulta(nomeAnimal: string, nomeVeterinario: string, dataHora: Date): Consulta {
    const animal = this.buscarAnimal(nomeAnimal);
    const vet = this.buscarVeterinario(nomeVeterinario);

    if (!animal) throw new Error("Animal não encontrado: " + nomeAnimal);
    if (!vet) throw new Error("Veterinário não encontrado: " + nomeVeterinario);
    if (!vet.disponivel) throw new Error("Veterinário indisponível no momento.");

    const valor = vet.calcularValorConsulta("rotina"); 

    const consulta = new Consulta(this._proximoIdConsulta++, animal, vet.nome, dataHora, valor);
    this._consultas.push(consulta);
    
    vet.alterarDisponibilidade(false); 

    return consulta;
  }

  public cancelarConsulta(id: number, motivo: string): void {
    const consulta = this._consultas.find(c => c.id === id);
    if (!consulta) throw new Error("Consulta não encontrada.");

    consulta.cancelar(motivo);
    
    const vet = this.buscarVeterinario(consulta.veterinario);
    if (vet) vet.alterarDisponibilidade(true);

    this.notificationService.enviarSMS(
      consulta.animal.dono.telefone,
      `Sua consulta foi cancelada. Motivo: ${motivo}`
    );
  }
}
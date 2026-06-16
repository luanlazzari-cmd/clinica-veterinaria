import { Animal } from "./Animal";

export class Consulta {
  private id: number;
  private animal: Animal;
  private veterinario: string;
  private dataHora: Date;
  private status: string;
  private motivoCancelamento?: string;
  private valorConsulta: number;
  private formaPagamento?: string;
  private pago: boolean;

  public getId(): number{
    return this.id
  }

  public getAnimal(): Animal{
    return this.animal
  }

 public getValorConsulta(): number{
    return this.valorConsulta
  }

  
 public getPago(): boolean{
    return this.pago
  }
 
 public setStatus(value: string) {
   this.status = value
  }

  constructor(
    id: number,
    animal: Animal,
    veterinario: string,
    dataHora: Date,
    valorConsulta: number
  ) 
  {
    try {
      if (animal === null) throw new Error("animal nulo");
      if (valorConsulta < 0) throw new Error("valor negativo");
      if (veterinario === null || veterinario.length === 0)
        throw new Error("sem veterinário");
    } catch (e) {
      console.log("Aviso: " + (e as Error).message);
    }

    this.id = id;
    this.animal = animal;
    this.veterinario = veterinario;
    this.dataHora = dataHora;
    this.valorConsulta = valorConsulta;
    this.status = "agendada";
    this.pago = false;
  }

  registrarPagamento(forma: string): void {
    if (
      forma === "pix" ||
      forma === "cartao" ||
      forma === "dinheiro"
    ) {
      this.formaPagamento = forma;
      this.pago = true;
    } else {
      throw new Error("Forma de pagamento inválida: " + forma);
    }
  }

  cancelar(motivo: string): void {
    this.status = "cancelada";
    this.motivoCancelamento = motivo;
  }

  imprimirResumo(): void {
    console.log(
      "[Consulta #" +
        this.id +
        "] " +
        this.animal.getNome +
        " | Vet: " +
        this.veterinario +
        " | Status: " +
        this.status +
        " | Valor: R$" +
        this.valorConsulta +
        " | Pago: " +
        (this.pago ? "Sim" : "Não")
    );
  }
}

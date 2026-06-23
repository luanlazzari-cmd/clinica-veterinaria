type Especie = "cachorro" | "gato" | "passaro" | "reptil";
type Porte = "pequeno" | "medio" | "grande";

export class Animal {
  private nome: string;
  private idade: number;
  private peso: number;
  private especie: string;
  private porte: string;
  private nomeDono: string;
  private telefoneDono: string;
  private cpfDono: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: string,
    porte: string,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string
  ) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.especie = especie;
    this.porte = porte;
    this.nomeDono = nomeDono;
    this.telefoneDono = telefoneDono;
    this.cpfDono = cpfDono;
  }

  // GETTERS NECESSÁRIOS PARA OS SERVIÇOS
  public getNome(): string {
    return this.nome;
  }

  public getIdade(): number {
    return this.idade;
  }

  public getPeso(): number {
    return this.peso;
  }

  public getEspecie(): string {
    return this.especie;
  }

  public getPorte(): string {
    return this.porte;
  }

  public getNomeDono(): string {
    return this.nomeDono;
  }

  public getTelefoneDono(): string {
    return this.telefoneDono;
  }

  public getCpfDono(): string {
    return this.cpfDono;
  }

  getCategoriaVacina(): string {
    if (this.especie === "cachorro") {
      if (this.porte === "pequeno") return "V8-pequeno";
      if (this.porte === "medio") return "V8-medio";
      return "V10-grande";
    } else if (this.especie === "gato") {
      return "V4-felino";
    }

    return "";
  }

  imprimirFicha(): void {
    console.log("========== FICHA DO ANIMAL ==========");
    console.log("Nome   : " + this.nome);
    console.log("Espécie: " + this.especie);
    console.log("Porte  : " + this.porte);
    console.log("Peso   : " + this.peso + " kg");
    console.log("Idade  : " + this.idade + " anos");
    console.log(
      "Dono   : " +
        this.nomeDono +
        " | CPF: " +
        this.cpfDono +
        " | Tel: " +
        this.telefoneDono
    );
    console.log("=====================================");
  }
}
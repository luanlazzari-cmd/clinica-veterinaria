type Especie = "cachorro" | "gato" | "passaro" | "reptil";
type Porte = "pequeno" | "medio" | "grande";

export class Animal {
  nome: string;
  idade: number;
  peso: number;
  especie: string;
  porte: string;
  nomeDono: string;
  telefoneDono: string;
  cpfDono: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: string,
    porte: string,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string,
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

  gerarFicha(): string {
    return (
      "========== FICHA DO ANIMAL ==========\n" +
      "Nome   : " +
      this.nome +
      "\n" +
      "Espécie: " +
      this.especie +
      "\n" +
      "Porte  : " +
      this.porte +
      "\n" +
      "Peso   : " +
      this.peso +
      " kg\n" +
      "Idade  : " +
      this.idade +
      " anos\n" +
      "Dono   : " +
      this.nomeDono +
      " | CPF: " +
      this.cpfDono +
      " | Tel: " +
      this.telefoneDono +
      "\n====================================="
    );
  }
}

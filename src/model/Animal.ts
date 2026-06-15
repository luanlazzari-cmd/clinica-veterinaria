type Especie = "cachorro" | "gato" | "passaro" | "reptil";
type Porte = "pequeno" | "medio" | "grande";

type CaracteristicasAnimal = {
  raca?: string;
  vacinado?: boolean;
  castrado?: boolean;
  pelagem?: string;
};

export class Animal {
  nome: string;
  idade: number;
  peso: number;
  especie: string;
  porte: string;
  nomeDono: string;
  telefoneDono: string;
  cpfDono: string;
  caracteristicas: CaracteristicasAnimal;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: string,
    porte: string,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string,
    caracteristicas: CaracteristicasAnimal = {},
  ) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.especie = especie;
    this.porte = porte;
    this.nomeDono = nomeDono;
    this.telefoneDono = telefoneDono;
    this.cpfDono = cpfDono;
    this.caracteristicas = caracteristicas;
  }

  getCategoriaVacina(): string {
    if (this.especie === "cachorro") {
      let categoria: string;

      if (this.porte === "pequeno") {
        categoria = "V8-pequeno";
      } else if (this.porte === "medio") {
        categoria = "V8-medio";
      } else {
        categoria = "V10-grande";
      }

      if (this.caracteristicas.vacinado !== undefined) {
        categoria += this.caracteristicas.vacinado ? "-reforco" : "-primaria";
      }

      return categoria;
    }

    if (this.especie === "gato") {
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
        this.telefoneDono,
    );

    if (this.caracteristicas.raca) {
      console.log("Raça   : " + this.caracteristicas.raca);
    }
    if (this.caracteristicas.vacinado !== undefined) {
      console.log(
        "Vacina : " + (this.caracteristicas.vacinado ? "Em dia" : "Pendente"),
      );
    }
    if (this.caracteristicas.castrado !== undefined) {
      console.log(
        "Castrado: " + (this.caracteristicas.castrado ? "Sim" : "Não"),
      );
    }
    if (this.caracteristicas.pelagem) {
      console.log("Pelagem: " + this.caracteristicas.pelagem);
    }

    console.log("=====================================");
  }
}

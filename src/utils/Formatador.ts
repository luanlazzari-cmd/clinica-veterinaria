import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Estoque } from "../model/Estoque";
import { Cachorro } from "../model/Cachorro";

export class Formatador {

  static imprimirFichaAnimal(animal: Animal): void {
  console.log("========== FICHA DO ANIMAL ==========");
  console.log("Nome   : " + animal.nome);
  console.log("Espécie: " + animal.especie);
  console.log("Porte  : " + animal.porte);
  console.log("Peso   : " + animal.peso + " kg");
  console.log("Idade  : " + animal.idade + " anos");
  console.log(
    "Dono   : " +
      animal.nomeDono +
      " | CPF: " +
      animal.cpfDono +
      " | Tel: " +
      animal.telefoneDono
  );
  if (animal instanceof Cachorro) {
    console.log("Raça   : " + animal.raca);
    console.log("Vacina : " + (animal.vacinado ? "Em dia" : "Pendente"));
  }
  console.log("=====================================");
}

  static imprimirResumoConsulta(consulta: Consulta): void {
    console.log(
      "[Consulta #" +
        consulta.id +
        "] " +
        consulta.animal.nome +
        " | Vet: " +
        consulta.veterinario +
        " | Status: " +
        consulta.status +
        " | Valor: R$" +
        consulta.valorConsulta +
        " | Pago: " +
        (consulta.pago ? "Sim" : "Não")
    );
  }

  static imprimirEstoque(estoque: Estoque): void {
    console.log("===== ESTOQUE =====");
    for (const m of estoque.getItens()) {
      console.log(
        m.nome +
          " | " +
          m.tipo +
          " | Qtd: " +
          m.quantidade +
          " | Validade: " +
          m.validade +
          " | R$" +
          m.preco
      );
    }
  }
}
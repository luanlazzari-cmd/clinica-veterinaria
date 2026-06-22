import { Animal } from "../model/Animal";
import { Cachorro } from "../model/Cachorro";
import { Consulta } from "../model/Consulta";
import { Medicamento } from "../model/Estoque";
import { Prontuario } from "../model/Prontuario";

export class FormatadorClinica {
  static formatarFichaAnimal(animal: Animal): string {
    const linhas = [
      "========== FICHA DO ANIMAL ==========",
      "Nome   : " + animal.nome,
      "Espécie: " + animal.especie,
      "Porte  : " + animal.porte,
      "Peso   : " + animal.peso + " kg",
      "Idade  : " + animal.idade + " anos",
      "Dono   : " +
        animal.nomeDono +
        " | CPF: " +
        animal.cpfDono +
        " | Tel: " +
        animal.telefoneDono,
    ];

    if (animal instanceof Cachorro) {
      linhas.push("Raça   : " + animal.raca);
      linhas.push("Vacina : " + (animal.vacinado ? "Em dia" : "Pendente"));
    }

    linhas.push("=====================================");

    return linhas.join("\n");
  }

  static formatarResumoConsulta(consulta: Consulta): string {
    return (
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

  static formatarProntuario(prontuario: Prontuario): string {
    return (
      "Prontuário #" +
      prontuario.id +
      " | Animal: " +
      prontuario.animal.nome +
      " | Diagnóstico: " +
      prontuario.diagnostico
    );
  }

  static formatarMensagemEmailProntuario(prontuario: Prontuario): string {
    return "Enviando prontuário por email para " + prontuario.animal.nomeDono;
  }

  static formatarMedicamento(medicamento: Medicamento): string {
    return (
      medicamento.nome +
      " | " +
      medicamento.tipo +
      " | Qtd: " +
      medicamento.quantidade +
      " | Validade: " +
      medicamento.validade +
      " | R$" +
      medicamento.preco
    );
  }

  static formatarAlertaEstoqueBaixo(medicamento: Medicamento): string {
    return "ALERTA: estoque baixo para " + medicamento.nome;
  }
}

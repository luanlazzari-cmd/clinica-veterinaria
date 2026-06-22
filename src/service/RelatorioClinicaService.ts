import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { FormatadorClinica } from "../presentation/FormatadorClinica";

export class RelatorioClinicaService {
  gerarRelatorioConsultas(consultas: readonly Consulta[]): void {
    console.log("===== RELATÓRIO DE CONSULTAS =====");

    let total = 0;
    let receita = 0;

    for (const consulta of consultas) {
      console.log(FormatadorClinica.formatarResumoConsulta(consulta));
      if (consulta.pago) {
        receita += consulta.valorConsulta;
      }
      total++;
    }

    console.log("Total: " + total + " | Receita: R$" + receita);
  }

  gerarRelatorioAnimais(animais: readonly Animal[]): void {
    console.log("===== ANIMAIS CADASTRADOS =====");

    for (const animal of animais) {
      console.log(FormatadorClinica.formatarFichaAnimal(animal));
    }
  }
}

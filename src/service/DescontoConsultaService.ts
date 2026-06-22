import { Especie } from "../model/Animal";
import { Consulta } from "../model/Consulta";

export class DescontoConsultaService {
  calcularDesconto(consulta: Consulta): number {
    if (
      consulta.animal.especie === Especie.Cachorro &&
      consulta.valorConsulta > 200
    ) {
      return consulta.valorConsulta * 0.1;
    }

    if (consulta.animal.especie === Especie.Gato) {
      return consulta.valorConsulta * 0.05;
    }

    return 0;
  }
}

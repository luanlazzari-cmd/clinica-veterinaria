import { Consulta } from "../model/Consulta";

export class DescontoService {
  public calcularDesconto(consulta: Consulta): number {
    if (consulta.animal.especie === "cachorro" && consulta.valorConsulta > 200) {
      return consulta.valorConsulta * 0.1;
    }
    if (consulta.animal.especie === "gato") {
      return consulta.valorConsulta * 0.05;
    }
    return 0;
  }
}
import { Consulta } from "../model/Consulta";

export class NotificacaoConsultaService {
  enviarCancelamentoConsulta(consulta: Consulta, motivo: string): void {
    console.log(
      "SMS enviado para " +
        consulta.animal.nomeDono +
        ": sua consulta foi cancelada. Motivo: " +
        motivo
    );
  }
}

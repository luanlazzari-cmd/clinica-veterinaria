export interface NotificationService {
  enviarSMS(telefone: string, mensagem: string): void;
}

export class ConsoleSMSService implements NotificationService {
  enviarSMS(telefone: string, mensagem: string): void {
    console.log(`[SMS enviado para ${telefone}]: ${mensagem}`);
  }
}
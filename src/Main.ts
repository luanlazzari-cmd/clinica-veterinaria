import { ClinicaService } from "./service/ClinicaService";
import { Veterinario } from "./model/Veterinario";
import { Animal } from "./model/Animal";
import { Prontuario } from "./model/Prontuario";
import { Estoque } from "./model/Estoque";
import { Medicamento } from "./model/Medicamento";
import { ConsoleSMSService } from "./service/NotificationService";
import { DescontoService } from "./service/DescontoService";

class Main {
  static main(): void {
    const smsService = new ConsoleSMSService();
    const clinica = new ClinicaService(smsService);
    const descontoService = new DescontoService();

    console.log("=== INICIALIZANDO CLÍNICA RESTRUTURADA ===\n");

    const v1 = new Veterinario(
      "Dr. Carlos",
      "12345678901",
      "51999990001",
      "carlos@clinica.com",
      "CRMV-1234",
      "clinico"
    );
    const v2 = new Veterinario(
      "Dra. Ana",
      "98765432100",
      "51999990002",
      "ana@clinica.com",
      "CRMV-5678",
      "cirurgiao"
    );

    clinica.registrarVeterinario(v1);
    clinica.registrarVeterinario(v2);

    const donoRex = { nome: "João Silva", telefone: "51988880001", cpf: "11122233344" };
    const dog = new Animal("Rex", 3, 12.5, "cachorro", "grande", donoRex, "Labrador", false);

    const donoMimi = { nome: "Maria Souza", telefone: "51988880002", cpf: "55566677788" };
    const cat = new Animal("Mimi", 2, 4.0, "gato", "pequeno", donoMimi, "SRD", true, true, "curta");

    clinica.registrarAnimal(dog);
    clinica.registrarAnimal(cat);

    const c1 = clinica.agendarConsulta("Rex", "Dr. Carlos", new Date());
    const c2 = clinica.agendarConsulta("Mimi", "Dra. Ana", new Date());

    c1.registrarPagamento("pix");

    try {
      c2.registrarPagamento("cartao");
    } catch (e) {
      console.log("Erro esperado no pagamento: " + (e as Error).message);
    }

    const desconto = descontoService.calcularDesconto(c1);
    console.log(`Desconto calculado para Rex: R$${desconto}`);

    const p = new Prontuario(1, dog);
    p.definirDiagnostico("Otite leve", "Antifúngico tópico");
    p.adicionarObservacao("Animal agitado durante consulta");
    
    console.log(`Prontuário gerado para ${p.animal.nome}. Diagnóstico: ${p.diagnostico}`);

    const estoque = new Estoque();
    const med = new Medicamento("Amoxicilina", "antibiotico", 25.0, 4, "2025-12-01");
    estoque.adicionar(med);

    if (med.quantidade < 5) {
      console.log(`ALERTA: Estoque baixo para ${med.nome}. Quantidade atual: ${med.quantidade}`);
    }
    
    console.log(`Itens no estoque protegidos com segurança: ${estoque.getItens().length}`);

    // 9. Execuções de Cancelamentos com Falhas Controladas
    try {
      clinica.cancelarConsulta(999, "ID inexistente");
    } catch (e) {
      console.log("Fluxo de cancelamento seguro: " + (e as Error).message);
    }
  }
}

Main.main();
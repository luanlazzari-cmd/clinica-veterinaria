import { ClinicaService } from "./service/ClinicaService";
import { EspecialidadeVeterinario, Veterinario } from "./model/Veterinario";
import { Cachorro } from "./model/Cachorro";
import { Gato } from "./model/Gato";
import { Prontuario } from "./model/Prontuario";
import { Estoque } from "./model/Estoque";
import { Porte } from "./model/Animal";
import { FormaPagamento } from "./model/Consulta";
import { FormatadorClinica } from "./presentation/FormatadorClinica";
import { DescontoConsultaService } from "./service/DescontoConsultaService";
import { NotificacaoConsultaService } from "./service/NotificacaoConsultaService";
import { RelatorioClinicaService } from "./service/RelatorioClinicaService";

class Main {
  static main(): void {
    const clinica = new ClinicaService();
    const descontoService = new DescontoConsultaService();
    const notificacaoService = new NotificacaoConsultaService();
    const relatorioService = new RelatorioClinicaService();

    // ---- Cadastro de veterinários ----------------------------------------
    const v1 = new Veterinario(
      "Dr. Carlos",
      "12345678901",
      "51999990001",
      "carlos@clinica.com",
      "CRMV-1234",
      EspecialidadeVeterinario.Clinico
    );
    const v2 = new Veterinario(
      "Dra. Ana",
      "98765432100",
      "51999990002",
      "ana@clinica.com",
      "CRMV-5678",
      EspecialidadeVeterinario.Cirurgiao
    );

    clinica.cadastrarVeterinario(v1);
    clinica.cadastrarVeterinario(v2);

    // ---- Cadastro de animais ---------------------------------------------
    const dog = new Cachorro(
      "Rex",
      3,
      12.5,
      Porte.Grande,
      "Labrador",
      false,
      "João Silva",
      "51988880001",
      "11122233344"
    );

    const cat = new Gato(
      "Mimi",
      2,
      4.0,
      true,
      "curta",
      "Maria Souza",
      "51988880002",
      "55566677788"
    );

    clinica.cadastrarAnimal(dog);
    clinica.cadastrarAnimal(cat);

    // ---- Agendamento -----------------------------------------------------
    const c1 = clinica.agendarConsulta("Rex", "Dr. Carlos", new Date());
    const c2 = clinica.agendarConsulta("Mimi", "Dra. Ana", new Date());

    // ---- Pagamento -------------------------------------------------------
    c1.registrarPagamento(FormaPagamento.Pix);
    c2.registrarPagamento(FormaPagamento.Cartao);

    // ---- Desconto --------------------------------------------------------
    const desconto = descontoService.calcularDesconto(c1);
    console.log("Desconto para Rex: R$" + desconto);

    // ---- Prontuário ------------------------------------------------------
    const p = new Prontuario(1, dog);
    p.definirDiagnostico("Otite leve");
    p.definirPrescricao("Antifúngico tópico");
    p.adicionarObservacao("Animal agitado durante consulta");
    console.log(FormatadorClinica.formatarMensagemEmailProntuario(p));

    // ---- Estoque ---------------------------------------------------------
    const estoque = new Estoque();
    const med = new Estoque.Medicamento(
      "Amoxicilina",
      "antibiotico",
      25.0,
      4,
      "2025-12-01"
    );
    estoque.adicionar(med);

    for (const medicamento of estoque.getItensComEstoqueBaixo()) {
      console.log(FormatadorClinica.formatarAlertaEstoqueBaixo(medicamento));
    }

    const itensExpostos = estoque.getItens();
    console.log("Itens expostos ao código externo: " + itensExpostos.length);

    // ---- Cancelamento ----------------------------------------------------
    const motivoCancelamento = "Cliente solicitou reagendamento";
    const consultaCancelada = clinica.cancelarConsulta(
      c2.id,
      motivoCancelamento
    );
    notificacaoService.enviarCancelamentoConsulta(
      consultaCancelada,
      motivoCancelamento
    );

    // ---- Relatórios ------------------------------------------------------
    relatorioService.gerarRelatorioConsultas(clinica.consultas);
    relatorioService.gerarRelatorioAnimais(clinica.animais);

    try {
      clinica.cancelarConsulta(999, "ID inexistente");
    } catch (e) {
      console.log("Erro no cancelamento: " + (e as Error).message);
    }
  }
}

Main.main();

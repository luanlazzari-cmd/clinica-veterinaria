import { ClinicaService } from "./service/ClinicaService";
import { Veterinario } from "./model/Veterinario";
import { Prontuario } from "./model/Prontuario";
import { Estoque } from "./model/Estoque";
import { Animal } from "./model/Animal";
import { Medicamento } from "./model/Medicamento";

class Main {
  static main(): void {
    const clinica = new ClinicaService();

    // ---- Cadastro de veterinários ----------------------------------------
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

    //Usa os métodos de cadastro oficiais do serviço, não o .push() direto
    clinica.cadastrarVeterinario(v1);
    clinica.cadastrarVeterinario(v2);

    // ---- Cadastro de animais ---------------------------------------------
    const dog = new Animal(
      "Rex",
      3,
      12.5,
      "cachorro",
      "grande",
      "João Silva",
      "51988880001",
      "11122233344",
      {
        raca: "Labrador",
        vacinado: false
      }
    );

    const cat = new Animal(
      "Mimi",
      2,
      4.0,
      "gato",
      "pequeno",
      "Maria Souza",
      "51988880002",
      "55566677788",
      {
        ehCastrado: true,
        pelagem: "curta"
      }
    );

    //Usa os métodos de cadastro oficiais do serviço, não o .push() direto
    clinica.cadastrarAnimal(dog);
    clinica.cadastrarAnimal(cat);

    // ---- Agendamento -----------------------------------------------------
    const c1 = clinica.agendarConsulta("Rex", "Dr. Carlos", new Date());
    const c2 = clinica.agendarConsulta("Mimi", "Dra. Ana", new Date());

    // ---- Pagamento -------------------------------------------------------
    c1.registrarPagamento("pix");

    try {
      c2.registrarPagamento("cartao");
    } catch (e) {
      console.log("Erro no pagamento: " + (e as Error).message);
    }

    // ---- Desconto --------------------------------------------------------
    const desconto = clinica.calcularDesconto(c1);
    console.log("Desconto para Rex: R$" + desconto);

    // ---- Prontuário ------------------------------------------------------
    const p = new Prontuario(1, dog);
    p.diagnostico = "Otite leve";
    p.prescricao = "Antifúngico tópico";
    p.adicionarObservacao("Animal agitado durante consulta");
    console.log(p.enviarEmail());

    // ---- Estoque ---------------------------------------------------------
    const estoque = new Estoque();
    const med = new Medicamento(
      "Amoxicilina",
      "antibiotico",
      25.0,
      4,
      "2025-12-01"
    );
    estoque.adicionar(med);

    estoque.alertarEstoqueBaixo().forEach((alerta) => {
      console.log(alerta)
    });

    //Teste de encapsulamento: Tentando apagar o estoque por fora
    estoque.getItens().splice(0);
    //Agora acessamos o tamanho da lista pelo getItens().length, já que "itens" virou "_itens" (privado)
    console.log("Itens após tentativa de clear externo: " + estoque.getItens().length);

    // ---- Relatórios ------------------------------------------------------
    clinica.gerarRelatorioConsultas();
    clinica.gerarRelatorioAnimais();

    // ---- Cancelamento -------------------------------
    clinica.cancelarConsulta(999, "ID inexistente");
  }
}

Main.main();

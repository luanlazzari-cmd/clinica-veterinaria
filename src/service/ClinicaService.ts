import { Animal } from "../model/Animal";
import { Consulta } from "../model/Consulta";
import { Veterinario } from "../model/Veterinario";
export declare class ClinicaService {
    animais: Animal[];
    consultas: Consulta[];
    veterinarios: Veterinario[];
    proximoIdConsulta: number;
    agendarConsulta(nomeAnimal: string, nomeVeterinario: string, dataHora: Date): Consulta;
    cancelarConsulta(id: number, motivo: string): void;
    gerarRelatorioConsultas(): void;
    gerarRelatorioAnimais(): void;
    calcularDesconto(c: Consulta): number;
    buscarAnimal(nome: string): Animal | undefined;
    buscarVeterinario(nome: string): Veterinario | undefined;
}
//# sourceMappingURL=ClinicaService.d.ts.map
import { Container } from "./Container";
import { ItemTransportavel } from "./ItemTransportavel";


class ContainerPerecivel extends Container<T>{

    private dataValidade: Date;

    constructor(conteudo: [T], id: number, peso: number, dataValidade: Date){
        super(conteudo[T], id, peso);
        this.dataValidade = dataValidade;

    }

    getDataValidade(): Date {
        return this.dataValidade;
    }

    setDataValidade(dataValidade: Date): void {
        this.dataValidade = dataValidade;
    }

    obterDetalhes(): string {
        return 'Container Perecível';
    }
}export {ContainerPerecivel}
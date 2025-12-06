import { ItemTransportavel } from "./ItemTransportavel";

class Perecivel extends ItemTransportavel{

    temperaturaIdeal: number;

    constructor(id: number, temperaturaIdeal: number, peso: number) {
        super(id,peso);
        this.temperaturaIdeal = temperaturaIdeal;
    }

    getTemperaturaIdeal(): number {
        return this.temperaturaIdeal;
    }

    setTemperaturaIdeal(temperaturaIdeal: number): void {
        this.temperaturaIdeal = temperaturaIdeal;
    }

}export {Perecivel}
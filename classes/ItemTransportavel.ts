abstract class ItemTransportavel{

    public id: number;
    protected peso: number;

    constructor(id: number, peso: number) {
        this.id = id;
        this.peso = peso;
    }

    getPeso(): number {
        return this.peso;
    }
    setPeso(peso: number): void {
        this.peso = peso;
    }

    getId(): number {
        return this.id;
    }
    setId(id: number): void {
        this.id = id;
    }
    
    obterDetalhes():string{
        return ' ';
    }

} export{ItemTransportavel} 
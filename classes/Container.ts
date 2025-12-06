import { ItemTransportavel } from "./ItemTransportavel";

class Container<T> extends ItemTransportavel{

    private conteudo: [T];    


    constructor(conteudo: [T], id: number, peso: number){
        super(id,peso);
        this.conteudo = conteudo;

    }
    public adicionar(item: T){
        this.conteudo = [item];
    
    }
    public pesoTotal(){

    }

}export {Container}
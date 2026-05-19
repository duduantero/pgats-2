class ServicosPagamento{
    
    constructor() {
        this.listaDePagamentos = [];
    }

    pagar(codigoBarras,empresa,valor){

        let categoria;
        if (valor > 100){
            categoria = "cara"
        } else if(valor <= 100){
            categoria = "padrão"
        }

        const novoPagamento = {
            codigoBarras : codigoBarras,
            empresa : empresa,
            valor : valor,
            categoria: categoria

        };
        this.listaDePagamentos.push(novoPagamento);
        return novoPagamento;
    }
    ultimoPagamento(){
        if (this.listaDePagamentos.length === 0){
            return null;
        } return this.listaDePagamentos[this.listaDePagamentos.length - 1];
    }


}

export default ServicosPagamento;
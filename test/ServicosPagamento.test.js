import ServicosPagamento  from "../src/ServicosPagamento.js"
import { describe, it } from "mocha";
import assert from "node:assert"




describe('Testes da classe ServicoDePagamento', () => {
    let servico;
    beforeEach(()=>{
        servico = new ServicosPagamento();


    })

    it('Deve criar um pagamento com categoria "cara" quando o valor for maior que 100',()=>{
        const pagamento1 = servico.pagar('0987-7656-3475','Samar',156.87);

        assert.equal(pagamento1.codigoBarras,'0987-7656-3475');
        assert.equal(pagamento1.empresa,'Samar');
        assert.equal(pagamento1.valor,156.87);
        assert.equal(pagamento1.categoria,'cara')

    })
    it('Deve criar um pagamento com categoria "padrão" quando o valor for menor ou igual a 100',()=>{

        const pagamento2 = servico.pagar('0827-5647-1113','Ifood',50.0);
        assert.equal(pagamento2.codigoBarras,'0827-5647-1113');
        assert.equal(pagamento2.empresa,'Ifood');
        assert.equal(pagamento2.valor,50.0);
        assert.equal(pagamento2.categoria,'padrão')

    })
    it('Deve consultar com sucesso apenas o último pagamento realizado',()=>{
        servico.pagar('0447-7756-0633','Uber',150.0);
        const segundoPagamento = servico.pagar('2222', 'Empresa B', 200.00);

       const ultimo = servico.ultimoPagamento();

        assert.deepEqual(segundoPagamento,ultimo);


        
    })
    it('Deve retornar null ao consultar o último pagamento em uma lista vazia',()=>{
        const ultimo = servico.ultimoPagamento();
        assert.deepEqual(ultimo,null);
        
    })
})
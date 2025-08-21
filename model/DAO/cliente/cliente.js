/****************************************************************************************
 * Objetivo: Criar a comunicação com o Banco de Dados para fazer o CRID de Cliente
 * Data: 21/08/2025
 * Autor: Isabelly Lima
 * Versão: 1.0
 ***************************************************************************************/
//Import da biblioteca do prisma client para executar os scripts SQL
const{ PrismaClient } = require('@prisma/client')

//Instancia (criar um objeto a ser utilizado) a biblioteca do prisma/client
 const  prisma = new PrismaClient()

//Função para atualizar um filme existente
const updateCliente = async function(cliente){
    try {
        let sql = `update tbl_clientesTeste set   nome             = '${cliente.nome}',
                                                  email            = '${cliente.email}',
                                                  data_nascimento  = '${cliente.data_nascimento}',
                                                  telefone         = '${cliente.telefone}'
                                                
                                where id = ${cliente.id}
                                `

        let resultCliente = await prisma.$executeRawUnsafe(sql)

        if(resultCliente)
            return true
        else
          return false
    } catch (error) {
        return false
    }
}

const selectByIdCliente = async function(id){
    try {
        let sql = `select * from tbl_clientesTeste where id = ${id}`

        let result = await prisma.$queryRawUnsafe(sql)

        if(result)
            return result
        else
        return false
    } catch (error) {
        return false
    }
    
}

module.exports = {
    updateCliente,
    selectByIdCliente
}
/**************************************************************************************
 * Objetivo: Controller responsável pela regra de negócio referente ao CRUD de Clientes
 * Data: 21/08/2025
 * Autor: Isabelly Lima
 * Versão: 1.0
 *************************************************************************************/

//Import do arquivo de mensagens e status code do projeto
const message = require('../../modulo/config.js')

//Import do arquivo para realizar o CRUD de dados no Banco de dados
const clienteDAO = require('../../model/DAO/cliente/cliente.js')

//Função para tratar a inserção de um novo filme no DAO

const atualizarCliente = async function(id, idioma, contentType){
    try {
        if(String(contentType).toLowerCase() == 'application/json')
            {
    
                if (id                           == ''  || id                           == undefined   || id               == null            || isNaN(id) ||         id <=0   ||              
                    cliente.nome                 == ''  || cliente.nome                 == undefined   || cliente.nome     == null            || cliente.nome.length     > 100 ||
                    cliente.email                == ''  || cliente.email                == undefined   || cliente.email    == null            || cliente.email.length    > 200 ||
                    cliente.data_nascimento      == ''  || cliente.data_nascimento      == undefined   || cliente.data_nascimento     == null ||
                    cliente.telefone             == ''  || cliente.telefone             == undefined   || cliente.telefone == null            || cliente.telefone.length > 20

                )
                {
                    return message.ERROR_REQUIRED_FIELDS //400
                }else{
                    //Validação para verificar se o ID existe no Banco de Dados
                    let resultCliente = await clienteDAO.selectByIdCliente(parseInt(id))

                    if(resultCliente != false || typeof(resultCliente) == 'object'){
                        if(resultCliente.length > 0){
                            //Update
                            //Adiciona o ID do filme no JSON com os dados
                            cliente.id = parseInt(id)

                            let result = await clienteDAO.updateCliente(cliente)

                            if(result){
                                return message.SUCESS_UPDATED_ITEM //200
                            }else{
                                return message.ERROR_INTERNAL_SERVER_MODEL //500
                            }
                        }else{
                            return message.ERROR_NOT_FOUND //404
                        }
                    }else{
                        return message.ERROR_INTERNAL_SERVER_MODEL //500
                    }
                }
            }else{
                return message.ERROR_CONTENT_TYPE //415
            }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }           
}

const buscarCliente = async function(id){
    try {
        if(id == '' || id == undefined || id == null || isNaN(id) || id <=0){
            return message.ERROR_REQUIRED_FIELDS //400
        }else{
            dadosCliente = {}

            let resultCliente = await clienteDAO.selectByIdCliente(parseInt(id))
            console.log(resultCliente)
            if(resultCliente != false || typeof(resultCliente) == 'object'){
                if(resultCliente.length > 0){
                    //Criando um JSON de retorno de dados para a API
                    dadosCliente.status = true
                    dadosCliente.status_code = 200
                    dadosCliente.cliente = resultCliente 

                    return dadosCliente //200
                }else{
                    return message.ERROR_NOT_FOUND //404
                }
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL //500
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

module.exports = {
    atualizarCliente,
    buscarCliente
}
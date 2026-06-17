const configMessages = require('../modulo/configMessages.js')
const tipoDAO = require('../../model/DAO/tipo/tipo.js')


const listartipo = async function() {

    let customMessage = JSON.parse(JSON.stringify(configMessages))
        try {
                let result = await tipoDAO.selectALLTipo()   
                if (result) {
                    if (result.length>0) {
                        customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                        customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                        customMessage.DEFAULT_MESSAGE.response.count = result.length
                        customMessage.DEFAULT_MESSAGE.response.tipo = result
                        
                        return customMessage.DEFAULT_MESSAGE
                    }else{
                        return customMessage.ERROR_NOT_FOUND
                    }
                }else{
                        return customMessage.ERROR_INTERNAL_SERVER_MODEL
                }
            } catch (error) {
                console.log(error)
            return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER //500 controll
            }
}
const buscartipo = async function(id) {
    let customMessage = JSON.parse(JSON.stringify(configMessages))

    try {
        if(id == undefined || String(id).replaceAll(' ', '') == '' || id == null || isNaN(id) || id <= 0){
            customMessage.ERROR_BAD_REQUEST = '[ID] inválido'
            return customMessage
        }else{
            let result = await tipoDAO.selectByIdTipo(id)

            if(result){

                if(result.length>0){
                    customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                    customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                    customMessage.DEFAULT_MESSAGE.response.tipo = result

                    return customMessage.DEFAULT_MESSAGE
                }else{
                    return customMessage.ERROR_NOT_FOUND
                }
            }else{
                return customMessage.ERROR_INTERNAL_SERVER_MODEL
            }
        }
    } catch (error) {
        console.log(error)
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

module.exports = {
    listartipo,
    buscartipo
}

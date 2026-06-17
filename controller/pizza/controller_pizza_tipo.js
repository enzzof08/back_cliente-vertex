const configMessages = require('../modulo/configMessages.js')

const pizTipDAO = require('../../model/DAO/pizza_tipo/pizza_tipo.js')


const listarPizzaTipo = async function () {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await pizTipDAO.selectALL_PizzaTipo()
        if (result) {
            if (result.length > 0) {
                customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                customMessage.DEFAULT_MESSAGE.response.count = result.length
                customMessage.DEFAULT_MESSAGE.response.pizza_tipo = result

                return customMessage.DEFAULT_MESSAGE
            } else {
                return customMessage.ERROR_NOT_FOUND
            }
        } else {
            return customMessage.ERROR_INTERNAL_SERVER_MODEL
        }
    } catch (error) {
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const buscarPizzaTipo = async function (id) {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        if (id == undefined || String(id).replaceAll(' ', '') == '' || id == '' || id == null || isNaN(id) || id <= 0) {
            customMessage.ERROR_BAD_REQUEST.field = '[ID] INVÁLIDO'
            return customMessage.ERROR_BAD_REQUEST //400
        } else {
            let result = await pizTipDAO.select_ByIdPizzaTipo(id)
            if (result) {
                if (result.length > 0) {
                    customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                    customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                    customMessage.DEFAULT_MESSAGE.response.pizza_tipo = result

                    return customMessage.DEFAULT_MESSAGE
                } else {
                    return customMessage.ERROR_NOT_FOUND
                }
            } else {
                return customMessage.ERROR_INTERNAL_SERVER_MODEL
            }
        }

    } catch (error) {
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const buscarPizzasIdTipo = async function (idTipo) {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        if (idTipo == undefined || String(idTipo).replaceAll(' ', '') == '' || idTipo == '' || idTipo == null || isNaN(idTipo) || idTipo <= 0) {
            customMessage.ERROR_BAD_REQUEST.field = '[ID_TIPO] INVÁLIDO'
            return customMessage.ERROR_BAD_REQUEST //400
        } else {
            let result = await pizTipDAO.select_pizza_porID_tipo(idTipo)
            if (result) {
                if (result.length > 0) {
                    customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                    customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                    customMessage.DEFAULT_MESSAGE.response.pizza_tipo = result

                    return customMessage.DEFAULT_MESSAGE
                } else {
                    return customMessage.ERROR_NOT_FOUND
                }
            } else {
                return customMessage.ERROR_INTERNAL_SERVER_MODEL
            }
        }

    } catch (error) {
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const buscarTipoIdPizza = async function (idPizza) {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        if (idPizza == undefined || String(idPizza).replaceAll(' ', '') == '' || idPizza == '' || idPizza == null || isNaN(idPizza) || idPizza <= 0) {
            customMessage.ERROR_BAD_REQUEST.field = '[ID_PIZZA] INVÁLIDO'
            return customMessage.ERROR_BAD_REQUEST //400
        } else {
            let result = await pizTipDAO.select_tipo_porID_pizza(idPizza)
            if (result) {
                if (result.length > 0) {
                    customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                    customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                    customMessage.DEFAULT_MESSAGE.response.pizza_tipo = result

                    return customMessage.DEFAULT_MESSAGE
                } else {
                    return customMessage.ERROR_NOT_FOUND
                }
            } else {
                return customMessage.ERROR_INTERNAL_SERVER_MODEL
            }
        }

    } catch (error) {
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}


module.exports = {
    listarPizzaTipo,
    buscarPizzaTipo,
    buscarPizzaTipo,
    buscarPizzasIdTipo,
    buscarTipoIdPizza
}
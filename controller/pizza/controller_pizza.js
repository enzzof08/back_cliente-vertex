const configMessages = require('../modulo/configMessages.js')

const pizzaDAO = require('../../model/DAO/pizza/pizza.js')

const controllerPizzaTipo = require('./controller_pizza_tipo.js')


const listarPizza = async function () {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await pizzaDAO.selectALL_pizza()

        if (result) {
            if (result.length > 0) {

                for (pizza of result) {

                    let resultTipos = await controllerPizzaTipo.buscarTipoIdPizza(pizza.id)

                    if (resultTipos.status) {

                        pizza.tipo = resultTipos.response.pizza_tipo

                    }
                }
                customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                customMessage.DEFAULT_MESSAGE.response.count = result.length
                customMessage.DEFAULT_MESSAGE.response.pizza = result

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

const buscarPizza = async function (id) {
    let customMessage = JSON.parse(JSON.stringify(configMessages))
    try {
        if (id == undefined || String(id).replaceAll(' ', '') == '' || id == '' || id == null || isNaN(id) || id <= 0) {
            customMessage.ERROR_BAD_REQUEST.field = '[ID] INVÁLIDO'
            return customMessage.ERROR_BAD_REQUEST //400

        } else {

            let result = await pizzaDAO.select_ByIdPizza(id)

            if (result) {


                if (result.length > 0) {

                    for (pizza of result) {


                        let resultTipos = await controllerPizzaTipo.buscarTipoIdPizza(pizza.id)

                        if (resultTipos.status) {

                            pizza.tipo = resultTipos.response.pizza_tipo

                        }
                    }

                    customMessage.DEFAULT_MESSAGE.status = customMessage.SUCCESS_RESPONSE.status
                    customMessage.DEFAULT_MESSAGE.status_code = customMessage.SUCCESS_RESPONSE.status_code
                    customMessage.DEFAULT_MESSAGE.response.pizza = result

                    return customMessage.DEFAULT_MESSAGE //200
                } else {
                    return customMessage.ERROR_NOT_FOUND //404
                }
            } else {
                return customMessage.ERROR_INTERNAL_SERVER_MODEL //500 (Model)
            }
        }
    } catch (error) {
        return customMessage.ERROR_INTERNAL_SERVER_CONTROLLER //500 (controller)
    }
}


module.exports = {

    listarPizza,
    buscarPizza
}
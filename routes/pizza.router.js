const express   = require ('express')
const bodyparser = require('body-parser')

const bodyparserJSON = bodyparser.json()
const router = express.Router()

const controllerPizza = require('../controller/pizza/controller_pizza.js')


router.get('/', bodyparserJSON, async function(request, response){

    let result = await controllerPizza.listarPizza()
    
    response.status(result.status_code)
    response.json(result)

})
router.get('/:id', bodyparserJSON, async function(request, response){
    let id = request.params.id
    let result = await controllerPizza.buscarPizza(id)
    
    response.status(result.status_code)
    response.json(result)

})


module.exports = router
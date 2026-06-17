
const knex = require('knex')
const knexdatabaseConfig = require('../../database_config/knexConfig.js')
const knexConection = knex(knexdatabaseConfig.development)

const select_ByIdPizza = async function (id) {
    try {
        let sql = `select * from tbl_pizza where id=${id};`

        let result = await knexConection.raw(sql)

        if (Array.isArray(result)) {
            return result[0]
        } else {
            return false
        }

    } catch (error) {
        return false
    }
}

const selectALL_pizza = async function () {
    try {

        let sql = 'select * from tbl_pizza order by id desc'

        let result = await knexConection.raw(sql)

        if (Array.isArray(result)) {
            return result[0]
        } else {
            return false
        }
    } catch (error) {
        return false
    }
}


module.exports = {
    selectALL_pizza,
    select_ByIdPizza,
    
}
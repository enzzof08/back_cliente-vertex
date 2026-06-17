const knex = require('knex')
const knexdatabaseConfig = require('../../database_config/knexConfig.js')
const knexConection = knex(knexdatabaseConfig.development)

const selectByIdTipo = async function(id){
    try {
        let sql = `select * from tbl_tipo where id = ${id}`

        let result = await knexConection.raw(sql)
        if(Array.isArray(result)){
            return result[0]
        }else{
            return false
        }

    } catch (error) {
        return false
    }
}
const selectALLTipo = async function(){
    try {
        let sql = 'select * from tbl_tipo order by id desc'

        let result = await knexConection.raw(sql)
        if(result && result[0]){
            return JSON.parse(JSON.stringify(result[0])) 
        }else {
            return false
        }

    } catch (error) {
        return false
    }
}


module.exports={
    selectALLTipo,
    selectByIdTipo
}



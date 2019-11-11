/**
 * Role.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {
    seedData:[
        {
            name: ['ADMIN','STUDENT', 'GUEST', 'TEACHER', 'PRINCIPAL']
        }
    ],
  attributes: {
    name: {
        type: "String",
        unique: true,
        required: true
    },
    description:{
        type: "string"
    },
    permissions:{
        collection: "permission",
        via: "roles"
    }
  },

};


/**
 * Resources.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {
  attributes: {
    permission: {
        type: "String",
        required: true,
        unique: true,
        minLength: 2
    },
    description:{
        type: "String"
    },
    persons: {
        collection: "person",
        via: "permissions"
    },
    roles:{
        collection: "role",
        via: "permissions"
    }
  },

};


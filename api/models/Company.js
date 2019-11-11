/**
 * Company.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {

    name:{
        type: "string",
        required: true,
    },

    tagline:{
        type: "string"
    },

    address:{
        type: "string"  
    },

    phone:{
        type: "string"  
    },

    fax:{
        type: "string"  
    },

    email:{
        type: "string"  
    },

    taxid:{
        type: "string"  
    },

    currency:{
        type: "string"  
    }

  },

};


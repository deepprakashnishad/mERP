module.exports = {


  friendlyName: 'Rename _id field',


  description: 'Renaming is applicable for mongodb as it generates _id field',


  inputs: {
    inputArr:{
    	type:"ref"
    }
  },


  exits: {
    success: {},
    mError: {success: false, "msg": "Some error occured"}
  },


  fn: async function (inputs, exits) {
    if(inputs.inputArr){
      try{
        var finalResult = inputs.inputArr.map(ele=>{
          ele['id'] = ele['_id'];
          delete ele['_id'];
          return ele;
        });

        return exits.success(finalResult);
      }catch(err){
        throw 'mError';
      }
      return exits.success(inputs.inputArr);
    }else{
      return exits.success(inputs.inputArr);
    }
  }
};


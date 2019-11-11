module.exports = {


  friendlyName: 'Compare Arrays',


  description: '',


  inputs: {
    arr1:{ 
      type:"json",
      required: true
    },
    arr2:{ 
      type:"json",
      required: true
    },
  },


  exits: {
    success: {}
  },


  fn: async function (inputs, exits) {
  	var arr1=inputs.arr1;
  	var arr2=inputs.arr2;

    if(arr1.length !==  arr2.length){
      return exits.success(false);
    }

    var newArray1 = arr1.filter((ele)=> arr2.indexOf(ele)>=0);
    if(newArray1.length !== arr1.length){
    	return exits.success(false);
    }
    
    var newArray2 = arr2.filter((ele)=> arr1.indexOf(ele)>=0);
	if(newArray2.length !== arr2.length){
    	return exits.success(false);
    }

    return exits.success(true);
    
  }
};


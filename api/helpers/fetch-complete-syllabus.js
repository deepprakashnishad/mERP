module.exports = {


  friendlyName: 'Fetch complete syllabus',


  description: '',

  inputs: {
    sylDetail: {
      type: "json",
      required: true
    }
  },

  exits: {
    success: {},
    dbError: {success: false, "msg": "Some database error occured"}
  },

  fn: async function (inputs,exits) {
    var sylDetail;
    sylDetail = inputs.sylDetail;
    try{
      sylDetail = await SylDetail.findOne({id: sylDetail.id})
                            .populate('topics').populate('children', {sort: 'order ASC'});
      for (var i = 0; i < sylDetail.children.length; i++) {
        sylDetail.children[i] = await sails.helpers.fetchCompleteSyllabus(sylDetail.children[i]);
      }
    }catch(error){
      return 'dbError';
    }
    console.log(sylDetail);
    return exits.success(sylDetail);
  }
};


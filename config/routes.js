/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {


  //  ╦ ╦╔═╗╔╗ ╔═╗╔═╗╔═╗╔═╗╔═╗
  //  ║║║║╣ ╠╩╗╠═╝╠═╣║ ╦║╣ ╚═╗
  //  ╚╩╝╚═╝╚═╝╩  ╩ ╩╚═╝╚═╝╚═╝

  /***************************************************************************
  *                                                                          *
  * Make the view located at `views/homepage.ejs` your home page.            *
  *                                                                          *
  * (Alternatively, remove this and add an `index.html` file in your         *
  * `assets` directory)                                                      *
  *                                                                          *
  ***************************************************************************/

  '/': {
    view: 'pages/homepage'
  },
  
  'POST /UserLogin': {controller: "UserLogin", action:"signup"},
  'DELETE /UserLogin': {controller: "UserLogin", action:"delete"},
  'PUT /UserLogin': {controller: "UserLogin", action:"update"},
  'POST /UserLogin/login': {
      controller: "UserLogin", 
      action:"login"
  },

  'POST /Board': {controller: "Board", action:"create"},
  'DELETE /Board/:id': {controller: "Board", action:"delete"},
  'PUT /Board': {controller: "Board", action:"update"},
  'PUT /Board/replaceCollection': {controller: "Board", action: "replaceCollection"},
  'GET /Board': {controller: "Board", action:"get"},

  'POST /Course': {controller: "Course", action:"create"},
  'DELETE /Course/:id': {controller: "Course", action:"delete"},
  'PUT /Course': {controller: "Course", action:"update"},
  'GET /Course': {controller: "Course", action:"get"},

  'POST /Subject': {controller: "Subject", action:"create"},
  'DELETE /Subject/:id': {controller: "Subject", action:"delete"},
  'PUT /Subject': {controller: "Subject", action:"update"},
  'GET /Subject': {controller: "Subject", action:"get"},

  'POST /School': {controller: "School", action:"create"},
  'DELETE /School/:id': {controller: "School", action:"delete"},
  'PUT /School': {controller: "School", action:"update"},
  'GET /School': {controller: "School", action:"get"},

  'POST /Syllabus': {controller: "Syllabus", action:"create"},
  'DELETE /Syllabus/:id': {controller: "Syllabus", action:"delete"},
  'PUT /Syllabus': {controller: "Syllabus", action:"update"},
  'GET /Syllabus': {controller: "Syllabus", action:"get"},
  'GET /Syllabus/getCompleteSyllabusTree': {controller: "Syllabus", action:"getCompleteSyllabusTree"},
  'PUT /Syllabus/replaceCollection': {controller: "Syllabus", action: "updateSyllabusDetail"},

  'POST /SyllabusDetail': {controller: "SyllabusDetail", action:"create"},
  'DELETE /SyllabusDetail/:id': {controller: "SyllabusDetail", action:"delete"},
  'PUT /SyllabusDetail': {controller: "SyllabusDetail", action:"update"},
  'PUT /SyllabusDetail/reorder': {controller: "SyllabusDetail", action:"reorder"},
  'PUT /SyllabusDetail/level-upgrade': {controller: "SyllabusDetail", action:"levelUpgrade"},
  'GET /SyllabusDetail': {controller: "SyllabusDetail", action:"get"},
  'GET /SyllabusDetail/list': {controller: "SyllabusDetail", action:"list"},

  'POST /Topic': {controller: "Topic", action:"create"},
  'DELETE /Topic/:id': {controller: "Topic", action:"delete"},
  'PUT /Topic': {controller: "Topic", action:"update"},
  'GET /Topic': {controller: "Topic", action:"get"},

  'POST /Role': {controller: "Role", action:"create"},
  'DELETE /Role/:id': {controller: "Role", action:"delete"},
  'PUT /Role': {controller: "Role", action:"update"},
  'PUT /Role/updateResourceCollection': {controller: "Role", action:"updateRoleResources"},
  'GET /Role': {controller: "Role", action:"get"},

  'POST /Resource': {controller: "Resource", action:"create"},
  'DELETE /Resource/:id': {controller: "Resource", action:"delete"},
  'PUT /Resource': {controller: "Resource", action:"update"},
  'GET /Resource': {controller: "Resource", action:"get"},

  'POST /Person': {controller: "Person", action:"create"},
  'DELETE /Person/:id': {controller: "Person", action:"delete"},
  'PUT /Person': {controller: "Person", action:"update"},  
  'GET /Person': {controller: "Person", action:"get"},  
  'GET /Person/get': {controller: "Person", action:"fetchFilteredList"},  
  'PATCH /Person/assignResource': {controller: "Person", action:"assignResourceToPerson"},  
  'PATCH /Person/removeResource': {controller: "Person", action:"removeResourceFromPerson"}, 
  'PATCH /Person/updateResourceCollection': {controller: "Person", action:"updateResources"}, 

  'POST /Exam': {controller: "Exam", action:"create"},
  'DELETE /Exam/:id': {controller: "Exam", action:"delete"},
  'PUT /Exam': {controller: "Exam", action:"update"},
  'GET /Exam': {controller: "Exam", action:"get"},

  'POST /Question': {controller: "Question", action:"create"},
  'DELETE /Question/:id': {controller: "Question", action:"delete"},
  'PUT /Question': {controller: "Question", action:"update"},
  'GET /Question/fetch?:id': {controller: "Question", action:"myGet"},
  'GET /Question/get': {controller: "Question", action:"fetchFilteredList"},  
};
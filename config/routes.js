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

  
  'POST /Role': {controller: "Role", action:"create"},
  'DELETE /Role/:id': {controller: "Role", action:"delete"},
  'PUT /Role': {controller: "Role", action:"update"},
  'PUT /Role/updatePermissionCollection': {controller: "Role", action:"updateRolePermissions"},
  'GET /Role': {controller: "Role", action:"get"},

  'POST /Permission': {controller: "Permission", action:"create"},
  'DELETE /Permission/:id': {controller: "Permission", action:"delete"},
  'PUT /Permission': {controller: "Permission", action:"update"},
  'GET /Permission': {controller: "Permission", action:"get"},

  'POST /Partner': {controller: "Partner", action:"create"},
  'DELETE /Partner/:id': {controller: "Partner", action:"delete"},
  'PUT /Partner': {controller: "Partner", action:"update"},
  'GET /Partner': {controller: "Partner", action:"get"},

  'POST /Milkman': {controller: "Milkman", action:"create"},
  'DELETE /Milkman/:id': {controller: "Milkman", action:"delete"},
  'PUT /Milkman': {controller: "Milkman", action:"update"},
  'GET /Milkman': {controller: "Milkman", action:"get"},

  'POST /Bank': {controller: "Bank", action:"create"},
  'DELETE /Bank/:ifsc': {controller: "Bank", action:"delete"},
  'PUT /Bank': {controller: "Bank", action:"update"},
  'GET /Bank': {controller: "Bank", action:"get"},
  'GET /Bank/accounts': {controller: "Bank", action:"getBankAccounts"},
  'POST /Bank/add-account': {controller: "Bank", action:"addAccount"},

  'POST /Address': {controller: "Address", action:"create"},
  'DELETE /Address/:id': {controller: "Address", action:"delete"},
  'PUT /Address': {controller: "Address", action:"update"},
  'GET /Address': {controller: "Address", action:"get"},

  'POST /Address/country': {controller: "Address", action:"createCountry"},
  'DELETE /Address/country/:id': {controller: "Address", action:"deleteCountry"},
  'PUT /Address/country': {controller: "Address", action:"updateCountry"},
  'GET /Address/country': {controller: "Address", action:"getCountries"},

  'POST /Address/country-group': {controller: "Address", action:"createCountryGroup"},
  'DELETE /Address/country-group/:id': {controller: "Address", action:"deleteCountryGroup"},
  'PUT /Address/country-group': {controller: "Address", action:"updateCountryGroup"},
  'GET /Address/country-group': {controller: "Address", action:"getCountryGroup"},

  'POST /Person': {controller: "Person", action:"create"},
  'DELETE /Person/:id': {controller: "Person", action:"delete"},
  'PUT /Person': {controller: "Person", action:"update"},  
  'GET /Person': {controller: "Person", action:"get"},  
  'GET /Person/get': {controller: "Person", action:"fetchFilteredList"},  
  'POST /Team': {controller: "Person", action:"createTeam"},
  'DELETE /Team/:id': {controller: "Person", action:"deleteTeam"},
  'PUT /Team': {controller: "Person", action:"updateTeam"},  
  'GET /Team': {controller: "Person", action:"getTeams"},  
  'GET /Team/get': {controller: "Person", action:"fetchFilteredTeamList"},  
  'PATCH /Person/assignPermission': {controller: "Person", action:"assignPermissionToPerson"},  
  'PATCH /Person/removePermission': {controller: "Person", action:"removePermissionFromPerson"}, 
  'PATCH /Person/updatePermissionCollection': {controller: "Person", action:"updatePermissions"}, 

  'POST /Accounts/PaymentTerms': {controller: "Accounts", action:"createPaymentTerm"},
  'PUT /Accounts/PaymentTerms': {controller: "Accounts", action:"updatePaymentTerm"},
  'DELETE /Accounts/PaymentTerms/:id': {controller: "Accounts", action:"deletePaymentTerm"},
  'GET /Accounts/PaymentTerms': {controller: "Accounts", action:"getPaymentTerms"},  

  'POST /Accounts/Tax': {controller: "Accounts", action:"createTax"},
  'PUT /Accounts/Tax': {controller: "Accounts", action:"updateTax"},
  'DELETE /Accounts/Tax/:id': {controller: "Accounts", action:"deleteTax"},
  'GET /Accounts/Tax': {controller: "Accounts", action:"getTaxes"},  
  'POST /Accounts/tax/getTaxesByIds': {controller: "Accounts", action:"getTaxesByIds"},  

  'POST /Accounts/tax-accounts': {controller: "Accounts", action:"createTaxAccount"},
  'PUT /Accounts/tax-accounts': {controller: "Accounts", action:"updateTaxAccount"},
  'DELETE /Accounts/tax-accounts/:id': {controller: "Accounts", action:"deleteTaxAccount"},
  'GET /Accounts/tax-accounts': {controller: "Accounts", action:"getTaxAccounts"},  
  'POST /Accounts/tax-accounts/getTaxAccountsByIds': {controller: "Accounts", action:"getTaxAccountsByIds"},  

  'POST /Accounts/tax-groups': {controller: "Accounts", action:"createTaxGroup"},
  'PUT /Accounts/tax-groups': {controller: "Accounts", action:"updateTaxGroup"},
  'DELETE /Accounts/tax-groups/:id': {controller: "Accounts", action:"deleteTaxGroup"},
  'GET /Accounts/tax-groups': {controller: "Accounts", action:"getTaxGroups"},  

  'POST /Accounts/fiscal-position': {controller: "Accounts", action:"createFiscalPosition"},
  'PUT /Accounts/fiscal-position': {controller: "Accounts", action:"updateFiscalPosition"},
  'DELETE /Accounts/fiscal-position/:id': {controller: "Accounts", action:"deleteFiscalPosition"},
  'GET /Accounts/fiscal-position': {controller: "Accounts", action:"getFiscalPositions"},
  'GET /Accounts/fiscal-position/getFiscalPositionById': {controller: "Accounts", action:"getFiscalPositionById"},

  'POST /Accounts/journal': {controller: "Accounts", action:"createJournal"},
  'PUT /Accounts/journal': {controller: "Accounts", action:"updateJournal"},
  'DELETE /Accounts/journal/:id': {controller: "Accounts", action:"deleteJournal"},
  'GET /Accounts/journal': {controller: "Accounts", action:"getJournals"},

  'POST /Brand': {controller: "Brand", action:"create"},
  'DELETE /Brand/:id': {controller: "Brand", action:"delete"},
  'PUT /Brand': {controller: "Brand", action:"update"},
  'GET /Brand': {controller: "Brand", action:"get"},
  'POST /Brand/uploadAvatar': {controller: "Brand", action:"uploadAvatar"},

  'POST /Facet': {controller: "Facet", action:"create"},
  'DELETE /Facet/:id': {controller: "Facet", action:"delete"},
  'PUT /Facet': {controller: "Facet", action:"update"},
  'GET /Facet': {controller: "Facet", action:"get"},

  'POST /Category': {controller: "Category", action:"create"},
  'DELETE /Category/:id': {controller: "Category", action:"delete"},
  'PUT /Category': {controller: "Category", action:"update"},
  'GET /Category': {controller: "Category", action:"get"},
  'GET /Category/fetchCategoryTree': {controller: "Category", action:"fetchCategoryTree"},
  'PATCH /Category/assignFacets': {controller: "Category", action:"assignFacets"},  
  'PATCH /Category/removeFacets': {controller: "Category", action:"removeFacets"}, 
  'PATCH /Category/updateFacets': {controller: "Category", action:"updateFacets"}, 
  'PATCH /Category/assignParents': {controller: "Category", action:"assignParents"},  
  'PATCH /Category/removeParents': {controller: "Category", action:"removeParents"}, 
  'PATCH /Category/updateParents': {controller: "Category", action:"updateParents"},
  'PATCH /Category/assignChildrens': {controller: "Category", action:"assignChildrens"},  
  'PATCH /Category/removeChildrens': {controller: "Category", action:"removeChildrens"}, 
  'PATCH /Category/updateChildrens': {controller: "Category", action:"updateChildrens"},  

  'POST /CategoryTree': {controller: "CategoryTree", action:"create"},
  'DELETE /CategoryTree/:id': {controller: "CategoryTree", action:"delete"},
  'PUT /CategoryTree': {controller: "CategoryTree", action:"update"},
  'GET /CategoryTree': {controller: "CategoryTree", action:"get"},
  'GET /CategoryTree/fetchCategoryTree': {controller: "CategoryTree", action:"fetchCategoryTree"},

  'POST /Product': {controller: "Product", action:"create"},
  'DELETE /Product/:id': {controller: "Product", action:"delete"},
  'PUT /Product': {controller: "Product", action:"update"},
  'GET /Product': {controller: "Product", action:"get"},
  'GET /Product/:id': {controller: "Product", action:"getProductById"},
  'GET /Product/get': {controller: "Product", action:"fetchFilteredList"},
  'PATCH /Product/assignVariants': {controller: "Product", action:"assignVariants"},  
  'PATCH /Product/removeVariants': {controller: "Product", action:"removeVariants"},
  'POST /Product/uploadImages': {controller: "Product", action:"uploadImages"},
  'PATCH /Product/removeProductImage': {controller: "Product", action: "removeProductImage"},

  'POST /Variant': {controller: "Variant", action:"create"},
  'DELETE /Variant/:id': {controller: "Variant", action:"delete"},
  'PUT /Variant': {controller: "Variant", action:"update"},
  'GET /Variant/getById/:id': {controller: "Variant", action:"getById"},
  'GET /Variant/getByProductId/:productId': {controller: "Variant", action:"getByProductId"},
  'POST /Variant/uploadImages': {controller: "Variant", action:"uploadImages"},
  'PATCH /Variant/removeVariantImage': {controller: "Variant", action: "removeVariantImage"},

  'POST /Store': {controller: "Store", action:"create"},
  'DELETE /Store/:id': {controller: "Store", action:"delete"},
  'PUT /Store': {controller: "Store", action:"update"},
  'GET /Store': {controller: "Store", action:"get"},

  'POST /Inventory': {controller: "Inventory", action:"create"},
  'DELETE /Inventory/:storeid/:productid': {controller: "Inventory", action:"delete"},
  'PUT /Inventory': {controller: "Inventory", action:"update"},
  'GET /Inventory': {controller: "Inventory", action:"get"},

  'POST /Price': {controller: "Price", action:"create"},
  'DELETE /Price/:storeid/:productid': {controller: "Price", action:"delete"},
  'PUT /Price': {controller: "Price", action:"update"},
  'GET /Price': {controller: "Price", action:"get"},

  'POST /Tag': {controller: "Tag", action:"create"},
  'DELETE /Tag/:storeid/:productid': {controller: "Tag", action:"delete"},
  'PUT /Tag': {controller: "Tag", action:"update"},
  'GET /Tag': {controller: "Tag", action:"get"},

  'POST /Invoice': {controller: "Invoice", action:"create"},
  // 'DELETE /Invoice/:storeid/:invoiceId': {controller: "Invoice", action:"delete"},
  'PUT /Invoice': {controller: "Invoice", action:"update"},
  'GET /Invoice': {controller: "Invoice", action:"get"},
  'GET /Invoice/getMonthlySale': {controller: "Invoice", action:"getMonthlySale"},
};
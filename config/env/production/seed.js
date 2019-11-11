
module.exports = {
    seed: true,
    Permission: [{
        permission: 'CREATE_ROLE'
    }, {
        permission: 'UPDATE_ROLE'
    }, {
        permission: 'DELETE_ROLE'
    }, {
        permission: 'GET_ROLE'
    }, {
        permission: 'ASSIGN_ROLE_TO_USER'
    }, {
        permission: 'REMOVE_PERMISSION_FROM_USER'
    }, {
        permission: 'ASSIGN_PERMISSION_TO_USER'
    }, {
        permission: 'CREATE_PERMISSION'
    }, {
        permission: 'UPDATE_PERMISSION'
    }, {
        permission: 'DELETE_PERMISSION'
    }, {
        permission: 'GET_PERMISSION'
    }, {
        permission: 'GET_PERSON'
    },{
        permission: 'DELETE_PERSON'
    },{
        permission: 'CREATE_PERSON'
    },{
        permission: 'UPDATE_PERSON'
    }, {
        permission: 'CREATE_PARTNER'
    },{
        permission: 'UPDATE_PARTNER'
    }, {
        permission: 'DELETE_PARTNER'
    }, {
        permission: 'GET_PARTNER'
    }, {
        permission: 'CREATE_ADDRESS'
    },{
        permission: 'UPDATE_ADDRESS'
    }, {
        permission: 'DELETE_ADDRESS'
    }, {
        permission: 'GET_ADDRESS'
    }, {
        permission: 'CREATE_BANK'
    },{
        permission: 'UPDATE_BANK'
    }, {
        permission: 'DELETE_BANK'
    }, {
        permission: 'GET_BANK'
    }, {
        permission: 'ADD_BANK_ACCOUNT'
    },{
        permission: 'UPDATE_BANK_ACCOUNT'
    }, {
        permission: 'DELETE_BANK_ACCOUNT'
    }, {
        permission: 'GET_BANK_ACCOUNT'
    }, {
        permission: 'UPDATE_ACCOUNTS_CONFIG'
    }, {
        permission: 'CREATE_PRODUCT'
    },{
        permission: 'UPDATE_PRODUCT'
    }, {
        permission: 'DELETE_PRODUCT'
    }, {
        permission: 'GET_PRODUCT'
    }],

    Role: [{
        name: 'ADMIN'
    }, {
        name: 'TEACHER'
    }, {
        name: 'GUEST'
    }],

    Person:[{
        name: 'Administrator',
        email: 'admin@academic.com',
        mobile:'0000000000'
    }],
};
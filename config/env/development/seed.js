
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

    Board:[{
        shortName: 'CBSE',
        name: 'Central Board of Secondary Education'
    },{
        shortName: 'ICSE',
        name: 'Indian Certificate of Secondary Education' 
    }],

    Course:[{
        name: 'Nursery',
        shortName: 'Nursery',
        level:0
    }, {
        shortName: 'LKG',
        name: 'Lower Kinder Garden',
        level:0
    }, {
        shortName: 'UKG',
        name: 'Upper Kinder Garden',
        level:0
    }, {
        name: 'Class 1',
        shortName: 'Std 1',
        level:1
    }, {
        name: 'Class 2',
        shortName: 'Std 2',
        level:1
    }, {
        name: 'Class 3',
        shortName: 'Std 3',
        level:2
    }, {
        name: 'Class 4',
        shortName: 'Std 4',
        level:2
    }, {
        name: 'Class 5',
        shortName: 'Std 5',
        level:2
    }, {
        name: 'Class 6',
        shortName: 'Std 6',
        level:3
    }, {
        name: 'Class 7',
        shortName: 'Std 7',
        level:3
    }, {
        name: 'Class 8',
        shortName: 'Std 8',
        level:3
    }, {
        name: 'Class 9',
        shortName: 'Std 9',
        level:4
    }, {
        name: 'Class 10',
        shortName: 'Std 10',
        level:4
    }, {
        name: 'Class 11',
        shortName: 'Std 11',
        level:5
    }, {
        name: 'Class 12',
        shortName: 'Std 12',
        level:5
    }],
    Subject: [{
        name:'Mathematics',
        shortName: 'Maths'
    },{
        name: 'Science',
        shortName: 'Sc'
    }, {
        name:'Social Science',
        shortName: 'Sst'
    }, {
        name: 'General Knowledge',
        shortName: 'GK'
    }, {
        name: 'Hindi',
        shortName: 'Hindi'
    }, {
        name: 'English',
        shortName: 'English'
    }],
    Qualification: [{
        name: 'Bachelor of Science',
        shortName: 'B.Sc.',
        level: 4
    }, {
        name: 'Master of Science',
        shortName: 'M.Sc.',
        level: 4
    }, {
        name: 'Bachelor of Engineering',
        shortName: 'B.E.',
        level: 4
    }, {
        name: 'Master of Engineering',
        shortName: 'M.E.',
        level: 4
    }, {
        name: 'Phd',
        shortName: 'Phd',
        level: 4
    }]
};
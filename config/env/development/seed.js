
module.exports = {
    seed: true,
    Resource: [{
        resource: 'CREATE_ROLE'
    }, {
        resource: 'UPDATE_ROLE'
    }, {
        resource: 'DELETE_ROLE'
    }, {
        resource: 'GET_ROLE'
    }, {
        resource: 'CREATE_TOPIC'
    }, {
        resource: 'UPDATE_TOPIC'
    }, {
        resource: 'DELETE_TOPIC'
    }, {
        resource: 'GET_TOPIC'
    }, {
        resource: 'ASSIGN_ROLE_TO_USER'
    }, {
        resource: 'REMOVE_RESOURCE_FROM_USER'
    }, {
        resource: 'ASSIGN_RESOURCE_TO_USER'
    }, {
        resource: 'CREATE_RESOURCE'
    }, {
        resource: 'UPDATE_RESOURCE'
    }, {
        resource: 'DELETE_RESOURCE'
    }, {
        resource: 'GET_RESOURCE'
    }, {
        resource: 'GET_PERSON'
    },{
        resource: 'DELETE_PERSON'
    },{
        resource: 'CREATE_PERSON'
    },{
        resource: 'UPDATE_PERSON'
    },{
        resource: 'CREATE_BOARD'
    },{
        resource: 'UPDATE_BOARD'
    }, {
        resource: 'DELETE_BOARD'
    }, {
        resource: 'GET_BOARD'
    },{
        resource: 'CREATE_COURSE'
    },{
        resource: 'UPDATE_COURSE'
    }, {
        resource: 'DELETE_COURSE'
    }, {
        resource: 'GET_COURSE'
    }, {
        resource: 'CREATE_SUBJECT'
    },{
        resource: 'UPDATE_SUBJECT'
    }, {
        resource: 'DELETE_SUBJECT'
    }, {
        resource: 'GET_SUBJECT'
    }, {
        resource: 'CREATE_SCHOOL'
    },{
        resource: 'UPDATE_SCHOOL'
    }, {
        resource: 'DELETE_SCHOOL'
    }, {
        resource: 'GET_SCHOOL'
    }, {
        resource: 'CREATE_SYLLABUS'
    },{
        resource: 'UPDATE_SYLLABUS'
    }, {
        resource: 'DELETE_SYLLABUS'
    }, {
        resource: 'GET_SYLLABUS'
    },],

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
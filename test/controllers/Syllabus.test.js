var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe.only("SyllabusController", function () {
	var user;
	let token;
	let data = {"board":1, "course":1, "subject":1,"totalHours":60};

	before(function(){
		return new Promise(function(done){
			request(sails.hooks.http.app)
				.post("/UserLogin/login")
				.auth("0000000000", "admin")
				.send()
				.end(function(err, res){
					if(err) throw err;
					token = ***REMOVED***
					done();
				});
		});
	});
	describe('createSyllabus', function(){
		it('should not create syllabus and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Syllabus')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create syllabus and return syllabus with id', function(done){
			request(sails.hooks.http.app)
				.post('/Syllabus')
				.send(data)
				.set({Authorization: "Bearer "+token})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(201);
				res.body.should.have.property("board", data.board);
				res.body.should.have.property("totalMarks", 100);
				data = res.body;
				done();
			});
		});
	});

	describe('getSyllabusByQuery', function(){
		it('should get syllabus with given shortName', function(done){
			request(sails.hooks.http.app)
			.get('/Syllabus')
			.query({"board": data.board})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.be.aboveOrEqual(1);
				done();
			});
		});

		it('should get list of syllabuss', function(done){
			request(sails.hooks.http.app)
			.get('/Syllabus')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateSyllabus', function(){
		it('should not update syllabus and return permission denied', function(done){
			data.board = 2;
			request(sails.hooks.http.app)
			.put('/Syllabus')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update syllabus and return updated value', function(done){
			data.board = 2;
			request(sails.hooks.http.app)
				.put("/Syllabus")
				.set('Authorization', 'Bearer '+token)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("board", data.board);
					res.body[0].should.have.property("totalMarks", 100);
					done();
				});
		});
	});

	describe('deleteSyllabus', function(){
		it('should not delete syllabus and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Syllabus/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete syllabus and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Syllabus/'+data.id)
			.set('Authorization', 'Bearer '+token)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("board", data.board);
				done();
			});
		});
	});
});
module.exports.constants = {
	err_res:{
		permission_denied: {code: "access_denied", msg:"Permission denied"},
		db_error: {code: "db_error", msg: "Some database error"},
		no_match: {code: "no_match", msg: "Criteria not matched"},
		invalid_criteria: {code: "invalid_criteria", msg:"Provided value for criteria is invalid"},
		unique_rule_violation:{code:"unique_rule_violation", msg: "{msg}"}
	},

	getError: function(code, msg){
		return {code:code, msg: this.err_res[code].msg.replace("{msg}", msg)}
	},

	getCustomError: function(code, msg){
		return {code: code, msg: msg}
	}
}
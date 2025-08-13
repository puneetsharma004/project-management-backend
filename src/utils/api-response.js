class ApiResponse{
    constructor(statusCode, data, message = "Success"){
        this.statusCode = statusCode
        this.data = data
        this.message = message
        this.success = statusCode<400
    }
}

export {ApiResponse}

/*
When to use:
Default: Single main function/component per file
Named: Multiple utilities or when you want explicit naming
*/
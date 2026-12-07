export class NotFoundError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class InternalServerError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class UnSupportedMediaError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class UnAuthorizationError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class BadrequestError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class ForbiddenError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}

export class ConflictError extends Error{
    constructor(status,message){
        super()

        this.status = status
        this.message = message
    }
}
class AppError(Exception):
    status_code = 500

    def __init__(self, message):
        super().__init__(message)
        self.message = message

class validError(appError):
    status_code = 400


class notfoundErrror(appError):
    status_code = 300
    
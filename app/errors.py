class AppError(Exception):
    status_code = 500

    def __init__(self, message):
        super().__init__(message)
        self.message = message

class validError(AppError):
    status_code = 400


class notfoundErrror(AppError):
    status_code = 300
    
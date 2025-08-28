import { ISuccessResponse } from "src/interface/success-respons";

export const getSuccessRes = (
    data: object,
    statusCode: number = 200,
): ISuccessResponse => {
    return {
        statusCode,
        message: 'success',
        data,
    };
};
import { LoginSchema } from '../types/LoginSchema';
import loginForm, { setNameValue, setPasswordValue } from "@/features/AuthByUserName/model/slice/loginSlice"; //reducer loginReducer

describe('loginSlice.test', () => {
    test('test set username', () => {
        const state: DeepPartial<LoginSchema> = { username: '123' };
        expect(loginForm(
            state as LoginSchema,
            setNameValue('123123'),
        )).toEqual({ username: '123123' });
    });

    test('test set password', () => {
        const state: DeepPartial<LoginSchema> = { password: '123' };
        expect(loginForm(
            state as LoginSchema,
            setPasswordValue('123123'),
        )).toEqual({ password: '123123' });
    });
});

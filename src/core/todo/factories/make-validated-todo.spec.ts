import * as sanitizeStrMod from '@/utils/sanitize-str';
import {
  InvalidTodo,
  makeValidatedTodo,
  ValidTodo,
} from './make-validated-todo';
import * as validateTodoDescriptionMod from '../schemas/validate-todo-description';
import * as makeNewTodoMod from './make-new-todo';

describe('makeValidatedTodo (unit)', () => {
  test('deve chamar a função sanitizeStr com o valor correto', () => {
    const { description, sanitizeStrSpy } = makeMocks();
    makeValidatedTodo(description);

    expect(sanitizeStrSpy).toHaveBeenCalledExactlyOnceWith(description);
  });

  test('deve chamar a validatedTodoDescription com o retorno de sanitizeStr', () => {
    const { description, sanitizeStrSpy, validateTodoDescriptionSpy } =
      makeMocks();

    const sanitizeStrReturn = 'retorno do sanitizeStr';
    sanitizeStrSpy.mockReturnValue(sanitizeStrReturn);

    makeValidatedTodo(description) as ValidTodo;

    expect(validateTodoDescriptionSpy).toHaveBeenCalledExactlyOnceWith(
      sanitizeStrReturn,
    );
  });

  test('deve chamar makeNewTodo se validatedTodoDescription retornou sucesso', () => {
    const { description } = makeMocks();
    const result = makeValidatedTodo(description) as ValidTodo;

    expect(result.success).toBe(true);

    expect(result.data.id).toBe('any-id');
    expect(result.data.description).toBe('abcd');
    expect(result.data.createdAt).toBe('any-date');
  });

  test('deve retornar validatedTodoDescription.error se a validação falhou', () => {
    const { errors, description, validateTodoDescriptionSpy } = makeMocks();
    validateTodoDescriptionSpy.mockReturnValue({ errors, success: false });
    const result = makeValidatedTodo(description) as InvalidTodo;
    expect(result).toStrictEqual({ errors, success: false });
  });
});

const makeMocks = (description = 'abcd') => {
  const errors = ['any', 'error'];

  const todo = {
    id: 'any-id',
    description,
    createdAt: 'any-date',
  };

  const sanitizeStrSpy = vi
    .spyOn(sanitizeStrMod, 'sanitizeStr')
    .mockReturnValue(description);

  const validateTodoDescriptionSpy = vi
    .spyOn(validateTodoDescriptionMod, 'validateTodoDescription')
    .mockReturnValue({
      errors: [],
      success: true,
    });

  const makeNewTodoSpy = vi
    .spyOn(makeNewTodoMod, 'makeNewTodo')
    .mockReturnValue(todo);

  return {
    errors,
    todo,
    description,
    sanitizeStrSpy,
    validateTodoDescriptionSpy,
    makeNewTodoSpy,
  };
};

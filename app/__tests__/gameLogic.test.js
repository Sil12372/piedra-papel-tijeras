import { renderHook, act } from '@testing-library/react-hooks';
import { getResult } from '../hooks/useGameLogic';

describe('useGameLogic', () => {
  it('Jugador gana cuando elige piedra y la computadora tijera', () => {
    const { result } = renderHook(() => useGameLogic());

    act(() => {
      // Forzamos el valor de la computadora a tijera
      jest.spyOn(global.Math, 'random').mockReturnValue(0.9); // Para que caiga en tijera
      result.current.play('piedra');
    });

    expect(result.current.result).toBe('Jugador gana');

    // Restaurar random
    global.Math.random.mockRestore();
  });

  it('Jugador pierde cuando elige tijera y la computadora piedra', () => {
    const { result } = renderHook(() => useGameLogic());

    act(() => {
      jest.spyOn(global.Math, 'random').mockReturnValue(0.1); // piedra
      result.current.play('tijera');
    });

    expect(result.current.result).toBe('Computadora gana');
    global.Math.random.mockRestore();
  });

  it('Empate cuando ambos eligen papel', () => {
    const { result } = renderHook(() => useGameLogic());

    act(() => {
      jest.spyOn(global.Math, 'random').mockReturnValue(0.4); // papel
      result.current.play('papel');
    });

    expect(result.current.result).toBe('Empate');
    global.Math.random.mockRestore();
  });
});
import { useState } from 'react';

export function getResult(player, computer) {
  if (player === computer) return 'Empate';
  if (
    (player === 'piedra' && computer === 'tijera') ||
    (player === 'papel' && computer === 'piedra') ||
    (player === 'tijera' && computer === 'papel')
  ) {
    return 'Jugador gana';
  }
  return 'Computadora gana';
}

export default function useGameLogic() {
  const options = ['piedra', 'papel', 'tijera'];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');
  const [score, setScore] = useState({ player: 0, computer: 0 });

  const play = (choice) => {
    const randomChoice = options[Math.floor(Math.random() * options.length)];
    setPlayerChoice(choice);
    setComputerChoice(randomChoice);
    const outcome = getResult(choice, randomChoice);
    setResult(outcome);

    if (outcome === 'Jugador gana') {
      setScore({ ...score, player: score.player + 1 });
    } else if (outcome === 'Computadora gana') {
      setScore({ ...score, computer: score.computer + 1 });
    }
  }

  return { playerChoice, computerChoice, result, score, play };
}


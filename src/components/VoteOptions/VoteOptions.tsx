import css from './VoteOptions.module.css';

interface VoteOptionsProps {
  onVote: (option: 'Good' | 'Neutral' | 'Bad') => void;
  onReset: () => void;
  canReset: true;
}

export default function VoteOptions({
  onVote,
  onReset,
  canReset,
}: VoteOptionsProps) {
  return (
    <div className={css.container}>
      <button className={css.button}>Good</button>
      <button className={css.button}>Neutral</button>
      <button className={css.button}>Bad</button>
      <button className={`${css.button} ${css.reset}`}>Reset</button>
    </div>
  );
}

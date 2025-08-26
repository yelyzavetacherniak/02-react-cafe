import css from '../App/App.module.css';
import CafeInfo from '../CafeInfo/CafeInfo';
// import Notification from '../Notification/Notification";
import VoteOptions from '../VoteOptions/VoteOptions';
imprt VoteStats from "../VoteStats/VoteStats.tsx";


export default function App() {
  return (
    <div className={css.app}>
      <CafeInfo />
      <Notification />
      <VoteOptions />
      <VoteStats />
    </div>
  );
}

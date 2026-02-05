import Player from "./components/Player.jsx";
import TimeChallanger from "./components/TimeChallanger.jsx";
import Header from "./components/Header.jsx";
function App() {
  return (
    <>
      <Header />
      <Player />
      <div id="challenges">
        <TimeChallanger title="Easy" targetTime={1} />
        <TimeChallanger title="Not Easy" targetTime={5} />
        <TimeChallanger title="Tough" targetTime={10} />
        <TimeChallanger title="Pros Only" targetTime={15} />
      </div>
    </>
  );
}

export default App;

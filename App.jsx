import MessageCard from "./MessageCard";

function App() {
  return (
    <div className="app">
      <h2>Message Cards</h2>

      <MessageCard
        title="Welcome"
        message="Welcome to the React props assignment."
      />

      <MessageCard
        title="Reminder"
        message="Practice React daily to improve your skills."
      />

      <MessageCard
        title="Success"
        message="You have successfully completed this task."
      />

      <MessageCard
        title="Tip"
        message="Reusable components make your code cleaner."
      />
    </div>
  );
}

export default App;

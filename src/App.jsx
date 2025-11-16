import NotificationPortal from "./components/NotificationPortal";
import DeeplyNestedButton from "./components/DeeplyNestedButton";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Real-Time Notification Center</h1>

      <DeeplyNestedButton />

      {/* Notification renderer */}
      <NotificationPortal />
    </div>
  );
}

export default App;

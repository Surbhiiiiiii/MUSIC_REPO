import React, { useEffect } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { setupPlayer } from "./src/services/TrackPlayerService";

export default function App() {
  useEffect(() => {
    setupPlayer();
  }, []);

  return <AppNavigator />;
}

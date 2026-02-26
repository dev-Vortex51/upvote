import { BrowserRouter, Routes, Route } from "react-router-dom";
import UpVoteBoard from "./pages/UpVoteBoard";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UpVoteBoard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

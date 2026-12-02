import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import PlayPage from "./pages/PlayPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* ★1 診断ごとにURLが変わるように、path を書き換える */}
      {/* 其中 :id 是动态参数（URL パラメータ），可以根据不同的诊断 ID 改变网址。 */}
      <Route path="/play/:id" element={<PlayPage />} />
    </Routes>
  );
}

export default App;

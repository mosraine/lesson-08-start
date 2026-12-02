import { Link, useParams } from "react-router";
import diagnoses from "../data/diagnoses.json";
import DiagnosisPlayer from "../components/DiagnosisPlayer";

function PlayPage() {
  // ★2 URLから id を取り出す
  const { id } = useParams()

  // ★3 diagnoses の中から、id が一致する診断を探す（今は1件目を表示している）
  const diagnosis = diagnoses.find((item) => item.id === id);
  
  // 一致する診断がないとき（先生側のコード）
  if (!diagnosis) {
    return (
      <main className="app">
        <nav className="page-nav">
          <Link to="/">← 一覧へ戻る</Link>
        </nav>
        <header className="app-header">
          <p className="brand">SHINDAN STUDIO</p>
          <h1>診断が見つかりません</h1>
        </header>
      </main>
    );
  }

  return (
    <main className="app">
      <nav className="page-nav">
        <Link to="/">← 一覧へ戻る</Link>
      </nav>

      <header className="app-header">
        <p className="brand">SHINDAN STUDIO</p>
        <h1>{diagnosis.title}</h1>
        <p className="lead">{diagnosis.description}</p>
      </header>

      <DiagnosisPlayer key={diagnosis.id} diagnosis={diagnosis} />
    </main>
  );
}

export default PlayPage;

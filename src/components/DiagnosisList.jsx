// 診断一覧（★4 のところだけ編集する）
// diagnoses の件数だけ、カードを並べる。
import { Link } from "react-router";

function DiagnosisList({ diagnoses }) {
  return (
    <ul className="diagnosis-list">
      {diagnoses.map((diagnosis) => (
        <li key={diagnosis.id} className="card">
          <p className="category">{diagnosis.category}</p>
          <h2>{diagnosis.title}</h2>
          <p className="card-text">{diagnosis.description}</p>
          <div className="card-action">
            {/* ★4 診断ごとに、移動先を変える */}
            <Link to={`/play/${diagnosis.id}`}>診断を始める</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default DiagnosisList;

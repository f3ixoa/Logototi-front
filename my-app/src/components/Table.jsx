function Table() {
  return (
    <div className="table-box">
      <h3>Таблица привязок</h3>

      <table>
        <thead>
          <tr>
            <th>Логопед</th>
            <th>Родитель</th>
            <th>Ребенок</th>
            <th>Прогресс</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>@therapist_anna</td>
            <td>@parent_sergey</td>
            <td>Миша П.</td>
            <td>65%</td>
          </tr>

          <tr>
            <td>@therapist_anna</td>
            <td>@parent_sergey</td>
            <td>Алиса П.</td>
            <td>40%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default Table
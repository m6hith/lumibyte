function TableView({ table }) {
  if (!table) return null;
  return (
    <div className="p-4">
      <h2 className="font-bold text-lg mb-2">{table.title}</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} className="border p-2 bg-gray-200 dark:bg-gray-700">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((col, c) => (
                <td key={c} className="border p-2 dark:bg-gray-800">
                  {col}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableView;

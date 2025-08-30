export default function ExpenseList({ expenses, onDelete, onEdit }) {
    return (
      <table width="100%" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">Title</th>
            <th align="right">Amount</th>
            <th align="left">Category</th>
            <th align="left">Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e._id} style={{ borderTop: "1px solid #eee" }}>
              <td>{e.title}</td>
              <td align="right">₹{e.amount}</td>
              <td>{e.category}</td>
              <td>{new Date(e.date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => onEdit?.(e)}>Edit</button>{" "}
                <button onClick={() => onDelete?.(e._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  
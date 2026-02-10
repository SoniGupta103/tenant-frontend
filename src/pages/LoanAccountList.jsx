import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loanAccountAPI } from "../services/loanAccountService";

export default function LoanAccountsList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await loanAccountAPI.getAllAccounts();
        setAccounts(res.data || []);
      } catch (error) {
        console.error("Failed to load loan accounts", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500">
        Loading loan accounts…
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-black text-slate-900 mb-8">
        Active Loan Accounts (LMS)
      </h1>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="px-6 py-4">Loan Account ID</th>
              <th className="px-6 py-4">Borrower</th>
              <th className="px-6 py-4">Principal Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {accounts.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-8 text-center text-slate-400"
                >
                  No loan accounts found
                </td>
              </tr>
            ) : (
              accounts.map((acc) => (
                <tr
                  key={acc.loan_account_id}
                  className="hover:bg-slate-50 transition"
                >
                  {/* Loan Account ID */}
                  <td className="px-6 py-4 font-mono text-xs font-bold">
                    {acc.loan_account_id}
                  </td>

                  {/* Borrower (not available in current schema) */}
                  <td className="px-6 py-4 text-slate-400 italic">
                    —
                  </td>

                  {/* Principal Amount */}
                  <td className="px-6 py-4">
                    ₹
                    {acc.principal_amount
                      ? Number(acc.principal_amount).toLocaleString("en-IN")
                      : "—"}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-xs font-semibold">
                      {acc.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() =>
                        navigate(`/loan-accounts/${acc.loan_account_id}`)
                      }
                      className="text-indigo-600 font-bold hover:underline"
                    >
                      View Details →
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

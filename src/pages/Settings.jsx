import { useEffect, useState } from "react";
import { systemSettingsService } from "../services/settingService";

/* -----------------------------
   Field Component
----------------------------- */
const Field = ({ s, onChange }) => {
  const masked = s.is_encrypted && !s.reveal;

  const label = s.key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  if (s.data_type === "BOOLEAN") {
    return (
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={s.value === "true"}
          onChange={(e) =>
            onChange(s.key, e.target.checked ? "true" : "false")
          }
        />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <div className="space-y-1">
      <div className="text-sm text-gray-700">{label}</div>
      <div className="flex gap-2">
        <input
          type="text"
          value={masked ? "••••" : s.value}
          onChange={(e) => !masked && onChange(s.key, e.target.value)}
          className="flex-1 h-9 rounded-lg border border-gray-300 px-3"
        />
        {s.is_encrypted && (
          <button
            type="button"
            className="h-9 px-3 rounded-lg border"
            onClick={() =>
              onChange(s.key, s.value, { reveal: !s.reveal })
            }
          >
            {s.reveal ? "Hide" : "Reveal"}
          </button>
        )}
      </div>
    </div>
  );
};

/* -----------------------------
   Modal Component
----------------------------- */
const SettingsModal = ({
  isOpen,
  onClose,
  title,
  description,
  settings,
  onChange,
  onSave,
  saving,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[80vh] overflow-hidden z-10">
        <div className="p-6 overflow-auto">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-xs text-gray-600 mb-4">{description}</p>

          <div className="space-y-3">
            {settings.map((s) => (
              <Field key={s.key} s={s} onChange={onChange} />
            ))}
          </div>
        </div>

        <div className="p-4 border-t bg-gray-50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="h-9 px-3 rounded-lg border"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={saving}
            className="h-9 px-3 rounded-lg bg-primary-600 text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -----------------------------
   Main Component
----------------------------- */
export default function Settings() {
  const [activeModal, setActiveModal] = useState(null);
  const [loan, setLoan] = useState([]);
  const [system, setSystem] = useState([]);
  const [notify, setNotify] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  /* ---------------- Load ---------------- */
  const loadSettings = async () => {
    setLoading(true);
    try {
      const [loanRes, systemRes, notifyRes] = await Promise.all([
        systemSettingsService.getLoanConfiguration(),
        systemSettingsService.getSystemSecurityConfig(),
        systemSettingsService.getNotificationEmailConfig(),
      ]);

      setLoan([
        { key: "default_interest_rate", value: String(loanRes.data.default_interest_rate), data_type: "NUMBER" },
        { key: "max_loan_amount", value: String(loanRes.data.max_loan_amount), data_type: "NUMBER" },
        { key: "min_tenure_months", value: String(loanRes.data.min_tenure_months), data_type: "NUMBER" },
        { key: "currency_symbol", value: loanRes.data.currency_symbol, data_type: "STRING" },
      ]);

      setSystem([
        { key: "password_min_length", value: String(systemRes.data.password_min_length), data_type: "NUMBER" },
        { key: "session_timeout_minutes", value: String(systemRes.data.session_timeout_minutes), data_type: "NUMBER" },
        { key: "allow_anonymous_signup", value: String(systemRes.data.allow_anonymous_signup), data_type: "BOOLEAN" },
      ]);

      setNotify([
        { key: "notification_email", value: notifyRes.data.notification_email, data_type: "STRING" },
        {
          key: "webhook_secret_key",
          value: notifyRes.data.webhook_secret_key,
          data_type: "STRING",
          is_encrypted: true,
          reveal: false,
        },
      ]);
    } catch {
      setError("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const mutate = (setter, group) => (key, value, extra = {}) =>
    setter(group.map((s) => (s.key === key ? { ...s, value, ...extra } : s)));

  /* ---------------- Save ---------------- */
  const saveSettings = async () => {
    setSaving(true);
    try {
      if (activeModal === "loan") {
        await systemSettingsService.updateLoanConfiguration({
          default_interest_rate: Number(loan[0].value),
          max_loan_amount: Number(loan[1].value),
          min_tenure_months: Number(loan[2].value),
          currency_symbol: loan[3].value,
        });
      }

      if (activeModal === "system") {
        await systemSettingsService.updateSystemSecurityConfig({
          password_min_length: Number(system[0].value),
          session_timeout_minutes: Number(system[1].value),
          allow_anonymous_signup: system[2].value === "true",
        });
      }

      if (activeModal === "notify") {
        await systemSettingsService.updateNotificationEmailConfig({
          notification_email: notify[0].value,
          webhook_secret_key: notify[1].value,
        });
      }

      setSuccess("Settings saved successfully");
      setActiveModal(null);
    } catch {
      setError("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const modalConfig = {
    loan: {
      title: "Loan Configuration",
      description: "Set default loan parameters and limits",
      settings: loan,
      onChange: mutate(setLoan, loan),
    },
    system: {
      title: "System & Security",
      description: "Manage system-wide security policies",
      settings: system,
      onChange: mutate(setSystem, system),
    },
    notify: {
      title: "Notifications & Email",
      description: "Configure email and webhook settings",
      settings: notify,
      onChange: mutate(setNotify, notify),
    },
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Settings</h2>
        <p className="text-sm text-gray-600">System Configuration</p>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded">{error}</div>}
      {success && <div className="bg-green-50 text-green-700 p-3 rounded">{success}</div>}
      {loading && <div className="text-gray-500">Loading...</div>}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { key: "loan", title: "Loan Configuration", desc: "Set default loan parameters and limits" },
          { key: "system", title: "System & Security", desc: "Manage security settings and policies" },
          { key: "notify", title: "Notifications & Email", desc: "Configure email and webhook settings" },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveModal(item.key)}
            className="bg-white border border-gray-200 rounded-xl p-5 text-left
                       shadow-sm hover:shadow-md transition"
          >
            <div className="text-base font-semibold text-gray-900">
              {item.title}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {item.desc}
            </div>
          </button>
        ))}
      </div>

      {activeModal && (
        <SettingsModal
          isOpen
          onClose={() => setActiveModal(null)}
          {...modalConfig[activeModal]}
          onSave={saveSettings}
          saving={saving}
        />
      )}
    </div>
  );
}

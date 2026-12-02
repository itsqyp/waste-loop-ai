import { useState } from "react";
import { useNavigate } from "react-router-dom";

const accountTypes = [
  {
    value: "factory",
    label: "Factory / Seller",
  },
  {
    value: "trader",
    label: "Jhut Trader / Waste Handler",
  },
  {
    value: "recycler",
    label: "Recycler / Buyer",
  },
  {
    value: "transport",
    label: "Transport Partner",
  },
  {
    value: "admin",
    label: "Admin",
  },
];

function LoginForm() {
  const [accountType, setAccountType] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (accountType === "factory") {
      navigate("/seller");
    } else if (accountType === "recycler") {
      navigate("/buyer");
    } else if (accountType === "trader") {
      navigate("/trader");
    } else if (accountType === "transport") {
      navigate("/transport");
    } else if (accountType === "admin") {
      navigate("/admin");
    }
  };
  return (
    <div className="w-full max-w-xl bg-porcelain p-10 text-jet-black shadow-xl">
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Welcome Back</h2>

        <p className="mt-2 text-sm text-jet-black/60">
          Sign in to continue to WasteLoopAI
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        {/* Username */}
        <div>
          <label
            htmlFor="username"
            className="mb-2 block text-sm font-semibold"
          >
            Username
          </label>

          <div className="flex items-center border border-jet-black/20 bg-white focus-within:border-dusty-olive">
            <i className="ri-user-line ml-4 text-lg text-dusty-olive" />

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username"
              autoComplete="username"
              className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-jet-black/40"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-semibold"
          >
            Password
          </label>

          <div className="flex items-center border border-jet-black/20 bg-white focus-within:border-dusty-olive">
            <i className="ri-lock-line ml-4 text-lg text-dusty-olive" />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-jet-black/40"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="mr-4 text-lg text-dusty-olive transition-colors hover:text-jet-black"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} />
            </button>
          </div>
        </div>

        {/* Account Type */}
        <div>
          <label
            htmlFor="accountType"
            className="mb-2 block text-sm font-semibold"
          >
            Account Type
          </label>

          <div className="relative">
            <i className="ri-user-settings-line absolute left-4 top-1/2 -translate-y-1/2 text-lg text-dusty-olive" />

            <select
              id="accountType"
              name="accountType"
              value={accountType}
              onChange={(event) => setAccountType(event.target.value)}
              required
              className="w-full appearance-none border border-jet-black/20 bg-white py-3.5 pl-12 pr-10 text-sm text-jet-black outline-none transition-colors focus:border-dusty-olive"
            >
              <option value="" disabled>
                Select your account type
              </option>

              {accountTypes.map((account) => (
                <option key={account.value} value={account.value}>
                  {account.label}
                </option>
              ))}
            </select>

            <i className="ri-arrow-down-s-line pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-dusty-olive" />
          </div>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 bg-dusty-olive px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-jet-black"
        >
          Sign In
          <i className="ri-arrow-right-line text-lg" />
        </button>
      </form>
    </div>
  );
}

export default LoginForm;

"use client";

import { useState, useEffect, useCallback } from "react";
import { authClient } from "@/lib/auth-client";

interface Passkey {
  id: string;
  name: string | null;
  createdAt: string | Date | null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );
  const [passkeys, setPasskeys] = useState<Passkey[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchPasskeys = useCallback(async () => {
    const { data } = await authClient.passkey.listUserPasskeys();
    if (data) {
      setPasskeys(data as Passkey[]);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const { data: session } = await authClient.getSession();
      if (!session?.user) {
        window.location.href = "/login";
        return;
      }
      setUser(session.user);
      await fetchPasskeys();
      setLoading(false);
    };
    init();
  }, [fetchPasskeys]);

  const handleAddPasskey = async () => {
    setMessage("");
    setError("");

    const { data, error } = await authClient.passkey.addPasskey();

    if (error) {
      setError(error.message ?? "Passkey の登録に失敗しました");
      return;
    }

    if (data) {
      setMessage("Passkey を登録しました");
      await fetchPasskeys();
    }
  };

  const handleDeletePasskey = async (id: string) => {
    setMessage("");
    setError("");

    const { error } = await authClient.passkey.deletePasskey({ id });

    if (error) {
      setError(error.message ?? "Passkey の削除に失敗しました");
      return;
    }

    setMessage("Passkey を削除しました");
    await fetchPasskeys();
  };

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <p className="text-zinc-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-lg rounded-lg border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            ダッシュボード
          </h1>
          <button
            onClick={handleLogout}
            className="rounded border border-zinc-300 px-3 py-1 text-sm text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            ログアウト
          </button>
        </div>

        <p className="mb-6 text-zinc-600 dark:text-zinc-400">
          こんにちは、<strong>{user?.name}</strong> さん（{user?.email}）
        </p>

        {message && (
          <div className="mb-4 rounded bg-green-100 p-3 text-sm text-green-700 dark:bg-green-900/30 dark:text-green-400">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            登録済み Passkey
          </h2>
          <button
            onClick={handleAddPasskey}
            className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Passkey を追加
          </button>
        </div>

        {passkeys.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Passkey がまだ登録されていません。
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {passkeys.map((pk) => (
              <li
                key={pk.id}
                className="flex items-center justify-between rounded border border-zinc-200 p-3 dark:border-zinc-700"
              >
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {pk.name ?? "名前なし"}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {pk.createdAt
                      ? new Date(pk.createdAt).toLocaleString("ja-JP")
                      : ""}
                  </p>
                </div>
                <button
                  onClick={() => handleDeletePasskey(pk.id)}
                  className="rounded border border-red-300 px-2 py-1 text-xs text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

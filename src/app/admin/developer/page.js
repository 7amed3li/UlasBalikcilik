import { createClient } from "@/lib/supabase/server";
import { createAdminClient, isAdminSupabaseConfigured } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";
import UserManagementClient from "./UserManagementClient";
import OwnerDashboardClient from "../owner/OwnerDashboardClient";
import { includeUnstoredNewMenuItems } from "@/lib/adminMenuItems";

export default async function DeveloperPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/admin");
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.user_metadata?.role !== "developer") {
    redirect("/admin");
  }

  const { data: history, error: historyError } = await supabase
    .from("price_history")
    .select("*, items(id, categories(name_tr))")
    .order("created_at", { ascending: false })
    .limit(50);

  const { data: items, error: itemsError } = await supabase
    .from("items")
    .select("*, categories(name_tr, name_en)")
    .order("category_id");
  const adminItems = includeUnstoredNewMenuItems(items || []);

  if (!isAdminSupabaseConfigured()) {
    return <div className="p-8 text-[#0C96DF]">Yönetim paneli yapılandırması eksik.</div>;
  }
  const adminAuth = createAdminClient().auth.admin;
  const {
    data: { users },
    error: usersError,
  } = await adminAuth.listUsers();

  return (
    <div className="min-h-screen bg-[#E7F3F9] text-[#2E3B44] font-sans">
      <nav className="bg-gradient-to-r from-[#082A3A] via-[#06384E] to-[#104760] text-white border-b border-[#D6EBF5]/30 px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-md">
        <div>
          <h1
            className="text-xl font-black text-white tracking-wider uppercase"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            Ulaş Balıkçılık — Geliştirici Paneli
          </h1>
          <p className="text-xs text-[#D6EBF5] uppercase tracking-wider font-bold">
            Tam Yetkili Yönetim
          </p>
        </div>
        <div className="flex gap-4">
          <form action="/api/auth/signout" method="POST">
            <button
              type="submit"
              className="text-xs font-extrabold uppercase tracking-wider px-4 py-2 bg-[#0C96DF] hover:bg-[#104760] rounded-xl transition-colors text-white cursor-pointer"
            >
              Çıkış Yap
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-10">
        {usersError ? (
          <div className="text-[#0C96DF] font-bold">
            Error loading users: {usersError.message}
          </div>
        ) : (
          <UserManagementClient initialUsers={users || []} />
        )}

        <section>
          <h2
            className="text-xl font-black mb-4 text-[#2E3B44]"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            Ürünler ve Fiyat Yönetimi (81 Çeşit)
          </h2>
          {itemsError ? (
            <div className="text-[#0C96DF] font-bold">
              Error loading items: {itemsError.message}
            </div>
          ) : (
            <OwnerDashboardClient items={adminItems} />
          )}
        </section>

        <section>
          <h2
            className="text-xl font-black mb-4 text-[#2E3B44]"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            Fiyat Değişim Geçmişi (Son 50)
          </h2>
          {historyError ? (
            <div className="text-[#0C96DF] font-bold">Error: {historyError.message}</div>
          ) : (
            <div className="bg-[#F4F9FB] rounded-2xl border border-[#D6EBF5] overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#06384E] text-white border-b border-[#D6EBF5] text-xs uppercase tracking-wider">
                    <th className="p-4 font-extrabold">Tarih</th>
                    <th className="p-4 font-extrabold">Ürün</th>
                    <th className="p-4 font-extrabold">Eski Fiyat</th>
                    <th className="p-4 font-extrabold">Yeni Fiyat</th>
                    <th className="p-4 font-extrabold">Kullanıcı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6EBF5]/60">
                  {history?.map((record) => (
                    <tr key={record.id} className="hover:bg-white/60 transition-colors">
                      <td className="p-4 text-sm text-[#53636E]">
                        {new Date(record.created_at).toLocaleString("tr-TR")}
                      </td>
                      <td className="p-4 font-bold text-[#2E3B44]">{record.item_id}</td>
                      <td className="p-4 text-[#53636E]">{record.old_price} ₺</td>
                      <td className="p-4 text-[#D15015] font-black">{record.new_price} ₺</td>
                      <td className="p-4 text-xs text-[#53636E] font-mono">
                        {record.modified_by || "Bilinmiyor"}
                      </td>
                    </tr>
                  ))}
                  {history?.length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-[#53636E] font-medium">
                        Geçmiş kaydı yok.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

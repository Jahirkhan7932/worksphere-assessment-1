export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 border-r bg-white p-4">
        <h2 className="text-xl font-bold text-purple-700">Platform Admin</h2>
        <nav className="mt-4 space-y-2">
          <div className="text-sm font-medium text-gray-600">Global Dashboard</div>
          <div className="text-sm font-medium text-gray-600">Manage Orgs</div>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
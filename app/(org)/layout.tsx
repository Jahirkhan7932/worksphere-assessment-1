export default function OrgLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 border-r bg-blue-900 p-4 text-white">
        <h2 className="text-xl font-bold">Company Workspace</h2>
        <nav className="mt-4 space-y-2">
          <div className="text-sm font-medium text-blue-200">Projects</div>
          <div className="text-sm font-medium text-blue-200">Tasks</div>
          <div className="text-sm font-medium text-blue-200">Team</div>
        </nav>
      </aside>
      <main className="flex-1 p-8 text-gray-900">{children}</main>
    </div>
  );
}
import ProtectedLayout from './layout';

export default function Dashboard() {
  return (
    <ProtectedLayout>
      <div className="min-h-svh bg-cloud-white p-6">
        <h1 className="text-3xl font-bold text-deep-obsidian">Welcome to KudiChat Dashboard</h1>
        <p className="mt-4">You're logged in! Upload screen coming soon...</p>
      </div>
    </ProtectedLayout>
  );
}
export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 60%)" }}
      role="status"
      aria-label="Loading"
    >
      <div className="w-12 h-12 border-4 border-blue-200 border-t-[#0052cc] rounded-full animate-spin" />
    </div>
  );
}

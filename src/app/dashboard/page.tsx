import AppShell from "@/components/layout/app-shell";
import WelcomeBanner from "@/components/dashboard/welcome-banner";
import QuickStatsGrid from "@/components/dashboard/quick-stats-grid";
import AttendanceWidget from "@/components/dashboard/attendance-widget";
import AssessmentsWidget from "@/components/dashboard/assessments-widget";
import AcademicToolsWidget from "@/components/dashboard/academic-tools-widget";
import RecentMessagesWidget from "@/components/dashboard/recent-messages-widget";

export const metadata = {
  title: "Dashboard — SHA Improvement System",
  description: "Student dashboard with attendance, assessments, messages, and academic tools.",
};

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Welcome Banner */}
        <WelcomeBanner />

        {/* Quick Stats */}
        <QuickStatsGrid />

        {/* Main Grid: 2-column layout */}
        <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
          {/* Left Column — 2/3 */}
          <div className="min-w-0 space-y-4 md:space-y-6 lg:col-span-2">
            {/* M4: Assessments */}
            <AssessmentsWidget />

            {/* M6: Academic Tools */}
            <AcademicToolsWidget />
          </div>

          {/* Right Column — 1/3 */}
          <div className="min-w-0 space-y-4 md:space-y-6">
            {/* M1: Attendance */}
            <AttendanceWidget />

            {/* Recent Messages */}
            <RecentMessagesWidget />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

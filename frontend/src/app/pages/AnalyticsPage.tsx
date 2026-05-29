import { useState, useEffect, useMemo } from 'react';
import { BarChart3, DollarSign, Clock, TrendingUp, AlertCircle, Users, Calendar, Lightbulb } from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function AnalyticsPage() {
  const [meetings, setMeetings] = useState([]);

  // Load meetings from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('meetingHistory');
    if (savedHistory) {
      setMeetings(JSON.parse(savedHistory));
    }
  }, []);

  // Calculate analytics
  const analytics = useMemo(() => {
    const totalMeetings = meetings.length;
    const totalCost = meetings.reduce((sum, m) => sum + m.totalCost, 0);
    const avgCost = totalMeetings > 0 ? totalCost / totalMeetings : 0;
    const totalHours = meetings.reduce((sum, m) => sum + m.duration, 0) / 60;

    const mostExpensiveMeeting = meetings.reduce(
      (max, m) => (m.totalCost > (max?.totalCost || 0) ? m : max),
      null
    );

    // Analyze recommendations
    const worthItMeetings = meetings.filter((m) => {
      const hasStrongAgenda = m.agenda.length > 50;
      const isReasonablyCost = m.totalCost < 500;
      return hasStrongAgenda && isReasonablyCost;
    }).length;

    const notWorthItMeetings = totalMeetings - worthItMeetings;

    // Monthly trend
    const monthlyData = {};
    meetings.forEach((m) => {
      const month = new Date(m.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
      });
      monthlyData[month] = (monthlyData[month] || 0) + m.totalCost;
    });

    const monthlyTrend = Object.entries(monthlyData).map(([month, cost]) => ({
      month,
      cost: parseFloat(cost.toFixed(2)),
    }));

    // Cost distribution
    const costRanges = [
      { range: '$0-$100', min: 0, max: 100, count: 0 },
      { range: '$100-$250', min: 100, max: 250, count: 0 },
      { range: '$250-$500', min: 250, max: 500, count: 0 },
      { range: '$500+', min: 500, max: Infinity, count: 0 },
    ];

    meetings.forEach((m) => {
      const range = costRanges.find((r) => m.totalCost >= r.min && m.totalCost < r.max);
      if (range) range.count++;
    });

    const costDistribution = costRanges.map((r) => ({
      name: r.range,
      value: r.count,
    }));

    // Top participants by cost contribution
    const participantCosts = {};
    meetings.forEach((m) => {
      m.participants.forEach((p) => {
        const cost = (p.hourlyRate / 60) * m.duration;
        participantCosts[p.name] = (participantCosts[p.name] || 0) + cost;
      });
    });

    const topParticipants = Object.entries(participantCosts)
      .map(([name, cost]) => ({ name, cost }))
      .sort((a, b) => b.cost - a.cost)
      .slice(0, 5);

    return {
      totalMeetings,
      totalCost,
      avgCost,
      totalHours,
      mostExpensiveMeeting,
      worthItMeetings,
      notWorthItMeetings,
      monthlyTrend,
      costDistribution,
      topParticipants,
    };
  }, [meetings]);

  // Cost saving suggestions
  const suggestions = useMemo(() => {
    const ideas = [];

    if (analytics.avgCost > 300) {
      ideas.push({
        icon: Users,
        title: 'Reduce Attendee Count',
        description: `Your average meeting costs $${analytics.avgCost.toFixed(2)}. Consider limiting attendance to essential participants only.`,
      });
    }

    if (analytics.totalHours > 50) {
      ideas.push({
        icon: Clock,
        title: 'Shorten Meeting Duration',
        description: `You've spent ${analytics.totalHours.toFixed(1)} hours in meetings. Try reducing meeting time by 25% with stricter agendas.`,
      });
    }

    if (analytics.notWorthItMeetings > analytics.worthItMeetings) {
      ideas.push({
        icon: AlertCircle,
        title: 'Improve Meeting Agendas',
        description: 'Most meetings lack strong agendas. Well-planned meetings deliver better ROI.',
      });
    }

    if (meetings.length > 10) {
      ideas.push({
        icon: Calendar,
        title: 'Consider Async Alternatives',
        description: 'Some meetings could be replaced with email updates or async collaboration tools.',
      });
    }

    return ideas;
  }, [analytics, meetings]);

  const COLORS = ['#4F46E5', '#06B6D4', '#F59E0B', '#EF4444'];

  if (meetings.length === 0) {
    return (
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No analytics available</h3>
          <p className="text-gray-600">
            Save some meetings to see insights and analytics here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-7 h-7 text-indigo-600" />
          Meeting Analytics
        </h2>
        <p className="text-gray-600 mt-1">
          Insights and statistics from your saved meetings
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Meetings</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
                {analytics.totalMeetings}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Cost</p>
              <p className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-1">
                ${analytics.totalCost.toFixed(2)}
              </p>
            </div>
            <div className="bg-indigo-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Cost</p>
              <p className="text-2xl sm:text-3xl font-bold text-purple-600 mt-1">
                ${analytics.avgCost.toFixed(2)}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Hours</p>
              <p className="text-2xl sm:text-3xl font-bold text-orange-600 mt-1">
                {analytics.totalHours.toFixed(1)}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Trend */}
        {analytics.monthlyTrend.length > 0 && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Monthly Meeting Cost Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  name="Cost ($)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Worth It vs Not Worth It */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Meeting Quality Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Worth It', value: analytics.worthItMeetings },
                  { name: 'Not Worth It', value: analytics.notWorthItMeetings },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill="#10B981" />
                <Cell fill="#EF4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Distribution */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Meeting Cost Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.costDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#4F46E5" name="Number of Meetings">
                {analytics.costDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Most Expensive Meeting */}
        {analytics.mostExpensiveMeeting && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              Most Expensive Meeting
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Agenda</p>
                <p className="font-medium text-gray-900 line-clamp-2">
                  {analytics.mostExpensiveMeeting.agenda}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Cost</p>
                  <p className="text-xl font-bold text-red-600">
                    ${analytics.mostExpensiveMeeting.totalCost.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="text-xl font-bold text-gray-900">
                    {analytics.mostExpensiveMeeting.duration} min
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Participants</p>
                <p className="font-medium text-gray-900">
                  {analytics.mostExpensiveMeeting.participants.length} people
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top Participants */}
      {analytics.topParticipants.length > 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            Top Participants by Cost Contribution
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Rank
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    Total Cost Contribution
                  </th>
                </tr>
              </thead>
              <tbody>
                {analytics.topParticipants.map((participant, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm ${
                          index === 0
                            ? 'bg-yellow-100 text-yellow-700'
                            : index === 1
                            ? 'bg-gray-100 text-gray-700'
                            : index === 2
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {participant.name}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-indigo-600">
                      ${participant.cost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cost Saving Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-600" />
            Cost Saving Suggestions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <suggestion.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {suggestion.title}
                    </h4>
                    <p className="text-sm text-gray-600">{suggestion.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

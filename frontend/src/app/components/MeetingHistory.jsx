import { useEffect, useState } from 'react';

import { Card } from './ui/card';
import { Button } from './ui/button';

import {
  History,
  Calendar,
  Users,
  Clock,
  IndianRupee,
  Upload,
  Trash2,
} from 'lucide-react';

import { format } from 'date-fns';

import API from '../services/api';

export function MeetingHistory({ onLoad }) {

  // STATE
  const [meetings, setMeetings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deletingId, setDeletingId] = useState(null);

  // FETCH MEETINGS
  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {

    try {

      setLoading(true);

      const response =
        await API.get('/meetings');

      setMeetings(response.data);

    } catch (error) {

      console.error(
        'Error fetching meetings:',
        error
      );

    } finally {

      setLoading(false);

    }
  };

  // DELETE MEETING
  const handleDelete = async (id) => {

    try {

      setDeletingId(id);

      await API.delete(
        `/meetings/${id}`
      );

      // REFRESH MEETINGS
      fetchMeetings();

    } catch (error) {

      console.error(
        'Error deleting meeting:',
        error
      );

    } finally {

      setDeletingId(null);

    }
  };

  // FORMAT CURRENCY
  const formatCurrency = (amount) => {

    return new Intl.NumberFormat(
      'en-IN',
      {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }
    ).format(amount || 0);
  };

  // FORMAT DURATION
  const formatDuration = (minutes) => {

    if (minutes < 60) {
      return `${minutes} min`;
    }

    const hours = Math.floor(
      minutes / 60
    );

    const mins = minutes % 60;

    return mins > 0
      ? `${hours}h ${mins}m`
      : `${hours}h`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">

      {/* HEADER */}
      <div className="flex items-center gap-2 mb-6">

        <History className="w-5 h-5 text-indigo-600" />

        <h2 className="text-xl font-semibold text-gray-900">
          Meeting History
        </h2>

        <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {meetings.length}
        </span>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-10">

          <p className="text-gray-500">
            Loading meetings...
          </p>
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && meetings.length === 0 && (
        <div className="text-center py-10">

          <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />

          <p className="text-gray-600 font-medium">
            No meetings found
          </p>

          <p className="text-sm text-gray-500 mt-1">
            Save a meeting to see history here
          </p>
        </div>
      )}

      {/* MEETING LIST */}
      <div className="space-y-4">

        {meetings.map((meeting) => (

          <Card
            key={meeting.id}
            className="p-4 hover:shadow-lg transition-shadow border-l-4 border-l-indigo-500"
          >

            <div className="space-y-3">

              {/* HEADER */}
              <div className="flex items-start justify-between">

                <div className="flex-1">

                  {/* AGENDA */}
                  <p className="font-medium text-gray-900 line-clamp-2">
                    {meeting.agenda}
                  </p>

                  {/* DATE */}
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">

                    <Calendar className="w-3 h-3" />

                    {format(
                      new Date(
                        meeting.createdAt
                      ),
                      'MMM dd, yyyy · HH:mm'
                    )}
                  </div>
                </div>

                {/* TOTAL COST */}
                <div className="ml-4 text-right">

                  <p className="text-2xl font-bold text-indigo-600">
                    {formatCurrency(
                      meeting.totalCost
                    )}
                  </p>
                </div>
              </div>

              {/* DETAILS */}
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200">

                {/* PARTICIPANTS */}
                <div className="flex items-center gap-2">

                  <Users className="w-4 h-4 text-gray-500" />

                  <div>

                    <p className="text-xs text-gray-500">
                      Participants
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {
                        meeting.participants
                          .length
                      }
                    </p>
                  </div>
                </div>

                {/* DURATION */}
                <div className="flex items-center gap-2">

                  <Clock className="w-4 h-4 text-gray-500" />

                  <div>

                    <p className="text-xs text-gray-500">
                      Duration
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {formatDuration(
                        meeting.duration
                      )}
                    </p>
                  </div>
                </div>

                {/* COST PER PERSON */}
                <div className="flex items-center gap-2">

                  <IndianRupee className="w-4 h-4 text-gray-500" />

                  <div>

                    <p className="text-xs text-gray-500">
                      Cost/Person
                    </p>

                    <p className="text-sm font-medium text-gray-900">

                      {formatCurrency(
                        meeting.totalCost /
                          Math.max(
                            meeting.participants
                              .length,
                            1
                          )
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* PARTICIPANTS LIST */}
              <div className="pt-3 border-t border-gray-200">

                <p className="text-xs font-medium text-gray-700 mb-2">
                  Participants:
                </p>

                <div className="flex flex-wrap gap-2">

                  {meeting.participants.map(
                    (
                      participant,
                      index
                    ) => (
                      <div
                        key={index}
                        className="bg-blue-50 border border-blue-200 rounded-full px-3 py-1 text-xs"
                      >

                        <span className="font-medium text-blue-900">
                          {participant.name}
                        </span>

                        <span className="text-blue-700 ml-1">
                          · ₹
                          {participant.hourlyRate.toLocaleString()}
                          /hr
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* RECOMMENDATION */}
              {meeting.recommendation && (
                <div className="pt-3 border-t border-gray-200">

                  <div
                    className={`rounded-lg p-3 ${
                      meeting.recommendation
                        .color === 'red'
                        ? 'bg-red-50 border border-red-200'
                        : meeting.recommendation
                            .color ===
                          'green'
                        ? 'bg-green-50 border border-green-200'
                        : meeting
                            .recommendation
                            .color ===
                          'yellow'
                        ? 'bg-yellow-50 border border-yellow-200'
                        : 'bg-blue-50 border border-blue-200'
                    }`}
                  >

                    <p className="text-sm font-semibold">
                      {
                        meeting
                          .recommendation
                          .title
                      }
                    </p>

                    <p className="text-xs mt-1 text-gray-700">
                      {
                        meeting
                          .recommendation
                          .message
                      }
                    </p>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex gap-2 pt-3 border-t border-gray-200">

                {/* LOAD */}
                <Button
                  size="sm"
                  onClick={() =>
                    onLoad(meeting)
                  }
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                >

                  <Upload className="w-4 h-4 mr-2" />

                  Load Meeting
                </Button>

                {/* DELETE */}
                <Button
                  size="sm"
                  variant="outline"
                  disabled={
                    deletingId ===
                    meeting.id
                  }
                  onClick={() =>
                    handleDelete(
                      meeting.id
                    )
                  }
                  className="hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                >

                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
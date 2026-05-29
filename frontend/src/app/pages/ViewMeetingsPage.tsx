import { useState, useEffect } from 'react';
import { History, Calendar, Clock, Users, DollarSign, Pencil, Trash2, X, Save } from 'lucide-react';
import { toast } from 'sonner';

export function ViewMeetingsPage() {
  const [meetings, setMeetings] = useState([]);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [editForm, setEditForm] = useState({
    agenda: '',
    duration: 0,
    participants: []
  });

  // Load meetings from localStorage
  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = () => {
    const savedHistory = localStorage.getItem('meetingHistory');
    if (savedHistory) {
      setMeetings(JSON.parse(savedHistory));
    }
  };

  // Delete meeting
  const handleDelete = (id) => {
    const updatedMeetings = meetings.filter(m => m.id !== id);
    setMeetings(updatedMeetings);
    localStorage.setItem('meetingHistory', JSON.stringify(updatedMeetings));
    toast.success('Meeting deleted successfully');
  };

  // Start editing
  const handleEdit = (meeting) => {
    setEditingMeeting(meeting.id);
    setEditForm({
      agenda: meeting.agenda,
      duration: meeting.duration,
      participants: [...meeting.participants]
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingMeeting(null);
    setEditForm({ agenda: '', duration: 0, participants: [] });
  };

  // Update participant in edit form
  const handleUpdateParticipant = (index, field, value) => {
    const updatedParticipants = [...editForm.participants];
    updatedParticipants[index] = {
      ...updatedParticipants[index],
      [field]: field === 'hourlyRate' ? parseFloat(value) || 0 : value
    };
    setEditForm({ ...editForm, participants: updatedParticipants });
  };

  // Calculate total cost for edit form
  const calculateEditCost = () => {
    return editForm.participants.reduce((total, participant) => {
      const costPerMinute = participant.hourlyRate / 60;
      return total + (costPerMinute * editForm.duration);
    }, 0);
  };

  // Save edited meeting
  const handleSaveEdit = () => {
    if (!editForm.agenda.trim()) {
      toast.error('Please enter meeting agenda');
      return;
    }
    if (editForm.duration === 0) {
      toast.error('Please set meeting duration');
      return;
    }
    if (editForm.participants.length === 0) {
      toast.error('Please add at least one participant');
      return;
    }

    const updatedMeetings = meetings.map(m => {
      if (m.id === editingMeeting) {
        return {
          ...m,
          agenda: editForm.agenda,
          duration: editForm.duration,
          participants: editForm.participants,
          totalCost: calculateEditCost()
        };
      }
      return m;
    });

    setMeetings(updatedMeetings);
    localStorage.setItem('meetingHistory', JSON.stringify(updatedMeetings));
    toast.success('Meeting updated successfully');
    handleCancelEdit();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (meetings.length === 0) {
    return (
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-12">
          <History className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No saved meetings</h3>
          <p className="text-gray-600">
            Meetings you save will appear here for future reference.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <History className="w-7 h-7 text-indigo-600" />
          Saved Meetings
        </h2>
        <p className="text-gray-600 mt-1">
          {meetings.length} {meetings.length === 1 ? 'meeting' : 'meetings'} saved
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            {editingMeeting === meeting.id ? (
              // Edit Mode
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Edit Meeting</h3>

                {/* Agenda Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Agenda
                  </label>
                  <textarea
                    value={editForm.agenda}
                    onChange={(e) => setEditForm({ ...editForm, agenda: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    rows="3"
                  />
                </div>

                {/* Duration Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    value={editForm.duration}
                    onChange={(e) => setEditForm({ ...editForm, duration: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    min="0"
                  />
                </div>

                {/* Participants */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Participants
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {editForm.participants.map((participant, index) => (
                      <div key={index} className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={participant.name}
                          onChange={(e) => handleUpdateParticipant(index, 'name', e.target.value)}
                          placeholder="Name"
                          className="px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        <input
                          type="number"
                          value={participant.hourlyRate}
                          onChange={(e) => handleUpdateParticipant(index, 'hourlyRate', e.target.value)}
                          placeholder="Rate"
                          className="px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          min="0"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Updated Cost */}
                <div className="mb-4 p-3 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-gray-600">Updated Total Cost</p>
                  <p className="text-2xl font-bold text-indigo-600">
                    ${calculateEditCost().toFixed(2)}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <>
                <div className="p-6">
                  {/* Agenda */}
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {meeting.agenda}
                    </h3>
                  </div>

                  {/* Meeting Info */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{formatDate(meeting.date)}</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{meeting.duration} minutes</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{meeting.participants.length} participants</span>
                    </div>

                    <div className="flex items-center gap-2 text-indigo-600">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold">${meeting.totalCost.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Participants List */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs font-medium text-gray-700 mb-2">Participants:</p>
                    <div className="space-y-1">
                      {meeting.participants.map((participant, index) => (
                        <div key={index} className="flex justify-between text-xs text-gray-600">
                          <span>{participant.name}</span>
                          <span className="text-gray-500">${participant.hourlyRate}/hr</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-gray-50 px-6 py-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(meeting)}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Pencil className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(meeting.id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

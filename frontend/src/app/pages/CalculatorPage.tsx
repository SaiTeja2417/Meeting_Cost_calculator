import { useState, useEffect } from 'react';
import { ParticipantManager } from '../components/ParticipantManager';
import { MeetingDetails } from '../components/MeetingDetails';
import { CostDisplay } from '../components/CostDisplay';
import { AgendaInput } from '../components/AgendaInput';
import { Recommendation } from '../components/Recommendation';
import { Users, Clock, FileText } from 'lucide-react';
import { toast } from 'sonner';

export function CalculatorPage() {
  const [participants, setParticipants] = useState([]);
  const [duration, setDuration] = useState(0);
  const [agenda, setAgenda] = useState('');

  // Calculate total meeting cost
  const calculateTotalCost = () => {
    return participants.reduce((total, participant) => {
      const costPerMinute = participant.hourlyRate / 60;
      return total + (costPerMinute * duration);
    }, 0);
  };

  const totalCost = calculateTotalCost();

  // Add participant
  const handleAddParticipant = (participant) => {
    setParticipants([...participants, { ...participant, id: Date.now() }]);
    toast.success(`${participant.name} added to the meeting`);
  };

  // Remove participant
  const handleRemoveParticipant = (id) => {
    const participant = participants.find(p => p.id === id);
    setParticipants(participants.filter(p => p.id !== id));
    if (participant) {
      toast.info(`${participant.name} removed from the meeting`);
    }
  };

  // Update participant
  const handleUpdateParticipant = (id, updatedData) => {
    setParticipants(participants.map(p =>
      p.id === id ? { ...p, ...updatedData } : p
    ));
    toast.success('Participant updated');
  };

  // Save meeting to history
  const handleSaveMeeting = () => {
    if (participants.length === 0) {
      toast.error('Please add at least one participant');
      return;
    }
    if (duration === 0) {
      toast.error('Please set meeting duration');
      return;
    }
    if (!agenda.trim()) {
      toast.error('Please enter meeting agenda');
      return;
    }

    const meeting = {
      id: Date.now(),
      participants: [...participants],
      duration,
      agenda,
      totalCost,
      date: new Date().toISOString(),
    };

    // Get existing history
    const savedHistory = localStorage.getItem('meetingHistory');
    const meetingHistory = savedHistory ? JSON.parse(savedHistory) : [];

    const updatedHistory = [meeting, ...meetingHistory];
    localStorage.setItem('meetingHistory', JSON.stringify(updatedHistory));

    toast.success('Meeting saved to history!');

    // Clear the form
    setParticipants([]);
    setDuration(0);
    setAgenda('');
  };

  // Clear current meeting
  const handleClearMeeting = () => {
    setParticipants([]);
    setDuration(0);
    setAgenda('');
    toast.info('Meeting cleared');
  };

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Input Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Participant Management */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Meeting Participants
              </h2>
            </div>
            <ParticipantManager
              participants={participants}
              onAdd={handleAddParticipant}
              onRemove={handleRemoveParticipant}
              onUpdate={handleUpdateParticipant}
            />
          </div>

          {/* Meeting Details */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Meeting Duration
              </h2>
            </div>
            <MeetingDetails duration={duration} onDurationChange={setDuration} />
          </div>

          {/* Agenda Input */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Meeting Agenda
              </h2>
            </div>
            <AgendaInput agenda={agenda} onAgendaChange={setAgenda} />
          </div>
        </div>

        {/* Right Column - Results Section */}
        <div className="space-y-6">
          {/* Cost Display */}
          <CostDisplay
            totalCost={totalCost}
            participants={participants}
            duration={duration}
            onSave={handleSaveMeeting}
            onClear={handleClearMeeting}
          />

          {/* Recommendation */}
          {(agenda.trim() || totalCost > 0) && (
            <Recommendation
              totalCost={totalCost}
              agenda={agenda}
              participantCount={participants.length}
              duration={duration}
            />
          )}
        </div>
      </div>
    </div>
  );
}

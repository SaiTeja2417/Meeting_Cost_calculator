import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { UserPlus, Trash2, Edit2, Check, X } from 'lucide-react';

export function ParticipantManager({ participants, onAdd, onRemove, onUpdate }) {
  const [newParticipant, setNewParticipant] = useState({ name: '', hourlyRate: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: '', hourlyRate: '' });
  const [errors, setErrors] = useState({ name: '', hourlyRate: '' });

  const validateForm = (name, hourlyRate) => {
    const newErrors = { name: '', hourlyRate: '' };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    const rate = parseFloat(hourlyRate);
    if (!hourlyRate || isNaN(rate) || rate <= 0) {
      newErrors.hourlyRate = 'Valid hourly rate is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleAdd = () => {
    if (validateForm(newParticipant.name, newParticipant.hourlyRate)) {
      onAdd({
        name: newParticipant.name.trim(),
        hourlyRate: parseFloat(newParticipant.hourlyRate),
      });
      setNewParticipant({ name: '', hourlyRate: '' });
      setErrors({ name: '', hourlyRate: '' });
    }
  };

  const startEditing = (participant) => {
    setEditingId(participant.id);
    setEditData({ name: participant.name, hourlyRate: participant.hourlyRate });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditData({ name: '', hourlyRate: '' });
  };

  const saveEdit = (id) => {
    if (validateForm(editData.name, editData.hourlyRate)) {
      onUpdate(id, {
        name: editData.name.trim(),
        hourlyRate: parseFloat(editData.hourlyRate),
      });
      setEditingId(null);
      setEditData({ name: '', hourlyRate: '' });
      setErrors({ name: '', hourlyRate: '' });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="space-y-4">
      {/* Add Participant Form */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="participantName" className="text-sm font-medium text-gray-700">
              Participant Name
            </Label>
            <Input
              id="participantName"
              type="text"
              placeholder="Enter name"
              value={newParticipant.name}
              onChange={(e) => setNewParticipant({ ...newParticipant, name: e.target.value })}
              onKeyPress={handleKeyPress}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="hourlyRate" className="text-sm font-medium text-gray-700">
              Hourly Rate (₹)
            </Label>
            <Input
              id="hourlyRate"
              type="number"
              placeholder="Enter hourly rate"
              value={newParticipant.hourlyRate}
              onChange={(e) => setNewParticipant({ ...newParticipant, hourlyRate: e.target.value })}
              onKeyPress={handleKeyPress}
              min="0"
              step="100"
              className={errors.hourlyRate ? 'border-red-500' : ''}
            />
            {errors.hourlyRate && <p className="text-xs text-red-500 mt-1">{errors.hourlyRate}</p>}
          </div>
        </div>

        <Button
          onClick={handleAdd}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add Participant
        </Button>
      </div>

      {/* Participants List */}
      {participants.length > 0 ? (
        <div className="space-y-3 mt-6">
          <h3 className="text-sm font-medium text-gray-700">
            Participants ({participants.length})
          </h3>
          <div className="space-y-2">
            {participants.map((participant) => (
              <Card key={participant.id} className="p-4 border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                {editingId === participant.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        placeholder="Name"
                        className={errors.name ? 'border-red-500' : ''}
                      />
                      <Input
                        type="number"
                        value={editData.hourlyRate}
                        onChange={(e) => setEditData({ ...editData, hourlyRate: e.target.value })}
                        placeholder="Hourly Rate"
                        min="0"
                        className={errors.hourlyRate ? 'border-red-500' : ''}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => saveEdit(participant.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={cancelEditing}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{participant.name}</p>
                      <p className="text-sm text-gray-600">
                        ₹{participant.hourlyRate.toLocaleString()}/hour
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEditing(participant)}
                        className="hover:bg-blue-50"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onRemove(participant.id)}
                        className="hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <UserPlus className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No participants added yet</p>
          <p className="text-sm text-gray-500">Add participants to start calculating meeting costs</p>
        </div>
      )}
    </div>
  );
}

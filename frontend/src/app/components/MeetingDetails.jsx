import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Clock } from 'lucide-react';

export function MeetingDetails({ duration, onDurationChange }) {
  const commonDurations = [15, 30, 45, 60, 90, 120];

  const handleDurationChange = (value) => {
    const numValue = parseFloat(value);
    if (value === '' || value === '0') {
      onDurationChange(0);
    } else if (!isNaN(numValue) && numValue >= 0) {
      onDurationChange(numValue);
    }
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="duration" className="text-sm font-medium text-gray-700">
          Duration (minutes)
        </Label>
        <div className="flex items-center gap-3 mt-2">
          <Input
            id="duration"
            type="number"
            placeholder="Enter duration"
            value={duration || ''}
            onChange={(e) => handleDurationChange(e.target.value)}
            min="0"
            step="5"
            className="text-lg"
          />
          {duration > 0 && (
            <div className="flex items-center gap-2 text-indigo-600 font-medium whitespace-nowrap">
              <Clock className="w-5 h-5" />
              {formatDuration(duration)}
            </div>
          )}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">Quick Select</p>
        <div className="grid grid-cols-3 gap-2">
          {commonDurations.map((mins) => (
            <Button
              key={mins}
              variant={duration === mins ? 'default' : 'outline'}
              size="sm"
              onClick={() => onDurationChange(mins)}
              className={
                duration === mins
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'
                  : 'hover:bg-indigo-50 hover:border-indigo-300'
              }
            >
              {formatDuration(mins)}
            </Button>
          ))}
        </div>
      </div>

      {duration > 0 && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mt-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-indigo-900">
                Meeting Duration Set
              </p>
              <p className="text-sm text-indigo-700 mt-1">
                This meeting will run for <strong>{formatDuration(duration)}</strong>
                {duration >= 60 && (
                  <span className="text-indigo-600">
                    {' '}— Consider if this length is necessary
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

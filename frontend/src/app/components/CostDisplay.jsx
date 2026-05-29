import { Button } from './ui/button';
import { Card } from './ui/card';
import {
  IndianRupee,
  TrendingUp,
  Save,
  Trash2,
} from 'lucide-react';

export function CostDisplay({
  totalCost,
  participants,
  duration,
  onSave,
  onClear,
  loading = false,
}) {

  // FORMAT CURRENCY
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  // COST LEVEL
  const getCostLevel = () => {

    if (totalCost === 0) return 'none';

    if (totalCost < 1000) return 'low';

    if (totalCost < 5000) return 'medium';

    return 'high';
  };

  const costLevel = getCostLevel();

  // COLORS
  const costLevelColors = {
    none: 'from-gray-400 to-gray-500',
    low: 'from-green-500 to-emerald-600',
    medium: 'from-yellow-500 to-orange-600',
    high: 'from-red-500 to-pink-600',
  };

  // COST PER PARTICIPANT
  const costPerParticipant =
    participants.length > 0
      ? totalCost / participants.length
      : 0;

  // COST PER MINUTE
  const costPerMinute =
    duration > 0
      ? totalCost / duration
      : 0;

  return (
    <div className="space-y-6">

      {/* MAIN COST CARD */}
      <Card className="overflow-hidden shadow-xl border-2 border-gray-200">

        {/* HEADER */}
        <div
          className={`bg-gradient-to-r ${costLevelColors[costLevel]} p-6 text-white`}
        >
          <div className="flex items-center gap-2 mb-2">
            <IndianRupee className="w-6 h-6" />

            <h3 className="text-lg font-semibold">
              Total Meeting Cost
            </h3>
          </div>

          <p className="text-4xl font-bold">
            {formatCurrency(totalCost)}
          </p>

          {totalCost > 0 && (
            <p className="text-sm mt-2 opacity-90">
              {participants.length} participant
              {participants.length !== 1 ? 's' : ''} ×{' '}
              {duration} minutes
            </p>
          )}
        </div>

        {/* DETAILS */}
        {totalCost > 0 && (
          <div className="p-6 space-y-4">

            {/* BREAKDOWN */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">
                Cost Breakdown
              </h4>

              <div className="space-y-2">

                {/* 
                  NOTE:
                  Backend calculates totalCost.
                  Frontend only estimates participant share for UI.
                */}

                {participants.map((participant) => {

                  const participantCost =
                    (participant.hourlyRate / 60) *
                    duration;

                  return (
                    <div
                      key={participant.id}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-gray-700">
                        {participant.name}
                      </span>

                      <span className="font-medium text-gray-900">
                        {formatCurrency(participantCost)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">

              {/* COST PER MINUTE */}
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-blue-700 mb-1">
                  Cost/Minute
                </p>

                <p className="text-lg font-semibold text-blue-900">
                  {formatCurrency(costPerMinute)}
                </p>
              </div>

              {/* COST PER PERSON */}
              <div className="bg-purple-50 rounded-lg p-3">
                <p className="text-xs text-purple-700 mb-1">
                  Cost/Person
                </p>

                <p className="text-lg font-semibold text-purple-900">
                  {formatCurrency(costPerParticipant)}
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2 pt-4 border-t border-gray-200">

              {/* SAVE BUTTON */}
              <Button
                onClick={onSave}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                <Save className="w-4 h-4 mr-2" />

                {loading
                  ? 'Saving...'
                  : 'Save Meeting'}
              </Button>

              {/* CLEAR BUTTON */}
              <Button
                onClick={onClear}
                variant="outline"
                disabled={loading}
                className="hover:bg-red-50 hover:text-red-600 hover:border-red-300"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {totalCost === 0 && (
          <div className="p-6 text-center">

            <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-3" />

            <p className="text-gray-600 font-medium">
              Add participants and set duration
            </p>

            <p className="text-sm text-gray-500 mt-1">
              The total cost will be calculated automatically
            </p>
          </div>
        )}
      </Card>

      {/* COST LEVEL INDICATOR */}
      {totalCost > 0 && (
        <Card className="p-4 border-l-4 border-l-blue-500">

          <div className="flex items-start gap-3">

            <TrendingUp
              className={`w-5 h-5 mt-0.5 ${
                costLevel === 'high'
                  ? 'text-red-600'
                  : costLevel === 'medium'
                  ? 'text-yellow-600'
                  : 'text-green-600'
              }`}
            />

            <div>

              <p className="text-sm font-semibold text-gray-900">

                {costLevel === 'high' &&
                  'High Cost Meeting'}

                {costLevel === 'medium' &&
                  'Moderate Cost Meeting'}

                {costLevel === 'low' &&
                  'Low Cost Meeting'}
              </p>

              <p className="text-xs text-gray-600 mt-1">

                {costLevel === 'high' &&
                  'This meeting has a significant cost impact. Ensure it is necessary.'}

                {costLevel === 'medium' &&
                  'This meeting has a moderate cost. Consider the value vs cost.'}

                {costLevel === 'low' &&
                  'This meeting has a relatively low cost impact.'}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { FileText, AlertCircle, CheckCircle } from 'lucide-react';

export function AgendaInput({ agenda, onAgendaChange }) {
  const analyzeAgenda = () => {
    if (!agenda.trim()) {
      return { quality: 'none', message: '' };
    }

    const weakKeywords = [
      'sync', 'meeting', 'discussion', 'catch up', 'catchup', 
      'quick', 'touch base', 'connect', 'chat', 'talk'
    ];

    const strongIndicators = [
      'finalize', 'resolve', 'deploy', 'launch', 'plan', 'strategy',
      'review', 'decision', 'approve', 'design', 'architecture',
      'milestone', 'deadline', 'release', 'issue', 'bug', 'feature'
    ];

    const lowerAgenda = agenda.toLowerCase();
    const hasWeakKeywords = weakKeywords.some(keyword => 
      lowerAgenda.includes(keyword)
    );
    const hasStrongIndicators = strongIndicators.some(indicator => 
      lowerAgenda.includes(indicator)
    );

    if (agenda.trim().length < 10) {
      return {
        quality: 'weak',
        message: 'Too brief - add more details about the meeting purpose'
      };
    }

    if (hasWeakKeywords && !hasStrongIndicators) {
      return {
        quality: 'weak',
        message: 'Agenda seems vague - consider being more specific about objectives'
      };
    }

    if (hasStrongIndicators && agenda.trim().length > 20) {
      return {
        quality: 'strong',
        message: 'Clear and specific agenda - well defined objectives'
      };
    }

    if (agenda.trim().length > 15) {
      return {
        quality: 'medium',
        message: 'Good agenda - could be more specific about goals'
      };
    }

    return {
      quality: 'medium',
      message: 'Decent agenda - try to be more specific'
    };
  };

  const agendaAnalysis = analyzeAgenda();

  const characterCount = agenda.length;
  const wordCount = agenda.trim() ? agenda.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="agenda" className="text-sm font-medium text-gray-700">
          What is this meeting about?
        </Label>
        <Textarea
          id="agenda"
          placeholder="e.g., Finalize Q3 deployment strategy for mobile app release"
          value={agenda}
          onChange={(e) => onAgendaChange(e.target.value)}
          rows={4}
          className="mt-2 resize-none"
        />
        <div className="flex justify-between items-center mt-2">
          <p className="text-xs text-gray-500">
            {wordCount} word{wordCount !== 1 ? 's' : ''}, {characterCount} character{characterCount !== 1 ? 's' : ''}
          </p>
          {agenda.trim().length > 0 && agenda.trim().length < 10 && (
            <p className="text-xs text-yellow-600">Too short</p>
          )}
        </div>
      </div>

      {/* Agenda Quality Indicator */}
      {agendaAnalysis.quality !== 'none' && (
        <div className={`rounded-lg p-4 border-l-4 ${
          agendaAnalysis.quality === 'strong' 
            ? 'bg-green-50 border-l-green-500' 
            : agendaAnalysis.quality === 'weak'
            ? 'bg-red-50 border-l-red-500'
            : 'bg-yellow-50 border-l-yellow-500'
        }`}>
          <div className="flex items-start gap-3">
            {agendaAnalysis.quality === 'strong' ? (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertCircle className={`w-5 h-5 mt-0.5 ${
                agendaAnalysis.quality === 'weak' ? 'text-red-600' : 'text-yellow-600'
              }`} />
            )}
            <div>
              <p className={`text-sm font-semibold ${
                agendaAnalysis.quality === 'strong' 
                  ? 'text-green-900' 
                  : agendaAnalysis.quality === 'weak'
                  ? 'text-red-900'
                  : 'text-yellow-900'
              }`}>
                Agenda Quality: {agendaAnalysis.quality === 'strong' ? 'Strong' : 
                                agendaAnalysis.quality === 'weak' ? 'Weak' : 'Medium'}
              </p>
              <p className={`text-xs mt-1 ${
                agendaAnalysis.quality === 'strong' 
                  ? 'text-green-700' 
                  : agendaAnalysis.quality === 'weak'
                  ? 'text-red-700'
                  : 'text-yellow-700'
              }`}>
                {agendaAnalysis.message}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-purple-900">Tips for a strong agenda</p>
            <ul className="text-xs text-purple-700 mt-2 space-y-1 list-disc list-inside">
              <li>Be specific about objectives and outcomes</li>
              <li>Include action-oriented keywords (finalize, resolve, plan)</li>
              <li>Avoid vague terms like "sync" or "quick chat"</li>
              <li>Mention what decisions need to be made</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

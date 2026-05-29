import { Card } from './ui/card';

import {
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
} from 'lucide-react';

export function Recommendation({
  recommendation,
}) {

  // NO RECOMMENDATION
  if (!recommendation) {
    return null;
  }

  // ICON MAPPING
  const iconMap = {
    recommended: CheckCircle,
    'not-recommended': ThumbsDown,
    warning: AlertTriangle,
    'needs-improvement': AlertCircle,
    'proceed-with-caution': AlertTriangle,
    default: ThumbsUp,
  };

  // COLOR STYLES
  const colorClasses = {

    red: {
      bg: 'bg-red-50',
      border: 'border-red-500',
      icon: 'text-red-600',
      title: 'text-red-900',
      message: 'text-red-800',
    },

    yellow: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-500',
      icon: 'text-yellow-600',
      title: 'text-yellow-900',
      message: 'text-yellow-800',
    },

    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-500',
      icon: 'text-orange-600',
      title: 'text-orange-900',
      message: 'text-orange-800',
    },

    green: {
      bg: 'bg-green-50',
      border: 'border-green-500',
      icon: 'text-green-600',
      title: 'text-green-900',
      message: 'text-green-800',
    },

    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-500',
      icon: 'text-blue-600',
      title: 'text-blue-900',
      message: 'text-blue-800',
    },
  };

  // SELECT COLORS
  const colors =
    colorClasses[
      recommendation.color
    ] || colorClasses.blue;

  // SELECT ICON
  const Icon =
    iconMap[
      recommendation.verdict
    ] || iconMap.default;

  return (
    <Card
      className={`${colors.bg} border-l-4 ${colors.border} shadow-lg`}
    >

      <div className="p-6">

        {/* HEADER */}
        <div className="flex items-start gap-3 mb-4">

          <Icon
            className={`w-6 h-6 ${colors.icon} mt-1 flex-shrink-0`}
          />

          <div>

            {/* TITLE */}
            <h3
              className={`font-bold text-lg ${colors.title}`}
            >
              {recommendation.title}
            </h3>

            {/* MESSAGE */}
            <p
              className={`text-sm mt-2 ${colors.message}`}
            >
              {recommendation.message}
            </p>
          </div>
        </div>

        {/* SUGGESTIONS */}
        {recommendation.suggestions &&
          recommendation.suggestions.length > 0 && (

            <div className="mt-4 pt-4 border-t border-gray-300">

              <div className="flex items-start gap-2 mb-2">

                <Lightbulb
                  className={`w-4 h-4 ${colors.icon} mt-0.5`}
                />

                <h4
                  className={`text-sm font-semibold ${colors.title}`}
                >
                  Suggestions
                </h4>
              </div>

              {/* SUGGESTION LIST */}
              <ul className="space-y-1.5 ml-6">

                {recommendation.suggestions.map(
                  (
                    suggestion,
                    index
                  ) => (

                    <li
                      key={index}
                      className={`text-xs ${colors.message} list-disc`}
                    >
                      {suggestion}
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
      </div>
    </Card>
  );
}
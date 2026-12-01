import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout.jsx';
import { LoadingSpinner, ErrorState } from '../components/common/index.jsx';
import { ScorecardTable } from '../components/match/index.jsx';
import { useMatch } from '../hooks/useMatch.js';
import { Share2, Copy, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

export function MatchSummaryPage() {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const { match, loading, error } = useMatch(matchId, null);

  const handleCopyLink = () => {
    const url = window.location.href.replace('/summary', '');
    navigator.clipboard.writeText(url);
    toast.success('Link copied!');
  };

  const handlePlayAgain = () => {
    // Navigate to create match page with pre-filled data from the completed match
    const matchData = {
      team1Name: match?.team1?.teamName || '',
      team2Name: match?.team2?.teamName || '',
      overs: match?.oversPerInnings || 10,
      venue: match?.venue || '',
      date: new Date().toISOString().split('T')[0],
      team1Players: match?.team1?.players?.map(p => ({
        playerId: p.playerId,
        displayName: p.displayName
      })) || [],
      team2Players: match?.team2?.players?.map(p => ({
        playerId: p.playerId,
        displayName: p.displayName
      })) || [],
    };

    // Store in sessionStorage for the CreateMatchPage to pick up
    sessionStorage.setItem('playAgainMatchData', JSON.stringify(matchData));
    navigate('/create?playAgain=true');
  };

  if (loading) {
    return (
      <Layout>
        <div className="score-page">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (error || !match) {
    return (
      <Layout>
        <div className="score-page">
          <ErrorState message={error || 'Match not found'} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="score-page">
        <div className="text-center mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-lime-300">Final scorecard</p>
          <h1 className="mb-4 text-3xl font-black sm:text-4xl">Match complete</h1>
          {match.result && (
            <p className="mb-4 text-xl font-bold text-lime-300 sm:text-2xl">{match.result.resultText}</p>
          )}
          <p className="text-slate-400">
            {match.team1?.teamName} vs {match.team2?.teamName}
          </p>
          {match.venue && <p className="text-sm text-slate-500">{match.venue}</p>}
        </div>

        {/* Man of the Match Banner */}
        {match.result?.manOfTheMatch?.displayName && (
          <div className="mb-8 rounded-2xl border-2 border-amber-400/30 bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-amber-500/10 p-5 sm:p-6 shadow-lg shadow-amber-500/10">
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 text-2xl shadow-lg">
                🏆
              </div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[.18em] text-amber-300">Man of the Match</p>
              <h2 className="mb-1 text-2xl font-black text-white sm:text-3xl">
                {match.result.manOfTheMatch.displayName}
              </h2>
              <p className="text-sm font-medium text-slate-300">
                {match.result.manOfTheMatch.teamName}
              </p>
              <p className="mt-2 text-lg font-bold text-amber-200">
                {match.result.manOfTheMatch.summary}
              </p>
              {match.result.manOfTheMatch.points > 0 && (
                <p className="mt-1 text-xs text-slate-400">
                  {match.result.manOfTheMatch.points} impact points
                </p>
              )}
            </div>
          </div>
        )}

        <div className="space-y-6 mb-8">
          {match.innings1 && <ScorecardTable innings={{ ...match.innings1, match }} />}
          {match.innings2 && <ScorecardTable innings={{ ...match.innings2, match }} />}
        </div>

        <div className="card flex flex-col gap-2 sm:flex-row sm:gap-3 mb-6">
          <button
            onClick={handleCopyLink}
            className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Copy Live Link
          </button>
          <button
            onClick={() => navigator.share({ url: window.location.href, title: 'LocalScore Match Summary' })}
            className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>

        {/* Play Again Button */}
        <button
          onClick={handlePlayAgain}
          className="w-full btn-primary py-4 flex items-center justify-center gap-2 font-bold text-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    </Layout>
  );
}

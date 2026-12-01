import { useNavigate } from 'react-router-dom';
import { ALL_MISSIONS } from '../data/missions.js';
import { useProgress } from '../context/ProgressContext.jsx';

/**
 * Today's revision mission list, sized to the learner's current level, with
 * per-task "Go" (navigate to that page) and "Done +10 XP" buttons.
 * @param {{missionsCount: number}} props
 * @returns {JSX.Element}
 */
export default function MissionList({ missionsCount }) {
  const { progress, completeMission } = useProgress();
  const navigate = useNavigate();
  const tasks = ALL_MISSIONS.slice(0, missionsCount);

  return (
    <div className="mission-list">
      {tasks.map((m, i) => {
        const done = !!progress.missionsDone[i];
        return (
          <div className={'mission-item' + (done ? ' done' : '')} key={i}>
            <span>{i + 1}. {m.t}</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost" onClick={() => navigate('/' + m.page)}>Go →</button>
              <button
                className={done ? 'btn btn-ghost' : 'btn btn-teal'}
                style={done ? { opacity: 0.7 } : undefined}
                disabled={done}
                onClick={() => completeMission(i)}
              >
                {done ? '✓ Done today' : 'Done +10 XP'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Minus,
  Music,
  Pause,
  Play,
  SkipForward,
  Snowflake,
  Volume2,
  VolumeX,
} from "lucide-react";
import { WINTER_TRACKS, winterAudio } from "../services/winterAudio";

export default function WinterMusicPlayer() {
  const [state, setState] = useState(() => winterAudio.getState());
  const [minimized, setMinimized] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    return winterAudio.subscribe(setState);
  }, []);

  const handleTogglePlay = async () => {
    setErrorMsg("");
    const res = await winterAudio.togglePlay();
    if (res && !res.ok && res.error) {
      setErrorMsg(res.error);
    }
  };

  const handleNextTrack = () => {
    const nextIdx = (state.trackIndex + 1) % WINTER_TRACKS.length;
    winterAudio.selectTrack(nextIdx);
  };

  return (
    <aside
      className={`winter-music-player ${minimized ? "is-minimized" : ""} ${
        !minimized && expanded ? "is-expanded" : ""
      }`}
      aria-label="Winter ambient music player"
    >
      {/* Compact Always-Available Bar */}
      <div className="winter-player-bar">
        <button
          type="button"
          className={`winter-play-btn ${state.isPlaying ? "is-playing" : ""}`}
          onClick={handleTogglePlay}
          aria-label={state.isPlaying ? "Pause winter music" : "Play winter music"}
          title={state.isPlaying ? "Pause" : "Play"}
        >
          {state.isPlaying ? (
            <Pause size={13} aria-hidden="true" />
          ) : (
            <Play size={13} aria-hidden="true" style={{ marginLeft: "1px" }} />
          )}
        </button>

        {minimized ? (
          <button
            type="button"
            className="winter-mini-trigger"
            onClick={() => setMinimized(false)}
            aria-label="Open winter music player"
            title="Open music player"
          >
            <Snowflake size={12} aria-hidden="true" className="winter-track-flake" />
            <span>{state.isPlaying ? state.track.title : "Ambience"}</span>
            <ChevronUp size={13} aria-hidden="true" />
          </button>
        ) : (
          <>
            <div className="winter-track-meta">
              <div className="winter-track-title">
                <Snowflake size={11} aria-hidden="true" className="winter-track-flake" />
                <span>{state.track.title}</span>
              </div>
              <div className="winter-track-status">
                {state.isPlaying ? (state.muted ? "Muted" : "Playing") : "Paused"}
              </div>
            </div>

            <div className="winter-bar-actions">
              <button
                type="button"
                className="winter-icon-btn"
                onClick={() => winterAudio.toggleMute()}
                aria-label={state.muted ? "Unmute music" : "Mute music"}
                title={state.muted ? "Unmute" : "Mute"}
              >
                {state.muted || state.volume === 0 ? (
                  <VolumeX size={14} aria-hidden="true" />
                ) : (
                  <Volume2 size={14} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                className="winter-icon-btn"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-label={expanded ? "Collapse tracks" : "Expand tracks & volume"}
                title={expanded ? "Hide tracks" : "Tracks & Volume"}
              >
                {expanded ? (
                  <ChevronDown size={14} aria-hidden="true" />
                ) : (
                  <ChevronUp size={14} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                className="winter-icon-btn"
                onClick={() => {
                  setExpanded(false);
                  setMinimized(true);
                }}
                aria-label="Minimize music player"
                title="Minimize"
              >
                <Minus size={14} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Expanded Track & Volume Drawer */}
      {!minimized && expanded && (
        <div className="winter-player-drawer">
          <div className="winter-drawer-sub">
            <Music size={12} aria-hidden="true" />
            <span>{state.track.subtitle}</span>
          </div>

          <div className="winter-volume-row">
            <span className="winter-vol-label">Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={state.muted ? 0 : state.volume}
              onChange={(e) => winterAudio.setVolume(parseFloat(e.target.value))}
              aria-label="Music volume"
              className="winter-vol-slider"
            />
            <button
              type="button"
              className="winter-icon-btn"
              onClick={handleNextTrack}
              aria-label="Next winter track"
              title="Next track"
            >
              <SkipForward size={13} aria-hidden="true" />
            </button>
          </div>

          <div className="winter-track-list" role="radiogroup" aria-label="Select winter ambient track">
            {WINTER_TRACKS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={state.trackIndex === idx}
                onClick={() => winterAudio.selectTrack(idx)}
                className={`winter-track-chip ${state.trackIndex === idx ? "is-selected" : ""}`}
              >
                {t.title}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="winter-player-error" role="alert">
              {errorMsg}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}

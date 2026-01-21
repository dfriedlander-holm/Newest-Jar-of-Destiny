import React, { useState, useEffect } from 'react';
import './App.css';

const STORAGE_KEY = 'jar-of-destiny-data';
const TWO_WEEKS_MS = 14 * 24 * 60 * 60 * 1000; // 2 weeks in milliseconds
const MIN_WEIGHT = 0.1; // Minimum weight after selection
const DEFAULT_WEIGHT = 1.0; // Default weight

function App() {
  const [participants, setParticipants] = useState([]);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setParticipants(parsed);
      } catch (e) {
        console.error('Error loading data:', e);
      }
    }
  }, []);

  // Save data to localStorage whenever participants change
  useEffect(() => {
    if (participants.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
    }
  }, [participants]);

  // Calculate current weight based on last selection time
  const getCurrentWeight = (participant) => {
    if (!participant.lastSelected) {
      return DEFAULT_WEIGHT;
    }

    const timeSinceSelection = Date.now() - participant.lastSelected;
    
    if (timeSinceSelection >= TWO_WEEKS_MS) {
      return DEFAULT_WEIGHT;
    }

    // Linear interpolation from MIN_WEIGHT to DEFAULT_WEIGHT over 2 weeks
    const progress = timeSinceSelection / TWO_WEEKS_MS;
    return MIN_WEIGHT + (DEFAULT_WEIGHT - MIN_WEIGHT) * progress;
  };

  // Add a new participant
  const addParticipant = () => {
    if (newName.trim() === '') return;

    const newParticipant = {
      id: Date.now(),
      name: newName.trim(),
      lastSelected: null,
      selectionHistory: [],
    };

    setParticipants([...participants, newParticipant]);
    setNewName('');
  };

  // Remove a participant
  const removeParticipant = (id) => {
    setParticipants(participants.filter(p => p.id !== id));
  };

  // Start editing a participant
  const startEditing = (participant) => {
    setEditingId(participant.id);
    setEditName(participant.name);
  };

  // Save edited name
  const saveEdit = () => {
    if (editName.trim() === '') return;

    setParticipants(participants.map(p => 
      p.id === editingId ? { ...p, name: editName.trim() } : p
    ));
    setEditingId(null);
    setEditName('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  // Perform weighted random selection
  const performDraw = () => {
    if (participants.length === 0) return;

    setIsSpinning(true);
    setSelectedPerson(null);

    // Simulate spinning animation
    setTimeout(() => {
      // Calculate weights
      const weights = participants.map(p => getCurrentWeight(p));
      const totalWeight = weights.reduce((sum, w) => sum + w, 0);

      // Perform weighted random selection
      let random = Math.random() * totalWeight;
      let selectedIndex = 0;

      for (let i = 0; i < weights.length; i++) {
        random -= weights[i];
        if (random <= 0) {
          selectedIndex = i;
          break;
        }
      }

      const selected = participants[selectedIndex];
      
      // Update the selected participant
      const now = Date.now();
      setParticipants(participants.map(p => 
        p.id === selected.id
          ? {
              ...p,
              lastSelected: now,
              selectionHistory: [...p.selectionHistory, now],
            }
          : p
      ));

      setSelectedPerson(selected);
      setIsSpinning(false);
    }, 2000);
  };

  // Format date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Never';
    return new Date(timestamp).toLocaleDateString();
  };

  // Get weight percentage
  const getWeightPercentage = (participant) => {
    const weight = getCurrentWeight(participant);
    return Math.round((weight / DEFAULT_WEIGHT) * 100);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>🎲 Newest Jar of Destiny</h1>
        <p className="subtitle">Random Notetaker Selector</p>

        {/* Add Participant Section */}
        <div className="add-section">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
            placeholder="Enter participant name"
            className="input-field"
          />
          <button onClick={addParticipant} className="btn btn-add">
            Add Participant
          </button>
        </div>

        {/* Participants List */}
        <div className="participants-section">
          <h2>Participants ({participants.length})</h2>
          {participants.length === 0 ? (
            <p className="empty-message">No participants yet. Add some to get started!</p>
          ) : (
            <ul className="participants-list">
              {participants.map(participant => (
                <li key={participant.id} className="participant-item">
                  {editingId === participant.id ? (
                    <div className="edit-mode">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                        className="input-field"
                      />
                      <button onClick={saveEdit} className="btn btn-small btn-save">
                        Save
                      </button>
                      <button onClick={cancelEdit} className="btn btn-small btn-cancel">
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="participant-info">
                        <span className="participant-name">{participant.name}</span>
                        <div className="participant-meta">
                          <span className="weight-badge">
                            Weight: {getWeightPercentage(participant)}%
                          </span>
                          <span className="last-selected">
                            Last: {formatDate(participant.lastSelected)}
                          </span>
                        </div>
                      </div>
                      <div className="participant-actions">
                        <button
                          onClick={() => startEditing(participant)}
                          className="btn btn-small btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeParticipant(participant.id)}
                          className="btn btn-small btn-remove"
                        >
                          Remove
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Draw Button */}
        {participants.length > 0 && (
          <div className="draw-section">
            <button
              onClick={performDraw}
              disabled={isSpinning}
              className={`btn btn-draw ${isSpinning ? 'spinning' : ''}`}
            >
              {isSpinning ? '🎲 Spinning...' : '🎲 Draw Notetaker'}
            </button>
          </div>
        )}

        {/* Selected Person Display */}
        {selectedPerson && !isSpinning && (
          <div className="result-section">
            <h2>Selected Notetaker:</h2>
            <div className="selected-person">
              {selectedPerson.name}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

import React from 'react';

function TopBar({ padUrl, onOpenSettings, onNewPad, onClose, onQuit }) {
    // Extract pad name from URL
    const getPadName = () => {
        if (!padUrl) return 'Etherpad Overlay';

        // Try to extract pad ID from URL
        const parts = padUrl.split('/');
        const padId = parts[parts.length - 1] || parts[parts.length - 2];
        return padId || 'Etherpad';
    };

    return (
        <div className="top-bar">
            <div className="pad-info">
                <span className="pad-icon">📄</span>
                <span className="pad-name">{getPadName()}</span>
            </div>

            <div className="top-bar-controls">
                {padUrl && (
                    <button
                        className="btn-icon"
                        onClick={onNewPad}
                        aria-label="Start a new pad"
                    >
                        ➕
                    </button>
                )}
                <button
                    className="btn-icon"
                    onClick={onOpenSettings}
                    aria-label="Settings"
                >
                    ⚙️
                </button>
                <button
                    className="btn-icon"
                    onClick={onQuit}
                    aria-label="Quit application"
                >
                    🚪
                </button>
                <button
                    className="btn-icon btn-close"
                    onClick={onClose}
                    aria-label="Hide window"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}

export default TopBar;

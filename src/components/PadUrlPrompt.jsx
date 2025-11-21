import React, { useState } from 'react';

function PadUrlPrompt({ defaultServer, onSubmit }) {
    const [padId, setPadId] = useState('');
    const [useFullUrl, setUseFullUrl] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!padId.trim()) {
            alert('Please enter a pad ID or URL');
            return;
        }

        let finalUrl;

        if (useFullUrl || padId.startsWith('http://') || padId.startsWith('https://')) {
            // Use as full URL
            finalUrl = padId;
        } else {
            // Construct URL from server + pad ID
            const server = defaultServer.endsWith('/') ? defaultServer.slice(0, -1) : defaultServer;
            finalUrl = `${server}/p/${padId}`;
        }

        onSubmit(finalUrl);
    };

    return (
        <div className="pad-prompt-container">
            <div className="pad-prompt-content">
                <h1 className="prompt-title">Etherpad Overlay Assistant</h1>
                <p className="prompt-subtitle">
                    Enter an Etherpad pad ID to get started
                </p>

                <form onSubmit={handleSubmit} className="pad-form">
                    <div className="form-group">
                        <label htmlFor="padId">
                            {useFullUrl ? 'Full Etherpad URL' : 'Pad ID'}
                        </label>
                        <div className="input-with-prefix">
                            {!useFullUrl && (
                                <span className="input-prefix">{defaultServer}/p/</span>
                            )}
                            <input
                                type="text"
                                id="padId"
                                className="form-control"
                                placeholder={useFullUrl ? 'https://etherpad.wikimedia.org/p/example' : 'example-pad'}
                                value={padId}
                                onChange={(e) => setPadId(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            id="useFullUrl"
                            className="form-check-input"
                            checked={useFullUrl}
                            onChange={(e) => setUseFullUrl(e.target.checked)}
                        />
                        <label htmlFor="useFullUrl" className="form-check-label">
                            Use full URL instead of pad ID
                        </label>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg mt-3">
                        Open Pad
                    </button>
                </form>

                <div className="prompt-hint">
                    <small>
                        Press <kbd>Ctrl+Shift+E</kbd> anytime to show/hide this overlay
                    </small>
                </div>
            </div>
        </div>
    );
}

export default PadUrlPrompt;

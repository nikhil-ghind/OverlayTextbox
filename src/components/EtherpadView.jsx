import React, { useState } from 'react';

function EtherpadView({ padUrl }) {
    const [isLoading, setIsLoading] = useState(true);

    const handleIframeLoad = () => {
        setIsLoading(false);
    };

    return (
        <div className="etherpad-container">
            {isLoading && (
                <div className="etherpad-loading">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading Etherpad...</span>
                    </div>
                    <p className="mt-2">Loading Etherpad...</p>
                </div>
            )}
            <iframe
                src={padUrl}
                className="etherpad-iframe"
                title="Etherpad"
                onLoad={handleIframeLoad}
                frameBorder="0"
                allowFullScreen
            />
        </div>
    );
}

export default EtherpadView;

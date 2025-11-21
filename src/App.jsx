import React, { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import PadUrlPrompt from './components/PadUrlPrompt';
import EtherpadView from './components/EtherpadView';
import Settings from './components/Settings';
import './styles/app.css';

const { ipcRenderer } = window.require('electron');

function App() {
    const [currentView, setCurrentView] = useState('padPrompt'); // 'padPrompt', 'etherpad', 'settings'
    const [padUrl, setPadUrl] = useState('');
    const [settings, setSettings] = useState(null);

    // Load settings on mount
    useEffect(() => {
        ipcRenderer.invoke('get-settings').then(loadedSettings => {
            setSettings(loadedSettings);
        });
    }, []);

    const handlePadSubmit = (url) => {
        setPadUrl(url);
        setCurrentView('etherpad');
    };

    const handleOpenSettings = () => {
        setCurrentView('settings');
    };

    const handleCloseSettings = () => {
        // Reload settings after closing settings page
        ipcRenderer.invoke('get-settings').then(loadedSettings => {
            setSettings(loadedSettings);
        });
        setCurrentView(padUrl ? 'etherpad' : 'padPrompt');
    };

    const handleNewPad = () => {
        setPadUrl('');
        setCurrentView('padPrompt');
    };

    const handleCloseWindow = () => {
        ipcRenderer.invoke('hide-window');
    };

    const handleQuitApp = () => {
        ipcRenderer.invoke('quit-app');
    };

    const handleSaveSettings = async (newSettings) => {
        await ipcRenderer.invoke('save-settings', newSettings);
        setSettings(newSettings);
    };

    if (!settings) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className={`app-container theme-${settings.theme}`}>
            <TopBar
                padUrl={padUrl}
                onOpenSettings={handleOpenSettings}
                onNewPad={handleNewPad}
                onClose={handleCloseWindow}
                onQuit={handleQuitApp}
            />

            <div className="content-area">
                {currentView === 'padPrompt' && (
                    <PadUrlPrompt
                        defaultServer={settings.server}
                        onSubmit={handlePadSubmit}
                    />
                )}

                {currentView === 'etherpad' && (
                    <EtherpadView
                        padUrl={padUrl}
                        server={settings.server}
                    />
                )}

                {currentView === 'settings' && (
                    <Settings
                        settings={settings}
                        onSave={handleSaveSettings}
                        onClose={handleCloseSettings}
                    />
                )}
            </div>
        </div>
    );
}

export default App;

import React, { useState, useEffect } from 'react';

function Settings({ settings, onSave, onClose }) {
    const [formData, setFormData] = useState({
        hotkey: settings.hotkey,
        focusHotkey: settings.focusHotkey,
        theme: settings.theme,
        server: settings.server,
        opacity: settings.opacity,
        contentProtection: settings.contentProtection
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        onSave(formData);
        onClose();
    };

    return (
        <div className="settings-container">
            <div className="settings-content">
                <h2 className="settings-title">Settings</h2>

                <div className="settings-section">
                    <h3>Appearance</h3>

                    <div className="form-group">
                        <label htmlFor="theme">Theme</label>
                        <select
                            id="theme"
                            className="form-control"
                            value={formData.theme}
                            onChange={(e) => handleChange('theme', e.target.value)}
                        >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="opacity">
                            Window Opacity: {formData.opacity}%
                        </label>
                        <input
                            type="range"
                            id="opacity"
                            className="form-range"
                            min="30"
                            max="100"
                            value={formData.opacity}
                            onChange={(e) => handleChange('opacity', parseInt(e.target.value))}
                        />
                        <small className="form-text">
                            Adjust window transparency (30% - 100%)
                        </small>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Etherpad Server</h3>

                    <div className="form-group">
                        <label htmlFor="server">Default Server URL</label>
                        <input
                            type="url"
                            id="server"
                            className="form-control"
                            value={formData.server}
                            onChange={(e) => handleChange('server', e.target.value)}
                            placeholder="https://etherpad.wikimedia.org"
                        />
                        <small className="form-text">
                            Used when entering pad IDs (without full URL)
                        </small>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Privacy & Security</h3>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            id="contentProtection"
                            className="form-check-input"
                            checked={formData.contentProtection}
                            onChange={(e) => handleChange('contentProtection', e.target.checked)}
                        />
                        <label htmlFor="contentProtection" className="form-check-label">
                            Enable content protection
                        </label>
                        <small className="form-text d-block">
                            Prevents window from appearing in screenshots and screen recordings
                        </small>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Keyboard Shortcuts</h3>

                    <div className="form-group">
                        <label htmlFor="hotkey">Global Hotkey</label>
                        <input
                            type="text"
                            id="hotkey"
                            className="form-control"
                            value={formData.hotkey}
                            onChange={(e) => handleChange('hotkey', e.target.value)}
                            placeholder="CommandOrControl+Shift+E"
                        />
                        <small className="form-text">
                            Use format: CommandOrControl+Shift+Key (e.g., CommandOrControl+Shift+E)
                        </small>
                    </div>

                    <div className="form-group mt-3">
                        <label htmlFor="focusHotkey">Focus App Hotkey</label>
                        <input
                            type="text"
                            id="focusHotkey"
                            className="form-control"
                            value={formData.focusHotkey || ''}
                            onChange={(e) => handleChange('focusHotkey', e.target.value)}
                            placeholder="CommandOrControl+Shift+D"
                        />
                        <small className="form-text">
                            Global shortcut to bring app to front
                        </small>
                    </div>
                </div>

                <div className="settings-actions">
                    <button
                        className="btn btn-secondary me-2"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={handleSave}
                    >
                        Save Settings
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Settings;

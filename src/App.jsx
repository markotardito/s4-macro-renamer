import React, { useState } from 'react';
import { Upload, Download, AlertCircle } from 'lucide-react';

export default function S4MacroRenamer() {
  const [projectData, setProjectData] = useState(null);
  const [macroNames, setMacroNames] = useState({
    macro1_name: 'MACRO 1',
    macro2_name: 'MACRO 2',
    macro3_name: 'MACRO 3',
    macro4_name: 'MACRO 4',
    macro5_name: 'MACRO 5',
    macro6_name: 'MACRO 6',
    macro7_name: 'MACRO 7',
    macro8_name: 'MACRO 8',
    action1_name: 'MACRO 9',
    action2_name: 'MACRO 10',
    action3_name: 'MACRO 11',
    action4_name: 'MACRO 12',
  });
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        setProjectData(data);
        setError('');

        // Carica i nomi attuali dal file
        if (data.settings?.perform_settings) {
          setMacroNames({
            macro1_name: data.settings.perform_settings.macro1_name || 'MACRO 1',
            macro2_name: data.settings.perform_settings.macro2_name || 'MACRO 2',
            macro3_name: data.settings.perform_settings.macro3_name || 'MACRO 3',
            macro4_name: data.settings.perform_settings.macro4_name || 'MACRO 4',
            macro5_name: data.settings.perform_settings.macro5_name || 'MACRO 5',
            macro6_name: data.settings.perform_settings.macro6_name || 'MACRO 6',
            macro7_name: data.settings.perform_settings.macro7_name || 'MACRO 7',
            macro8_name: data.settings.perform_settings.macro8_name || 'MACRO 8',
            action1_name: data.settings.perform_settings.action1_name || 'MACRO 9',
            action2_name: data.settings.perform_settings.action2_name || 'MACRO 10',
            action3_name: data.settings.perform_settings.action3_name || 'MACRO 11',
            action4_name: data.settings.perform_settings.action4_name || 'MACRO 12',
          });
        }
      } catch (err) {
        setError('Errore nel caricamento del file JSON: ' + err.message);
        setProjectData(null);
      }
    };
    reader.readAsText(file);
  };

  const handleMacroNameChange = (key, value) => {
    setMacroNames(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleDownload = () => {
    if (!projectData) {
      setError('Carica prima un file project.json');
      return;
    }

    const modifiedData = JSON.parse(JSON.stringify(projectData));

    if (!modifiedData.settings) {
      modifiedData.settings = {};
    }
    if (!modifiedData.settings.perform_settings) {
      modifiedData.settings.perform_settings = {};
    }

    Object.keys(macroNames).forEach(key => {
      modifiedData.settings.perform_settings[key] = macroNames[key];
    });

    const dataStr = JSON.stringify(modifiedData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || 'project.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-800 rounded-lg shadow-2xl p-8 border border-slate-700">
          <h1 className="text-3xl font-bold text-white mb-2">Torso S4 Macro Renamer</h1>
          <p className="text-slate-300 mb-8">Rinomina i tuoi 12 macro del project.json</p>

          {/* File Upload */}
          <div className="mb-8">
            <label className="block mb-4">
              <div className="flex items-center justify-center w-full p-6 border-2 border-dashed border-slate-600 rounded-lg hover:border-slate-500 transition cursor-pointer bg-slate-700/50">
                <div className="flex flex-col items-center">
                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                  <span className="text-slate-300">Carica il tuo project.json</span>
                  {fileName && <span className="text-sm text-slate-400 mt-1">{fileName}</span>}
                </div>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </label>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-300">{error}</p>
            </div>
          )}

          {projectData && (
            <>
              {/* Macro Names Grid */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Rinomina i tuoi macro:</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* MACRO 1-8 */}
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div key={`macro${num}`}>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        MACRO {num}
                      </label>
                      <input
                        type="text"
                        value={macroNames[`macro${num}_name`]}
                        onChange={(e) => handleMacroNameChange(`macro${num}_name`, e.target.value)}
                        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-600"
                        placeholder={`MACRO ${num}`}
                      />
                    </div>
                  ))}
                </div>

                {/* ACTION 1-4 (MACRO 9-12) */}
                <div className="mt-6 pt-6 border-t border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-400 mb-4">ACTION (MACRO 9-12)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((num) => (
                      <div key={`action${num}`}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          ACTION {num} (MACRO {8 + num})
                        </label>
                        <input
                          type="text"
                          value={macroNames[`action${num}_name`]}
                          onChange={(e) => handleMacroNameChange(`action${num}_name`, e.target.value)}
                          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-600"
                          placeholder={`MACRO ${8 + num}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Download className="w-5 h-5" />
                Scarica project.json modificato
              </button>
            </>
          )}

          {!projectData && !error && (
            <div className="text-center text-slate-400">
              <p>Carica un file project.json per iniziare</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

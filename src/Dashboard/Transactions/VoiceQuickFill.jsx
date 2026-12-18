import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';
import { parseVoiceTransaction, transcribeAudio } from './parseVoiceTransaction';

const VoiceQuickFill = ({ categories, onFill }) => {
    const [text, setText] = useState('');
    const [listening, setListening] = useState(false);
    const [parsing, setParsing] = useState(false);
    const recorderRef = useRef(null);
    const streamRef = useRef(null);
    const chunksRef = useRef([]);

    useEffect(() => () => {
        streamRef.current?.getTracks().forEach(t => t.stop());
    }, []);

    const handleParse = async (inputText) => {
        const query = (typeof inputText === 'string' ? inputText : text).trim();
        if (!query || parsing) return;
        setParsing(true);
        try {
            const parsed = await parseVoiceTransaction(query, categories);
            onFill(parsed);
            toast.success('Form filled! Review details and save.');
        } catch {
            toast.error('Could not parse transaction. Please try again.');
        } finally { setParsing(false); }
    };

    const handleVoice = async () => {
        if (listening) return recorderRef.current?.stop();
        if (!navigator.mediaDevices?.getUserMedia) return toast.error('Microphone requires HTTPS or a supported browser.');

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;
            chunksRef.current = [];
            const recorder = new MediaRecorder(stream);
            recorderRef.current = recorder;

            recorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
            recorder.onstop = async () => {
                stream.getTracks().forEach(t => t.stop());
                setListening(false);
                const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
                if (blob.size < 500) return;
                setParsing(true);
                try {
                    const transcript = await transcribeAudio(blob);
                    if (!transcript) return toast.error('Could not hear clearly. Please try again.');
                    setText(transcript);
                    const parsed = await parseVoiceTransaction(transcript, categories);
                    onFill(parsed);
                    toast.success('Form filled! Review details and save.');
                } catch { toast.error('Voice processing failed. Please try again.'); }
                finally { setParsing(false); }
            };
            recorder.start();
            setListening(true);
        } catch (err) {
            toast.error(err.name === 'NotAllowedError' ? 'Please allow microphone permission.' : 'Could not access microphone.');
        }
    };

    return (
        <div className="card bg-base-200 border border-blue-500/20 shadow-sm p-3 sm:px-4 sm:py-3 mb-4">
            <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-md bg-linear-to-br from-blue-600 to-cyan-600 text-white flex items-center justify-center shrink-0"><Sparkles size={12} /></span>
                <h2 className="text-xs sm:text-sm font-bold text-base-content">Voice & AI Quick Fill</h2>
                <span className="hidden sm:inline text-[11px] text-base-content/50">{listening ? 'Tap stop when done speaking' : 'Tap mic or type to auto-fill'}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex flex-1 gap-2">
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleParse())} placeholder={listening ? 'Listening... tap stop when done' : 'e.g., Spent 450 on Uber today'} className="input input-sm input-bordered flex-1 bg-base-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" disabled={parsing} />
                    <button type="button" onClick={handleVoice} disabled={parsing} className={`btn btn-sm btn-square rounded-lg border-none ${listening ? 'bg-red-500 text-white animate-pulse' : 'bg-base-100 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 border border-base-content/10'}`} title={listening ? 'Stop recording' : 'Speak transaction'}>
                        {listening ? <Square size={14} /> : <Mic size={15} />}
                    </button>
                </div>
                <button type="button" onClick={() => handleParse()} disabled={!text.trim() || parsing || listening} className="btn btn-sm bg-linear-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg sm:w-auto w-full">
                    {parsing ? <span className="loading loading-spinner loading-xs"></span> : <><Sparkles size={13} /> Auto-Fill</>}
                </button>
            </div>
        </div>
    );
};

export default VoiceQuickFill;

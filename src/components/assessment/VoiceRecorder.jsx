import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Square, Play, Pause, RotateCw, Check } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { UploadFile } from "@/integrations/Core";

export default function VoiceRecorder({ onRecordingComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [uploading, setUploading] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const resetRecording = () => {
    setAudioURL(null);
    setRecordingTime(0);
    setIsPlaying(false);
  };

  const handleSave = async () => {
    if (!audioURL) return;
    
    setUploading(true);
    try {
      const response = await fetch(audioURL);
      const blob = await response.blob();
      const file = new File([blob], `voice-recording-${Date.now()}.wav`, { type: 'audio/wav' });
      
      const { file_url } = await UploadFile({ file });
      onRecordingComplete(file_url);
    } catch (error) {
      console.error("Error uploading audio:", error);
    }
    setUploading(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {!audioURL ? (
        <div className="text-center space-y-4">
          {!isRecording ? (
            <Button
              onClick={startRecording}
              size="lg"
              className="w-full gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
            >
              <Mic className="w-5 h-5" />
              Start Recording
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-2xl font-mono font-bold">{formatTime(recordingTime)}</span>
              </div>
              <Button
                onClick={stopRecording}
                size="lg"
                variant="destructive"
                className="w-full gap-2"
              >
                <Square className="w-5 h-5" />
                Stop Recording
              </Button>
            </div>
          )}

          <Alert className="border-purple-200 bg-purple-50">
            <AlertDescription className="text-purple-800 text-sm">
              💡 Speak clearly about: what you're feeling, when symptoms started, severity, and any other relevant details.
            </AlertDescription>
          </Alert>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Recording ready</span>
              <span className="text-sm text-gray-600">{formatTime(recordingTime)}</span>
            </div>
            <audio ref={audioRef} src={audioURL} onEnded={() => setIsPlaying(false)} className="hidden" />
            <div className="flex gap-2">
              <Button
                onClick={togglePlayback}
                variant="outline"
                className="flex-1 gap-2"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <Button
                onClick={resetRecording}
                variant="outline"
                className="flex-1 gap-2"
              >
                <RotateCw className="w-4 h-4" />
                Redo
              </Button>
            </div>
          </div>
          
          <Button
            onClick={handleSave}
            disabled={uploading}
            className="w-full gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            <Check className="w-4 h-4" />
            {uploading ? 'Saving...' : 'Save Recording'}
          </Button>
        </div>
      )}
    </div>
  );
}
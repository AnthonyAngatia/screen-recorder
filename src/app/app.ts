import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {BehaviorSubject} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('screen-recorder');
  private mediaRecorder!: MediaRecorder;
  private recordedChunks: Blob[] = [];
  private combinedStream!: MediaStream;

  recording$ = new BehaviorSubject<boolean>(false);
  displayMediaOptions = {
    audio: true,
    video: true,
  };

  async startRecording(): Promise<void> {
    try {
      // Get screen
      const screenStream = await navigator.mediaDevices.getDisplayMedia(
        this.displayMediaOptions
      );

      // Get microphone
      const micStream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      // Merge tracks
      this.combinedStream = new MediaStream([
        ...screenStream.getVideoTracks(),
        ...screenStream.getAudioTracks(),
        ...micStream.getAudioTracks()
      ]);

      this.mediaRecorder = new MediaRecorder(this.combinedStream, {
        mimeType: 'video/webm; codecs=vp9'
      });

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          console.log(`Received ${event.data.size}`);
          this.recordedChunks.push(event.data);
        }
      };

      this.mediaRecorder.start();
      this.recording$.next(true);

      // Handle user clicking "Stop sharing" from browser popup
      screenStream.getVideoTracks()[0].onended = () => {
        this.stopRecording();
      };

    } catch (error) {
      console.error('Recording failed:', error);
    }
  }

  stopRecording(): Promise<Blob> {
    return new Promise((resolve) => {
      this.mediaRecorder.stop();

      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.recordedChunks, {
          type: 'video/webm'
        });
        console.log('Blob')
        console.log(blob);
        // downlaod
        // Example: Create a download link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recording.webm';

        a.click();
        console.log(url);

        this.cleanup();
        resolve(blob);
      };
    });
  }

  private cleanup() {
    this.combinedStream.getTracks().forEach(track => track.stop());
    this.recordedChunks = [];
    this.recording$.next(false);
  }

  async downloadVideo() {
    try {
      const videoBlob = await this.stopRecording();
      console.log("Blob received:", videoBlob);

      // Example: Create a download link
      const url = URL.createObjectURL(videoBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'recording.webm';
      a.click();
      console.log(url);
    } catch (e) {
      console.error("Error downloading file", e);
    }
  }
}

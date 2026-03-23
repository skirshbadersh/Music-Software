import WaveformDisplay from '../components/WaveformDisplay'
import Terminal from '../components/Terminal'
import DownloadButtons from '../components/DownloadButtons'

export default function HomePage() {
  return (
    <>
      <WaveformDisplay />
      <div className="col-span-4 flex flex-col h-full gap-6">
        <Terminal />
        <DownloadButtons />
      </div>
    </>
  )
}

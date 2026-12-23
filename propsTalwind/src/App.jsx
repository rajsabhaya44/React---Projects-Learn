
import Card from './component/Card'
import './App.css'

function App() {
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>
        Tailwind test
      </h1>

      <div className="flex gap-4 flex-wrap">
        <Card username="chaiaurcode" btnText="Click me" />
        <Card username="hitesh" />
      </div>
    </>
  )
}

export default App

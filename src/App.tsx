import Profile from "./Component/Profile"
import Sidebar from "./Component/Sidebar"


const App = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      <Sidebar />
      <main className="flex-1 sm:ml-20">
        <Profile />
      </main>
    </div>
  )
}

export default App
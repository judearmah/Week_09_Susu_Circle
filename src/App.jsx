import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import GroupsPage from './pages/GroupsPage'
import GroupPage from './pages/GroupPage'
import CreateGroupPage from './pages/CreateGroupPage'
import NotFound from './pages/NotFound'
import useGroups from './hooks/useGroups'

// Step 4 of the refactor: the state and the functions now live in GroupsProvider.
// App just reads them with useGroups() and still passes them down as props.
function App() {
  const {
    groups,
    status,
    error,
    retry,
    resetToSampleData,
    createGroup,
    togglePaid,
    addMember,
    removeMember,
    recordContribution,
  } = useGroups()

  const data = { groups, status, error, onRetry: retry }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-10">
        <Routes>
          <Route path="/" element={<Home {...data} />} />
          <Route path="/groups" element={<GroupsPage {...data} onReset={resetToSampleData} />} />
          <Route path="/groups/new" element={<CreateGroupPage {...data} onAddGroup={createGroup} />} />
          <Route
            path="/groups/:id"
            element={
              <GroupPage
                {...data}
                onTogglePaid={togglePaid}
                onAddMember={addMember}
                onRemoveMember={removeMember}
                onRecordContribution={recordContribution}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

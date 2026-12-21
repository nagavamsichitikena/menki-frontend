import { useCallback, useEffect, useRef, useState } from 'react'
import AcademySection from './components/AcademySection'
import AuthModal from './components/AuthModal'
import BootScreen from './components/BootScreen'
import ClipsSection from './components/ClipsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import SocialSection from './components/SocialSection'
import TeamModal from './components/TeamModal'
import TournamentAdminPage from './components/TournamentAdminPage'
import TournamentRegistrationPage from './components/TournamentRegistrationPage'
import ToastNotification from './components/ToastNotification'
import TournamentSection from './components/TournamentSection'
import {
  ApiError,
  createTeam,
  getCurrentPlayer,
  getMyTeam,
  getTournaments,
  handleExpiredSession,
  joinTeam,
  loginPlayer,
  registerTeamForTournament,
  registerPlayer,
} from './services/authApi'
import { clearAuthToken, readAuthToken, saveAuthToken } from './services/authStorage'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function mapPlayerProfile(user) {
  return {
    ...user,
    name: user.full_name,
    phone: user.phone_number,
    ign: user.bgmi_ign,
    uid: user.bgmi_uid,
  }
}

function App() {
  const [initialData] = useState(() => {
    const inviteTeamId =
      new URLSearchParams(window.location.search).get('joinTeam')?.trim().toUpperCase() || ''
    const token = readAuthToken()

    return {
      token,
      inviteTeamId,
      portal: inviteTeamId && !token ? 'auth' : null,
      authTab: 'register',
      teamTab: inviteTeamId ? 'join' : 'create',
    }
  })
  const [currentUser, setCurrentUser] = useState(null)
  const [currentTeam, setCurrentTeam] = useState(null)
  const [tournaments, setTournaments] = useState([])
  const [tournamentsLoading, setTournamentsLoading] = useState(true)
  const [tournamentError, setTournamentError] = useState('')
  const [selectedTournament, setSelectedTournament] = useState(null)
  const [teamLoading, setTeamLoading] = useState(false)
  const [authLoading, setAuthLoading] = useState(Boolean(initialData.token))
  const [booting, setBooting] = useState(true)
  const [portal, setPortal] = useState(initialData.portal)
  const [authTab, setAuthTab] = useState(initialData.authTab)
  const [teamTab, setTeamTab] = useState(initialData.teamTab)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const inviteTeamId = initialData.inviteTeamId

  const notify = useCallback((title, message) => {
    window.clearTimeout(toastTimer.current)
    setToast({ title, message })
    toastTimer.current = window.setTimeout(() => setToast(null), 3600)
  }, [])

  const completeBoot = useCallback(() => setBooting(false), [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const loadTournaments = useCallback(async () => {
    try {
      const response = await getTournaments()
      setTournaments(response.tournaments)
      setSelectedTournament((selected) => selected
        ? response.tournaments.find((tournament) => tournament.id === selected.id) || selected
        : selected)
      setTournamentError('')
    } catch (error) {
      setTournamentError(getErrorMessage(error))
      notify('Tournaments Could Not Load', getErrorMessage(error))
    } finally {
      setTournamentsLoading(false)
    }
  }, [notify])

  useEffect(() => {
    let active = true
    getTournaments()
      .then((response) => {
        if (active) {
          setTournaments(response.tournaments)
          setSelectedTournament((selected) => selected
            ? response.tournaments.find((tournament) => tournament.id === selected.id) || selected
            : selected)
          setTournamentError('')
        }
      })
      .catch((error) => {
        if (active) {
          setTournamentError(getErrorMessage(error))
          notify('Tournaments Could Not Load', getErrorMessage(error))
        }
      })
      .finally(() => {
        if (active) {
          setTournamentsLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [notify])

  const loadMyTeam = useCallback(async () => {
    setTeamLoading(true)
    try {
      const response = await getMyTeam()
      setCurrentTeam(response.team)
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        setCurrentTeam(null)
        return
      }

      if (handleExpiredSession(error)) {
        setCurrentUser(null)
        setCurrentTeam(null)
        setAuthTab('login')
        setPortal('auth')
        notify('Session Expired', 'Please log in again to continue.')
        return
      }

      notify('Team Could Not Load', getErrorMessage(error))
    } finally {
      setTeamLoading(false)
    }
  }, [notify])

  useEffect(() => {
    if (!initialData.token) {
      return undefined
    }

    let active = true
    getCurrentPlayer()
      .then(async (user) => {
        if (!active) {
          return
        }

        setCurrentUser(mapPlayerProfile(user))
        if (inviteTeamId) {
          setPortal('team')
        }
        await loadMyTeam()
      })
      .catch((error) => {
        if (!active) {
          return
        }

        if (handleExpiredSession(error)) {
          setAuthTab('login')
          setPortal('auth')
          notify('Session Expired', 'Please log in again to continue.')
          return
        }

        notify('Profile Could Not Load', getErrorMessage(error))
      })
      .finally(() => {
        if (active) {
          setAuthLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [initialData.token, inviteTeamId, loadMyTeam, notify])

  function openLogin() {
    setAuthTab('login')
    setPortal('auth')
  }

  function openRegistration() {
    setAuthTab('register')
    setPortal('auth')
  }

  function openTeamPortal() {
    if (!currentUser) {
      openLogin()
      return
    }

    setPortal('team')
  }

  function openRegistrationOrTeam() {
    if (currentUser) {
      openTeamPortal()
      return
    }

    openRegistration()
  }

  async function handleRegister(formData) {
    const payload = {
      full_name: String(formData.full_name).trim(),
      email: String(formData.email).trim().toLowerCase(),
      phone_number: String(formData.phone_number).trim(),
      bgmi_ign: String(formData.bgmi_ign).trim(),
      bgmi_uid: String(formData.bgmi_uid).trim(),
      password: String(formData.password),
    }

    try {
      await registerPlayer(payload)
    } catch (error) {
      notify('Registration Failed', getErrorMessage(error))
      setAuthTab('login')
      return ''
    }

    notify('Registration Successful', 'Registered successfully.')
    setAuthTab('login')
    return ''
  }

  async function handleLogin(formData) {
    let response
    try {
      response = await loginPlayer({
        phone_number: String(formData.phone_number).trim(),
        password: String(formData.password),
      })
      saveAuthToken(response.token)
    } catch (error) {
      return getErrorMessage(error)
    }

    const user = mapPlayerProfile(response.user)
    setCurrentUser(user)
    setPortal(inviteTeamId ? 'team' : selectedTournament ? 'tournament' : null)
    if (inviteTeamId) {
      setTeamTab('join')
    }
    notify('Login Successful', `Welcome back, ${user.ign}.`)
    await loadMyTeam()
    return ''
  }

  function handleLogout() {
    try {
      clearAuthToken()
    } catch (error) {
      notify('Logout Failed', getErrorMessage(error))
      return
    }

    setCurrentUser(null)
    setCurrentTeam(null)
    setPortal(null)
    notify('Logged Out', 'You have signed out of your profile.')
  }

  async function handleCreateTeam(teamName) {
    if (!currentUser) {
      return
    }

    try {
      await createTeam(teamName)
    } catch (error) {
      notify('Team Creation Failed', getErrorMessage(error))
      return
    }

    notify('Team Created', 'Your team was created successfully.')
    await loadMyTeam()
  }

  async function handleJoinTeam(teamCode) {
    if (!currentUser) {
      return 'Please log in before joining a team.'
    }

    try {
      await joinTeam(teamCode)
    } catch (error) {
      return getErrorMessage(error)
    }

    notify('Joined Squad', 'You joined the team successfully.')
    await loadMyTeam()
    return ''
  }

  async function handleTournamentRegistration(contact) {
    if (!selectedTournament) {
      return 'Select a tournament before registering.'
    }

    try {
      await registerTeamForTournament(selectedTournament.id, contact)
      setTournamentsLoading(true)
      await loadTournaments()
      return ''
    } catch (error) {
      if (handleExpiredSession(error)) {
        setCurrentUser(null)
        setCurrentTeam(null)
        setAuthTab('login')
        setPortal('auth')
      }
      return getErrorMessage(error)
    }
  }

  async function handleShareTeam() {
    if (!currentTeam) {
      return
    }

    const shareUrl = new URL(window.location.href)
    shareUrl.searchParams.set('joinTeam', currentTeam.team_code)
    const shareText =
      `Join my BGMI squad "${currentTeam.team_name}" on Menki Gaming Academy!\n` +
      `Team ID: ${currentTeam.team_code}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Join ${currentTeam.team_name} | Menki Academy`,
          text: shareText,
          url: shareUrl.toString(),
        })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      notify('Invite Copied', 'Link and Team ID copied. Paste it in your chat.')
    } catch {
      notify('Team ID Ready', `Share this ID manually: ${currentTeam.team_code}`)
    }
  }

  async function handleCopyTeamId() {
    if (!currentTeam) {
      return
    }

    try {
      await navigator.clipboard.writeText(currentTeam.team_code)
      notify('ID Copied', `${currentTeam.team_code} copied to clipboard.`)
    } catch {
      notify('Team ID', currentTeam.team_code)
    }
  }

  return (
    <>
      {booting && <BootScreen onComplete={completeBoot} />}
      <Header user={currentUser} onLogin={openLogin} onOpenTeam={openTeamPortal} />
      <main>
        <Hero onRegister={openRegistrationOrTeam} />
        <TournamentSection
          isAdmin={currentUser?.role === 'admin'}
          onOpenAdmin={() => setPortal('tournamentAdmin')}
          onOpenTeam={openRegistrationOrTeam}
          onRegisterTournament={(tournament) => {
            setSelectedTournament(tournament)
            setPortal('tournament')
          }}
          showTeamSetupButton={!currentTeam && !teamLoading && !authLoading}
          tournaments={tournaments}
          tournamentsLoading={tournamentsLoading}
          tournamentError={tournamentError}
        />
        <AcademySection />
        <ClipsSection />
        <SocialSection />
        <ContactSection onShowToast={notify} />
      </main>
      <Footer />
      {portal === 'auth' && (
        <AuthModal
          initialTab={authTab}
          onClose={() => setPortal(null)}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}
      {portal === 'team' && currentUser && (
        <TeamModal
          user={currentUser}
          team={currentTeam}
          teamLoading={teamLoading}
          initialTab={teamTab}
          inviteId={inviteTeamId}
          onClose={() => setPortal(selectedTournament ? 'tournament' : null)}
          onLogout={handleLogout}
          onCreate={handleCreateTeam}
          onJoin={handleJoinTeam}
          onShare={handleShareTeam}
          onCopy={handleCopyTeamId}
        />
      )}
      {portal === 'tournament' && selectedTournament && (
        <TournamentRegistrationPage
          tournament={selectedTournament}
          user={currentUser}
          team={currentTeam}
          teamLoading={teamLoading || authLoading}
          onClose={() => {
            setPortal(null)
            setSelectedTournament(null)
          }}
          onLogin={openLogin}
          onOpenTeam={() => (currentUser ? setPortal('team') : openLogin())}
          onRegister={handleTournamentRegistration}
        />
      )}
      {portal === 'tournamentAdmin' && currentUser?.role === 'admin' && (
        <TournamentAdminPage
          onClose={() => {
            setPortal(null)
            setTournamentsLoading(true)
            loadTournaments()
          }}
        />
      )}
      {authLoading && <div className="session-loading" role="status">Verifying session…</div>}
      <ToastNotification toast={toast} />
    </>
  )
}

export default App

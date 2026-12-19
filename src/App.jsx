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
import ToastNotification from './components/ToastNotification'
import TournamentSection from './components/TournamentSection'
import { getCurrentPlayer, handleExpiredSession, loginPlayer, registerPlayer } from './services/authApi'
import { clearAuthToken, readAuthToken, saveAuthToken } from './services/authStorage'
import { readTeams, saveTeams } from './services/academyStorage'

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
      teams: readTeams(),
      token,
      inviteTeamId,
      portal: inviteTeamId && !token ? 'auth' : null,
      authTab: 'register',
      teamTab: inviteTeamId ? 'join' : 'create',
    }
  })
  const [teams, setTeams] = useState(initialData.teams)
  const [currentUser, setCurrentUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(Boolean(initialData.token))
  const [booting, setBooting] = useState(true)
  const [portal, setPortal] = useState(initialData.portal)
  const [authTab, setAuthTab] = useState(initialData.authTab)
  const [teamTab, setTeamTab] = useState(initialData.teamTab)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const inviteTeamId = initialData.inviteTeamId

  const currentTeam = currentUser
    ? teams.find((team) =>
        team.members.some((member) => member.userId === String(currentUser.id)),
      )
    : null

  const notify = useCallback((title, message) => {
    window.clearTimeout(toastTimer.current)
    setToast({ title, message })
    toastTimer.current = window.setTimeout(() => setToast(null), 3600)
  }, [])

  const completeBoot = useCallback(() => setBooting(false), [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  useEffect(() => {
    if (!initialData.token) {
      return undefined
    }

    let active = true
    getCurrentPlayer()
      .then((user) => {
        if (!active) {
          return
        }

        setCurrentUser(mapPlayerProfile(user))
        if (inviteTeamId) {
          setPortal('team')
        }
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
  }, [initialData.token, inviteTeamId, notify])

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
      phone_number: String(formData.phone_number).trim(),
      bgmi_ign: String(formData.bgmi_ign).trim(),
      bgmi_uid: String(formData.bgmi_uid).trim(),
      password: String(formData.password),
    }

    let response
    try {
      response = await registerPlayer(payload)
      saveAuthToken(response.token)
    } catch (error) {
      return getErrorMessage(error)
    }

    const user = mapPlayerProfile(response.user)
    setCurrentUser(user)
    setTeamTab(inviteTeamId ? 'join' : 'create')
    setPortal('team')
    notify('Welcome to Menki Academy', `Registered as ${user.ign}.`)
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
    setPortal(inviteTeamId ? 'team' : null)
    if (inviteTeamId) {
      setTeamTab('join')
    }
    notify('Login Successful', `Welcome back, ${user.ign}.`)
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
    setPortal(null)
    notify('Logged Out', 'You have signed out of your profile.')
  }

  function handleCreateTeam(teamName) {
    if (!currentUser) {
      return
    }

    let teamId
    do {
      teamId = `MNK-${Math.floor(1000 + Math.random() * 9000)}`
    } while (teams.some((team) => team.id === teamId))

    const newTeam = {
      id: teamId,
      name: teamName,
      ownerUserId: String(currentUser.id),
      members: [
        {
          userId: String(currentUser.id),
          name: currentUser.ign || currentUser.name,
          isOwner: true,
        },
      ],
    }
    const nextTeams = [...teams, newTeam]

    try {
      saveTeams(nextTeams)
    } catch (error) {
      notify('Team Creation Failed', getErrorMessage(error))
      return
    }

    setTeams(nextTeams)
    notify('Team Created', `Share ID ${teamId} with your squad!`)
  }

  function handleJoinTeam(teamId) {
    if (!currentUser) {
      return 'Please log in before joining a team.'
    }

    const teamIndex = teams.findIndex((savedTeam) => savedTeam.id.toUpperCase() === teamId)
    if (teamIndex === -1) {
      return 'Team ID not found. Check with your team owner and try again.'
    }

    const targetTeam = teams[teamIndex]
    const isMember = targetTeam.members.some(
      (member) => member.userId === String(currentUser.id),
    )
    if (isMember) {
      return 'You are already a member of this team.'
    }

    const nextTeams = teams.map((savedTeam, index) =>
      index === teamIndex
        ? {
            ...savedTeam,
            members: [
              ...savedTeam.members,
              {
                userId: String(currentUser.id),
                name: currentUser.ign || currentUser.name,
                isOwner: false,
              },
            ],
          }
        : savedTeam,
    )

    try {
      saveTeams(nextTeams)
    } catch (error) {
      return `Could not join the team: ${getErrorMessage(error)}`
    }

    setTeams(nextTeams)
    notify('Joined Squad', `You are now part of ${targetTeam.name}!`)
    return ''
  }

  function handleLeaveTeam() {
    if (!currentUser || !currentTeam) {
      return
    }

    const nextTeams = teams.flatMap((team) => {
      if (team.id !== currentTeam.id) {
        return [team]
      }

      const members = team.members.filter(
        (member) => member.userId !== String(currentUser.id),
      )
      if (members.length === 0) {
        return []
      }

      if (team.ownerUserId === String(currentUser.id)) {
        members[0] = { ...members[0], isOwner: true }
        return [{ ...team, ownerUserId: members[0].userId, members }]
      }

      return [{ ...team, members }]
    })

    try {
      saveTeams(nextTeams)
    } catch (error) {
      notify('Could Not Leave Team', getErrorMessage(error))
      return
    }

    setTeams(nextTeams)
    notify('Left Team', 'You can now create or join another squad.')
  }

  async function handleShareTeam() {
    if (!currentTeam) {
      return
    }

    const shareUrl = new URL(window.location.href)
    shareUrl.searchParams.set('joinTeam', currentTeam.id)
    const shareText =
      `Join my BGMI squad "${currentTeam.name}" on Menki Gaming Academy!\n` +
      `Team ID: ${currentTeam.id}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Join ${currentTeam.name} | Menki Academy`,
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
      notify('Team ID Ready', `Share this ID manually: ${currentTeam.id}`)
    }
  }

  async function handleCopyTeamId() {
    if (!currentTeam) {
      return
    }

    try {
      await navigator.clipboard.writeText(currentTeam.id)
      notify('ID Copied', `${currentTeam.id} copied to clipboard.`)
    } catch {
      notify('Team ID', currentTeam.id)
    }
  }

  return (
    <>
      {booting && <BootScreen onComplete={completeBoot} />}
      <Header user={currentUser} onLogin={openLogin} onOpenTeam={openTeamPortal} />
      <main>
        <Hero onRegister={openRegistrationOrTeam} />
        <TournamentSection onOpenTeam={openRegistrationOrTeam} />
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
          initialTab={teamTab}
          inviteId={inviteTeamId}
          onClose={() => setPortal(null)}
          onLogout={handleLogout}
          onCreate={handleCreateTeam}
          onJoin={handleJoinTeam}
          onLeave={handleLeaveTeam}
          onShare={handleShareTeam}
          onCopy={handleCopyTeamId}
        />
      )}
      {authLoading && <div className="session-loading" role="status">Verifying session…</div>}
      <ToastNotification toast={toast} />
    </>
  )
}

export default App

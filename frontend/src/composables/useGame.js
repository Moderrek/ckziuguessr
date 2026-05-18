/**
 * useGame.js - Game Logic Composable
 * 
 * Handles all game state management and API interactions
 * 
 * Key Functions:
 * - createGame() - Initialize new game session
 * - fetchCurrentRound() - Load current round data
 * - submitRound() - Submit player's guess
 * - saveScore() - Save score to leaderboard
 * 
 * State exported:
 * - Game state (gameId, roundNumber, totalPoints, etc)
 * - Round state (placeId, isRoundEnded, marker positions)
 * - UI state (isApiFetching, isImageLoaded)
 * - Score submission (nickname, savingScore, savedScore)
 */

import { ref } from 'vue'
import axios from 'axios'
import { API_URL } from '@/constants'

// ===========================
// API Configuration
// ===========================

axios.defaults.timeout = 5000
axios.defaults.headers.post['Content-Type'] = 'application/json'
axios.defaults.headers.post['Accept'] = 'application/json'

// ===========================
// Game Constants
// ===========================

const TOTAL_ROUNDS = 5
const POINTS_PER_ROUND = 5000
const MAX_ROUNDS_SCORE = POINTS_PER_ROUND * TOTAL_ROUNDS

// ===========================
// Composable Function
// ===========================

export function useGame() {
  // ===========================
  // Game State
  // ===========================

  const gameId = ref(null)
  const roundNumber = ref(1)
  const isGameEnded = ref(false)

  // ===========================
  // Round State
  // ===========================

  const placeId = ref(null)
  const roundEndTimestamp = ref(0)
  const isRoundEnded = ref(false)
  const points = ref(0)
  const totalPoints = ref(0)
  const distance = ref(0)
  const time = ref(0)

  // ===========================
  // Marker State
  // ===========================

  const marker = ref(null) // Player's guess: { x, y }
  const markerCorrect = ref(null) // Correct answer: { x, y }

  // ===========================
  // UI State
  // ===========================

  const isApiFetching = ref(false)
  const isImageLoaded = ref(false)

  // ===========================
  // Score Submission State
  // ===========================

  const nickname = ref('')
  const savingScore = ref(false)
  const savedScore = ref(false)
  const savingScoreMessage = ref(null)

  // ===========================
  // API Functions
  // ===========================

  /**
   * Creates a new game session
   * Resets all game state and fetches the first round
   */
  async function createGame() {
    console.log('[GameLogic] Creating new game')
    isApiFetching.value = true

    try {
      const response = await axios.get(`${API_URL}/api/game/new`)
      const data = response.data

      // Reset game state
      gameId.value = data.gameId
      totalPoints.value = 0
      roundNumber.value = 1
      isGameEnded.value = false
      savedScore.value = false
      savingScore.value = false
      savingScoreMessage.value = null
      nickname.value = ''

      console.log('[GameLogic] Game created:', gameId.value)

      // Load first round
      await fetchCurrentRound()
    } catch (error) {
      console.error('[GameLogic] Failed to create game:', error)
      // Retry after short delay
      setTimeout(() => fetchCurrentRound(), 100)
    } finally {
      isApiFetching.value = false
    }
  }

  /**
   * Fetches current round data
   * Updates place image and round metadata
   */
  async function fetchCurrentRound() {
    console.log('[GameLogic] Fetching current round:', roundNumber.value)
    isApiFetching.value = true

    try {
      const response = await axios.get(`${API_URL}/api/game/${gameId.value}/round`)
      const data = response.data

      // Update round data
      placeId.value = data.placeId
      roundNumber.value = data.roundNumber
      roundEndTimestamp.value = data.ends
      isImageLoaded.value = false

      // Reset round state
      isRoundEnded.value = false
      points.value = 0
      marker.value = null
      markerCorrect.value = null

      // Check if game ended
      if (data.gameEnded) {
        isGameEnded.value = true
      }

      console.log('[GameLogic] Round loaded:', data)
    } catch (error) {
      console.error('[GameLogic] Failed to fetch round:', error)
      // Retry after short delay
      setTimeout(() => fetchCurrentRound(), 100)
    } finally {
      isApiFetching.value = false
    }
  }

  /**
   * Submits player's guess for current round
   * Calculates points and distance from target
   */
  async function submitRound() {
    // Guard clauses
    if (isRoundEnded.value || isApiFetching.value) {
      console.warn('[GameLogic] Cannot submit: round ended or API fetching')
      return
    }

    if (!marker.value) {
      console.warn('[GameLogic] Cannot submit: no marker selected')
      return
    }

    const submitData = {
      x: marker.value.x,
      y: marker.value.y,
    }

    console.log('[GameLogic] Submitting round:', submitData)
    isApiFetching.value = true

    try {
      const response = await axios.post(
        `${API_URL}/api/game/${gameId.value}/round`,
        submitData
      )
      const data = response.data

      // Update round results
      isRoundEnded.value = true
      markerCorrect.value = {
        x: data.placeX,
        y: data.placeY,
      }
      points.value = data.points
      distance.value = data.meterDistance
      time.value = data.time
      totalPoints.value += points.value

      // Check if game ended
      if (data.gameEnded) {
        isGameEnded.value = true
      }

      console.log('[GameLogic] Round submitted:', data)
    } catch (error) {
      console.error('[GameLogic] Failed to submit round:', error)
    } finally {
      isApiFetching.value = false
    }
  }

  /**
   * Saves score to leaderboard with player nickname
   */
  async function saveScore() {
    if (!nickname.value.trim()) {
      savingScoreMessage.value = 'Wpisz swoją nazwę!'
      return
    }

    console.log('[GameLogic] Saving score with nickname:', nickname.value)
    savingScore.value = true

    try {
      const response = await axios.post(
        `${API_URL}/api/game/${gameId.value}/`,
        {
          nickname: nickname.value,
        }
      )
      const data = response.data

      savedScore.value = data.success
      savingScoreMessage.value = data.message

      console.log('[GameLogic] Score saved:', data)
    } catch (error) {
      console.error('[GameLogic] Failed to save score:', error)
      savingScoreMessage.value = 'Błąd przy zapisywaniu wyniku. Spróbuj ponownie.'
      savedScore.value = false
    } finally {
      savingScore.value = false
    }
  }

  // ===========================
  // Event Handlers
  // ===========================

  /**
   * Handle marker selection from map
   */
  function handleMarkerSelected(event) {
    marker.value = event
    console.log('[GameLogic] Marker selected:', event)
  }

  /**
   * Resets to initial state
   */
  function resetGame() {
    gameId.value = null
    roundNumber.value = 1
    isGameEnded.value = false
    totalPoints.value = 0
    marker.value = null
    markerCorrect.value = null
    isImageLoaded.value = false
    nickname.value = ''
    savingScore.value = false
    savedScore.value = false
  }

  // ===========================
  // Computed Properties
  // ===========================

  const isGameStarted = () => gameId.value !== null
  const canSubmitRound = () => marker.value !== null && !isRoundEnded.value
  const progressPercentage = () => (roundNumber.value / TOTAL_ROUNDS) * 100

  // ===========================
  // Exports
  // ===========================

  return {
    // Game State
    gameId,
    roundNumber,
    isGameEnded,
    totalPoints,

    // Round State
    placeId,
    roundEndTimestamp,
    isRoundEnded,
    points,
    distance,
    time,

    // Marker State
    marker,
    markerCorrect,

    // UI State
    isApiFetching,
    isImageLoaded,

    // Score Submission
    nickname,
    savingScore,
    savedScore,
    savingScoreMessage,

    // Functions
    createGame,
    fetchCurrentRound,
    submitRound,
    saveScore,
    handleMarkerSelected,
    resetGame,

    // Computed
    isGameStarted,
    canSubmitRound,
    progressPercentage,

    // Constants
    TOTAL_ROUNDS,
    MAX_ROUNDS_SCORE,
  }
}

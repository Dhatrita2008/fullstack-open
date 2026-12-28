import { useState } from 'react'

const anecdotes = [
  'A small function is easier to test.',
  'A clear name saves a trip to the implementation.',
  'A useful error message explains what failed.',
  'A good example makes an abstract idea concrete.',
  'A focused test tells you which behavior changed.',
  'A code review can reveal an overlooked assumption.',
  'A simple interface leaves room for change.',
  'A reproducible bug is easier to investigate.',
]

const App = () => {
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(() => anecdotes.map(() => 0))
  const next = () => setSelected(Math.floor(Math.random() * anecdotes.length))
  const vote = () => setVotes(previous =>
    previous.map((count, index) => index === selected ? count + 1 : count)
  )
  const mostVoted = votes.indexOf(Math.max(...votes))

  return (
    <div>
      <h1>Anecdote of the day</h1>
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>
      <button onClick={vote}>vote</button>
      <button onClick={next}>next anecdote</button>
      <h2>Anecdote with most votes</h2>
      {votes[mostVoted] === 0 ? <p>No votes yet</p> : (
        <>
          <p>{anecdotes[mostVoted]}</p>
          <p>has {votes[mostVoted]} votes</p>
        </>
      )}
    </div>
  )
}

export default App

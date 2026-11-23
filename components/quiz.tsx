'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Compass, Lightbulb, RotateCcw, Sparkles, X } from 'lucide-react'

type Question = { category: string; prompt: string; options: string[]; answer: number; explanation: string }

const questions: Question[] = [
  { category: 'A LITTLE NATURE', prompt: 'Which plant is known to turn toward the sun as it grows?', options: ['Lavender', 'Sunflower', 'Fern', 'Jasmine'], answer: 1, explanation: 'Young sunflowers track the sun across the sky in a movement called heliotropism.' },
  { category: 'A LITTLE SPACE', prompt: 'Which planet has the most moons in our solar system?', options: ['Jupiter', 'Neptune', 'Saturn', 'Mars'], answer: 2, explanation: 'Saturn has the most confirmed moons, with more discovered as astronomers keep looking.' },
  { category: 'A LITTLE ART', prompt: 'What do you get when you mix blue and yellow paint?', options: ['Orange', 'Purple', 'Green', 'Pink'], answer: 2, explanation: 'Blue and yellow are primary colors that mix together to make green.' },
  { category: 'A LITTLE ANIMAL', prompt: 'What is a group of flamingos called?', options: ['A flamboyance', 'A parade', 'A bouquet', 'A daydream'], answer: 0, explanation: 'A group of flamingos is delightfully called a flamboyance.' },
  { category: 'A LITTLE OCEAN', prompt: 'Which sea creature has three hearts?', options: ['Sea turtle', 'Octopus', 'Seahorse', 'Dolphin'], answer: 1, explanation: 'An octopus has two hearts to pump blood to its gills and one for the rest of its body.' },
  { category: 'A LITTLE FOOD', prompt: 'Which of these is actually a berry?', options: ['Strawberry', 'Raspberry', 'Blackberry', 'Banana'], answer: 3, explanation: 'Botanically speaking, bananas are berries. Strawberries, surprisingly, are not.' },
]

const outcomes = [
  { minimum: 0, title: 'Curious by nature.', note: 'Every answer is a little doorway to something new. Keep wandering, keep wondering — the fun is in finding out.', icon: Sparkles },
  { minimum: 3, title: 'A bright little spark.', note: 'You know a thing or two, and your curiosity fills in the rest. There is always another lovely fact around the corner.', icon: Lightbulb },
  { minimum: 5, title: 'Wonderfully well-read.', note: 'Your mind is a happy home for all sorts of curious things. You noticed more than most — what a lovely way to see the world.', icon: Compass },
]

export default function Quiz() {
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(questions.length).fill(null))

  const question = questions[currentQuestion]
  const score = answers.reduce<number>((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0)
  const result = [...outcomes].reverse().find((outcome) => score >= outcome.minimum) ?? outcomes[0]
  const ResultIcon = result.icon

  const beginQuiz = () => {
    setCurrentQuestion(0)
    setSelected(null)
    setRevealed(false)
    setAnswers(Array(questions.length).fill(null))
    setFinished(false)
    setStarted(true)
  }

  const checkAnswer = () => {
    if (selected === null || revealed) return
    setAnswers((current) => current.map((answer, index) => index === currentQuestion ? selected : answer))
    setRevealed(true)
  }

  const advance = () => {
    if (currentQuestion === questions.length - 1) {
      setFinished(true)
      return
    }
    const nextIndex = currentQuestion + 1
    setCurrentQuestion(nextIndex)
    setSelected(answers[nextIndex])
    setRevealed(answers[nextIndex] !== null)
  }

  const goBack = () => {
    if (currentQuestion === 0) {
      setStarted(false)
      setSelected(null)
      setRevealed(false)
      setAnswers(Array(questions.length).fill(null))
      return
    }
    const previousIndex = currentQuestion - 1
    setCurrentQuestion(previousIndex)
    setSelected(answers[previousIndex])
    setRevealed(answers[previousIndex] !== null)
  }

  return (
    <main className="quiz-page">
      <div className="quiz-announcement"><Sparkles aria-hidden="true" size={14} /><span>A little quiz for your curious side</span></div>
      <header className="quiz-header">
        <a className="quiz-brand" href="#home" aria-label="Little Wonders home">little<span>wonders</span><i>.</i></a>
        <span className="header-note">A moment to wonder</span>
      </header>

      <section className="quiz-layout" id="home">
        <div className="quiz-aside">
          <span className="aside-kicker"><span /> MADE FOR CURIOUS MINDS</span>
          <h1>A little<br />more <em>wonder.</em></h1>
          <p>Six small questions about the big, beautiful world around us. Take a breath, trust your curiosity, and see what you know.</p>
          <div className="aside-illustration" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="sun-disc"><Sparkles size={34} strokeWidth={1.2} /></div>
            <span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" />
            <span className="illustration-caption">there&apos;s always<br />something new</span>
          </div>
          <div className="quiz-details"><span><b>06</b> questions</span><span className="detail-divider" /><span><b>02</b> minutes</span><span className="detail-divider" /><span><b>01</b> curious you</span></div>
        </div>

        <div className="quiz-card" aria-live="polite">
          {!started ? (
            <div className="welcome-screen">
              <div className="card-topline"><span className="tiny-sparkle"><Sparkles size={17} /></span><span>YOUR MOMENT OF WONDER</span></div>
              <div className="welcome-content"><span className="welcome-number">No. 01 <span>— The everyday wonder quiz</span></span><h2>Ready to see<br />what you <em>know?</em></h2><p>No timers, no pressure, and definitely no trick questions. Just a few fun facts waiting to be found.</p><button className="quiz-primary" onClick={beginQuiz}>Let&apos;s find out <ArrowRight size={16} /></button><div className="welcome-foot"><span><span className="mini-dot" /> Instant results</span><span>Just for fun, always</span></div></div>
            </div>
          ) : finished ? (
            <div className="result-screen">
              <div className="result-orb"><ResultIcon size={31} strokeWidth={1.5} /></div><span className="result-kicker">THAT WAS A LOVELY LITTLE THINK</span><h2>{result.title}</h2><p className="result-copy">{result.note}</p>
              <div className="score-box"><div><span className="score-label">YOUR LITTLE SCORE</span><strong>{score}<span> / {questions.length}</span></strong></div><div className="score-seal"><span>{Math.round((score / questions.length) * 100)}<small>%</small></span><i>right</i></div></div>
              <div className="result-rule"><span /><Sparkles size={13} /><span /></div><button className="quiz-primary" onClick={beginQuiz}>Have another go <RotateCcw size={15} /></button><p className="result-signoff">Thanks for spending a little time with us.</p>
            </div>
          ) : (
            <div className="question-screen">
              <div className="question-topline"><button className="back-button" onClick={goBack} aria-label={currentQuestion === 0 ? 'Back to welcome' : 'Previous question'}><ArrowLeft size={15} /></button><span>THE EVERYDAY WONDER QUIZ</span><span className="question-count">{String(currentQuestion + 1).padStart(2, '0')} <i>/</i> {String(questions.length).padStart(2, '0')}</span></div>
              <div className="progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={currentQuestion + 1}><span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} /></div>
              <div className="question-content"><span className="question-category"><span />{question.category}</span><h2>{question.prompt}</h2><div className="answer-list" role="radiogroup" aria-label="Choose an answer">{question.options.map((option, index) => {
                const isSelected = selected === index
                const isCorrect = revealed && index === question.answer
                const isWrong = revealed && isSelected && index !== question.answer
                return <button key={option} role="radio" aria-checked={isSelected} disabled={revealed} className={`answer-option${isSelected ? ' selected' : ''}${isCorrect ? ' correct' : ''}${isWrong ? ' incorrect' : ''}`} onClick={() => setSelected(index)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span className="answer-text">{option}</span><span className="answer-indicator">{isCorrect ? <Check size={16} /> : isWrong ? <X size={16} /> : isSelected ? <span /> : null}</span></button>
              })}</div>
              {revealed && <div className={`answer-feedback ${selected === question.answer ? 'feedback-correct' : 'feedback-incorrect'}`} role="status"><span className="feedback-mark">{selected === question.answer ? <Check size={13} /> : <Lightbulb size={13} />}</span><span><strong>{selected === question.answer ? "That's right!" : `Not quite — it was ${question.options[question.answer]}.`}</strong> {question.explanation}</span></div>}
              <div className="question-actions">{revealed ? <button className="quiz-primary" onClick={advance}>{currentQuestion === questions.length - 1 ? 'See my little score' : 'Next little wonder'} <ArrowRight size={16} /></button> : <button className="quiz-primary" onClick={checkAnswer} disabled={selected === null}>Check my answer <ArrowRight size={16} /></button>}<span>{revealed ? `${score} ${score === 1 ? 'answer' : 'answers'} right so far` : 'Take your best guess'}</span></div>
              </div>
            </div>
          )}
        </div>
      </section>
      <footer className="quiz-footer"><span>little wonders<i>.</i></span><span>Made for a curious moment <span className="footer-sparkle">✳</span></span><span>THERE IS ALWAYS MORE TO DISCOVER</span></footer>
    </main>
  )
}

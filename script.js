const API = "http://localhost:3000";

// Ask AI
async function askAI() {
  const question = document.getElementById("question").value;

  const res = await fetch(`${API}/ask`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ question })
  });

  const data = await res.json();
  document.getElementById("answer").innerText = data.answer;
}

// Add flashcard
async function addFlashcard() {
  const front = document.getElementById("front").value;
  const back = document.getElementById("back").value;

  await fetch(`${API}/flashcards`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ front, back })
  });

  loadFlashcards();
}

// Load flashcards
async function loadFlashcards() {
  const res = await fetch(`${API}/flashcards`);
  const data = await res.json();

  const list = document.getElementById("flashcardList");
  list.innerHTML = "";

  data.forEach(card => {
    const li = document.createElement("li");
    li.innerText = `${card.front} - ${card.back}`;
    list.appendChild(li);
  });
}

// Generate quiz
async function generateQuiz() {
  const topic = document.getElementById("topic").value;

  const res = await fetch(`${API}/quiz`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ topic })
  });

  const data = await res.json();

  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = "";

  data.questions.forEach(q => {
    const p = document.createElement("p");
    p.innerText = q.q;
    quizDiv.appendChild(p);
  });
}

// Load flashcards on start
loadFlashcards();
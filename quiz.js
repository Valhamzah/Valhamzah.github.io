// Pertanyaan Quiz
const questions = [
    {
        question: "1.Apa kepanjangan dari HTML?",
        options: [
            "a.Hyper Trainer Marking Language",
            "b.Hyper Text Markup Language",
            "c.Hyper Text Markdown Link",
            "d.Hyperlinks Text Marking Language"
        ],
        answer: 1
    },
    {
        question: "2.CSS digunakan untuk?",
        options: [
            "a.Mengatur tampilan website",
            "b.Mengolah data server",
            "c.Membuat database",
            "d.Menjalankan perintah terminal"
        ],
        answer: 0
    },
    {
        question: "3.JavaScript berjalan di?",
        options: ["a.Browser", "b.Monitor", "c.Photoshop", "d.Word"],
        answer: 0
    },
    {
        question: "4.Apa fungsi tag <head> ?",
        options: [
            "a.Menampung struktur website",
            "b.Menampung metadata & link CSS",
            "c.Menampilkan judul di halaman",
            "d.Untuk menambahkan gambar"
        ],
        answer: 1
    },
    {
        question: "5.Tag HTML mana yang digunakan untuk membuat paragraf?",
        options: ["a.<p>", "b.<par>", "c.<text>", "d.<pg>"],
        answer: 0
    },
    {
        question: "6.CSS eksternal dihubungkan ke HTML menggunakan tag apa?",
        options: ["a.<style>", "b.<css>", "c.<link>", "d.<script>"],
        answer: 2
    },
    {
        question: "7.Manakah contoh selector CSS yang benar?",
        options: [
            "a.#judul",
            "b..container;",
            "c.p { color }",
            "d.<selector>"
        ],
        answer: 0
    },
    {
        question: "8.Fungsi 'document.getElementById()' dalam JavaScript adalah?",
        options: [
            "a.Menghapus elemen HTML",
            "b.Mengambil elemen berdasarkan ID",
            "c.Membuat database ID",
            "d.Mengganti semua ID otomatis"
        ],
        answer: 1
    },
    {
        question: "9.Apa kegunaan tag <form> dalam HTML?",
        options: [
            "a.Menambahkan tabel",
            "b.Mengirim atau menerima input pengguna",
            "c.Menampilkan gambar",
            "d.Memuat file video"
        ],
        answer: 1
    },
    {
        question: "10.Properti CSS mana yang digunakan untuk mengubah warna teks?",
        options: ["a.background-color", "b.text-style", "c.font-color", "d.color"],
        answer: 3
    }
];

let index = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionBox = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const questionBox = document.getElementById("question-box");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");

// Tampilkan soal
function loadQuestion() {
    nextBtn.disabled = true;
    optionBox.innerHTML = "";

    let q = questions[index];
    questionText.innerText = q.question;

    q.options.forEach((opt, i) => {
        let div = document.createElement("div");
        div.classList.add("option");
        div.innerText = opt;

        div.addEventListener("click", () => selectOption(div, i));

        optionBox.appendChild(div);
    });
}

// Ketika memilih jawaban
function selectOption(div, chosenIndex) {
    const q = questions[index];

    let options = document.querySelectorAll(".option");
    options.forEach(opt => opt.style.pointerEvents = "none");

    if (chosenIndex === q.answer) {
        div.classList.add("correct");
        score++;
    } else {
        div.classList.add("wrong");
        options[q.answer].classList.add("correct");
    }

    nextBtn.disabled = false;
}

// Tombol next
nextBtn.addEventListener("click", () => {
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Tampilkan hasil
function showResult() {
    questionBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreText.innerText = `Skor kamu: ${score} dari ${questions.length}`;
}

// Mulai pertama kali
loadQuestion();

tsParticles.load("tsparticles", {
  background: { color: "black" },
  particles: {
    number: { value: 80 },
    color: { value: "#FFD700" },
    shape: { type: "circle" },
    opacity: { value: 0.8 },
    size: { value: 3 },
    links: {
      enable: true,
      color: "#FFD700",
      distance: 150,
      opacity: 0.5,
      width: 1
    },
    move: { enable: true, speed: 2 }
  },
  interactivity: {
    events: { onHover: { enable: true, mode: "repulse" } },
    modes: { repulse: { distance: 120 } }
  }
});
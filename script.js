const PETS_PER_REWARD = 10;

// Put your files in the same folder as index.html.
// Add or remove rewards here.
const rewards = [
  { type: "image", src: "figure1.png", title: "We have seen you arriving ... " },
  { type: "image", src: "figure2.png", title: "We have seen you moving the first steps  ... " },
  { type: "image", src: "figure3.png", title: "We have seen you growing ... " },
  { type: "song", src: "lico_song.mp3", title: "and even if you are very very annoying ... we will miss you, Lico Lico!" }
];

const capibaraButton = document.getElementById("capibaraButton");
const petCountEl = document.getElementById("petCount");
const targetCountEl = document.getElementById("targetCount");
const resetButton = document.getElementById("resetButton");

const modal = document.getElementById("modal");
const closeModalButton = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const rewardImage = document.getElementById("rewardImage");
const songBox = document.getElementById("songBox");
const rewardAudio = document.getElementById("rewardAudio");
const audioSource = document.getElementById("audioSource");

let petCount = Number(localStorage.getItem("petCount")) || 0;
let rewardIndex = Number(localStorage.getItem("rewardIndex")) || 0;

targetCountEl.textContent = PETS_PER_REWARD;
updateCounter();

capibaraButton.addEventListener("click", () => {
  petCount += 1;

  capibaraButton.classList.remove("pet-bounce");
  void capibaraButton.offsetWidth;
  capibaraButton.classList.add("pet-bounce");

  if (petCount >= PETS_PER_REWARD) {
    petCount = 0;
    showReward(rewards[rewardIndex]);

    rewardIndex += 1;

    // After the song, start again from figure1.
    if (rewardIndex >= rewards.length) {
      rewardIndex = 0;
    }
  }

  saveProgress();
  updateCounter();
});

closeModalButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

resetButton.addEventListener("click", () => {
  petCount = 0;
  rewardIndex = 0;
  saveProgress();
  updateCounter();
  closeModal();
});

function showReward(reward) {
  modalTitle.textContent = reward.title;

  rewardImage.classList.add("hidden");
  songBox.classList.add("hidden");
  rewardAudio.pause();
  rewardAudio.currentTime = 0;

  if (reward.type === "image") {
    rewardImage.src = reward.src;
    rewardImage.alt = reward.title;
    rewardImage.classList.remove("hidden");
  }

  if (reward.type === "song") {
    audioSource.src = reward.src;
    rewardAudio.load();
    songBox.classList.remove("hidden");

    // This usually works because it happens after a user click/tap.
    // If the browser blocks autoplay, the user can press play.
    rewardAudio.play().catch(() => {});
  }

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  rewardAudio.pause();
  rewardAudio.currentTime = 0;
}

function updateCounter() {
  petCountEl.textContent = petCount;
}

function saveProgress() {
  localStorage.setItem("petCount", String(petCount));
  localStorage.setItem("rewardIndex", String(rewardIndex));
}
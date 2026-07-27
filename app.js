const essentials = ["Food", "Movement", "No nicotine", "Sleep", "Body weight", "Blood fats", "Blood sugar", "Blood pressure"];

document.querySelectorAll('.essential-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.essential-card').forEach((item) => item.classList.remove('selected'));
    card.classList.add('selected');
    document.querySelector('#modelTitle').textContent = card.dataset.name;
    document.querySelector('#modelDetail').textContent = card.dataset.detail;
  });
});

document.querySelector('#ideaChoices').addEventListener('change', (event) => {
  const feedback = document.querySelector('#ideaFeedback');
  feedback.textContent = event.target.value === 'all'
    ? 'Yes. The framework brings together connected health behaviors and health factors.'
    : 'Look again at the connected-gear picture. It shows more than one part of health.';
});

const areaChoices = document.querySelector('#areaChoices');
essentials.forEach((area) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chip';
  button.textContent = area;
  button.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((chip) => chip.classList.remove('selected'));
    button.classList.add('selected');
  });
  areaChoices.appendChild(button);
});

document.querySelector('#makePlan').addEventListener('click', () => {
  const selected = document.querySelector('.chip.selected');
  const plan = document.querySelector('#planText').value.trim();
  const supports = [...document.querySelectorAll('input[name="support"]:checked')].map((input) => input.value);
  document.querySelector('#choiceArea').textContent = selected ? `My focus: ${selected.textContent}` : 'My focus: one possible area';
  document.querySelector('#choicePlan').textContent = plan || 'I will choose one small step that feels possible for me.';
  document.querySelector('#choiceSupport').textContent = supports.length ? `What may help: ${supports.join(', ')}.` : 'Think about who or what could help make this step easier.';
  const card = document.querySelector('#choiceCard');
  card.classList.remove('hidden');
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.querySelector('#printCard').addEventListener('click', () => window.print());
document.querySelector('#guideButton').addEventListener('click', (event) => {
  const guide = document.querySelector('#facilitatorGuide');
  const isHidden = guide.classList.toggle('hidden');
  event.currentTarget.setAttribute('aria-pressed', String(!isHidden));
  event.currentTarget.textContent = isHidden ? 'Facilitator guide' : 'Hide facilitator guide';
  if (!isHidden) guide.scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('#languageButton').addEventListener('click', (event) => {
  document.body.classList.toggle('simple-mode');
  const pressed = document.body.classList.contains('simple-mode');
  event.currentTarget.setAttribute('aria-pressed', String(pressed));
  event.currentTarget.textContent = pressed ? 'Standard words' : 'Simple words';
  document.querySelector('#modelDetail').textContent = pressed ? 'This is one part of heart health.' : document.querySelector('.essential-card.selected').dataset.detail;
});

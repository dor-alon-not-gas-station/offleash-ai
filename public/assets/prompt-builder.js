// The free prompt builder on the homepage. Everything runs in the browser.
(() => {
  const goals = {
    recall: ['Come when called, first time, with distractions around.', 'My dog ignores me or takes a long time to come when called.'],
    leash: ['Walk with a loose leash.', 'My dog pulls on the leash.'],
    jumping: ['Greet people with four paws on the floor.', 'My dog jumps on people.'],
    barking: ['Stay calm when someone is at the door.', 'My dog barks when someone is at the door.'],
    puppy: ['Learn puppy basics: name, potty routine, gentle handling and sit.', 'I have a new puppy and I’m starting from scratch.'],
    stay: ['Stay until I say so.', 'My dog gets up before I release them.'],
  };
  // These need a person, so they get directions instead of a prompt.
  const vet = {
    aggression: 'Growling, snapping and biting',
    fear: 'Panic and strong fear',
  };

  const form = document.querySelector('[data-prompt-form]');
  const result = document.querySelector('[data-prompt-result]');
  const output = document.querySelector('[data-prompt]');
  const status = document.querySelector('[data-prompt-status]');
  const vetBox = document.querySelector('[data-prompt-vet]');
  const links = document.querySelectorAll('[data-prompt-open]');
  const defaultStatus = status.textContent;

  function write() {
    const data = Object.fromEntries(new FormData(form));
    const problem = vet[data.goal];
    result.hidden = Boolean(problem);
    vetBox.innerHTML = problem
      ? `<strong>Skip the AI for this one.</strong> ${problem} can come from pain or illness, so start with your vet. They can refer you to a qualified behavior professional. <a href="/blog/ai-dog-behaviorist/" style="text-decoration:underline;font-weight:600">See who does what</a>.`
      : '';
    if (problem) return;

    const [goal, now] = goals[data.goal];
    const answer = value => value.trim() || 'not sure yet, please ask me';
    output.textContent = `Help me plan training for my dog.

MY DOG
- ${answer(data.dog)}

THE GOAL
- What I want: ${goal}
- What happens now: ${now}
- What happens right before: ${answer(data.before)}
- What I’ve tried: ${answer(data.tried)}
- Time I have: ${data.minutes} minutes a day, split into short sessions

RULES
- Use reward-based training only. No leash corrections, shock, prong or choke collars, and no “alpha” advice.
- Ask me up to five questions before you write the plan. Include health problems and what food or toys my dog loves.
- Then give me one week only. For each session: the setup, the steps, when to reward and when to stop.
- If 8 of 10 tries work, make it a little harder. If fewer than 5 work, make it easier.
- Don’t guess how my dog feels. Ask me what I saw.
- If anything I describe could be pain, fear or aggression, stop and tell me to call a vet or a behavior professional.
- If you aren’t sure, say so.`;
    status.textContent = defaultStatus;
    for (const link of links) link.href = link.dataset.promptOpen + encodeURIComponent(output.textContent);
  }

  // Only the chosen problem and button are counted, never what people type.
  const track = action => window.posthog?.capture?.('prompt_builder_used', { action, goal: form.elements.goal.value });

  form.addEventListener('input', write);
  form.addEventListener('submit', event => event.preventDefault());
  for (const link of links) link.addEventListener('click', () => track(new URL(link.href).hostname));
  document.querySelector('[data-prompt-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.textContent);
      status.textContent = 'Copied. Paste it into any chatbot, then tell it how each session went.';
      track('copy');
    } catch {
      getSelection().selectAllChildren(output);
      status.textContent = 'Couldn’t copy. The prompt is selected, so copy it from the menu or keyboard.';
    }
  });
  write();
})();

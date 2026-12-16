(() => {
  const list = document.getElementById('sql-puzzle');
  let dragged;
  list.addEventListener('dragstart', e => { dragged = e.target.closest('li'); });
  list.addEventListener('dragover', e => e.preventDefault());
  list.addEventListener('drop', e => {
    e.preventDefault();
    const target = e.target.closest('li');
    if (dragged && target && dragged !== target) list.insertBefore(dragged, target);
  });
  const original = [...list.children].map(x => x.dataset.step);
  document.getElementById('shuffle-puzzle').onclick = () => {
    [...list.children].reverse().forEach(x => list.append(x));
    document.getElementById('puzzle-result').textContent = 'Shuffled. Put the query back together.';
  };
  document.getElementById('check-puzzle').onclick = () => {
    const order = [...list.children].map(x => x.dataset.step);
    document.getElementById('puzzle-result').textContent =
      order.join(',') === 'select,from,group,having'
        ? 'Correct. SELECT, FROM, GROUP BY, HAVING.'
        : 'Almost. Think about where rows come from before they are grouped.';
  };
  let hint = 0;
  const hints = [
    'Keep every source row while checking whether its partner exists.',
    'Try LEFT JOIN, then inspect a right-side key for NULL.',
    'The pattern is LEFT JOIN target ON keys WHERE target.id IS NULL.',
  ];
  document.getElementById('next-hint').onclick = () => {
    document.getElementById('hint-result').textContent = hints[Math.min(hint++, hints.length - 1)];
  };
  document.getElementById('check-debug').onclick = () => {
    document.getElementById('debug-result').textContent =
      document.getElementById('debug-answer').value === 'normalize'
        ? 'Yes. Normalize once, then use that same value for the membership check and append.'
        : 'Look at the order of operations. The comparison happens before lowercase conversion.';
  };
  document.getElementById('check-interview').onclick = () => {
    document.getElementById('interview-result').textContent =
      document.getElementById('interview-answer').value === 'replay'
        ? 'Good. The stable key makes replay safe. Verify the write before moving the checkpoint.'
        : 'Consider what could be lost if you skip, or duplicated if you restart everything.';
  };
})();

// Adds a Copy button to every code block
for (const pre of document.querySelectorAll('.prose pre')) {
  const box = document.createElement('div');
  box.className = 'code';
  pre.replaceWith(box);
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Copy';
  b.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.textContent ?? '');
    b.textContent = 'Copied';
    setTimeout(() => (b.textContent = 'Copy'), 1500);
  });
  box.append(pre, b);
}

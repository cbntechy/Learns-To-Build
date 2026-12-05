const user = 'Cbntechy';

async function loadGitHubStats() {
  try {
    const res = await fetch('github-stats.json');
    const data = await res.json();

    document.getElementById('gh-repos').textContent = data.public_repos;
    document.getElementById('gh-contributions').textContent = data.total;

    const graph = document.getElementById('graph');
    graph.innerHTML = '';

    const pad = new Date(data.contributions[0].date).getUTCDay();
    for (let i = 0; i < pad; i++) {
      graph.appendChild(document.createElement('div'));
    }

    data.contributions.forEach((d) => {
      const cell = document.createElement('div');
      cell.className = 'day';
      cell.dataset.level = d.level;

      const date = new Date(d.date).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
      });
      cell.dataset.tip = `${d.count} contribution${d.count === 1 ? '' : 's'} on ${date}`;

      graph.appendChild(cell);
    });

    graph.classList.add('loaded');

    const tooltip = document.getElementById('tooltip');
    graph.addEventListener('mouseover', (e) => {
      if (!e.target.classList.contains('day')) return;
      tooltip.textContent = e.target.dataset.tip;
      tooltip.style.display = 'block';
    });
    graph.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.clientX + 12 + 'px';
      tooltip.style.top = e.clientY - 36 + 'px';
    });
    graph.addEventListener('mouseout', () => {
      tooltip.style.display = 'none';
    });
  } catch (error) {
    console.error('Could not load GitHub stats', error);
  }
}

loadGitHubStats();
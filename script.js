const user = 'Cbntechy';

async function loadContributions() {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
    const data = await res.json();

    document.getElementById('gh-contributions').textContent = data.total.lastYear;

    const graph = document.getElementById('graph');
    graph.innerHTML = '';

    // empty cells so the first day lands on the right weekday
    const pad = new Date(data.contributions[0].date).getUTCDay();
    for (let i = 0; i < pad; i++) {
      graph.appendChild(document.createElement('div'));
    }

    data.contributions.forEach((d) => {
      const cell = document.createElement('div');
      cell.className = 'day';
      cell.dataset.level = d.level;
      cell.title = `${d.count} contributions on ${d.date}`;
      graph.appendChild(cell);
    });
  } catch (error) {
    console.error('Could not load contributions', error);
  }
}

async function loadRepos() {
  try {
    const res = await fetch(`https://api.github.com/users/${user}`);
    const data = await res.json();
    document.getElementById('gh-repos').textContent = data.public_repos;
  } catch (error) {
    console.error('Could not load repos', error);
  }
}

loadContributions();
loadRepos();
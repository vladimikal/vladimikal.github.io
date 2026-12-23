(function () {
  var SUPABASE_URL = 'https://crkuklxaduscyyhmzfob.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_L7RPiEmti3MzxUia_jqz3g_Pm4ROlW8';
  var ID_KEY = 'vote2026-voter';
  var DONE_KEY = 'vote2026-done';
  var CLOSES_AT = new Date('2027-01-16T00:00:00+02:00');

  var root = document.getElementById('vote-widget');
  if (!root) return;

  var T = {
    ru: {
      hint: 'Выберите вариант, и после голоса появятся результаты.',
      ok: 'Голос учтён. Спасибо!',
      already: 'С этого браузера голос уже отдан.',
      closed: 'Голосование закрыто.',
      error: 'Не удалось отправить голос. Попробуйте позже.'
    },
    en: {
      hint: 'Pick an option to see the results.',
      ok: 'Your vote is counted. Thank you!',
      already: 'This browser has already voted.',
      closed: 'Voting is closed.',
      error: 'Could not send your vote. Please try again later.'
    }
  };
  var t = T[root.getAttribute('data-lang')] || T.ru;

  var statusEl = root.querySelector('[data-status]');
  var items = root.querySelectorAll('[data-option]');
  var headers = { apikey: SUPABASE_KEY };
  var closed = Date.now() >= CLOSES_AT.getTime();

  function store(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* хранилище недоступно */ }
  }
  function votedOption() {
    return store(DONE_KEY);
  }
  function setStatus(msg) {
    statusEl.textContent = msg;
  }
  function refreshButtons() {
    var locked = closed || !!votedOption();
    items.forEach(function (li) {
      li.querySelector('button').disabled = locked;
    });
  }
  function showResults() {
    root.classList.add('show-results');
  }

  function render(counts) {
    var total = 0;
    var mine = votedOption();
    Object.keys(counts).forEach(function (id) { total += counts[id]; });
    items.forEach(function (li) {
      var id = li.getAttribute('data-option');
      var n = counts[id] || 0;
      var pct = total ? Math.round(n / total * 100) : 0;
      li.querySelector('.vw-bar > span').style.width = pct + '%';
      li.querySelector('[data-count]').textContent = n + ' (' + pct + '%)';
      li.classList.toggle('mine', id === mine);
    });
  }

  function load() {
    return fetch(SUPABASE_URL + '/rest/v1/vote_counts?select=option_id,votes', { headers: headers })
      .then(function (r) {
        if (!r.ok) throw new Error('counts ' + r.status);
        return r.json();
      })
      .then(function (rows) {
        var counts = {};
        rows.forEach(function (row) { counts[row.option_id] = row.votes; });
        render(counts);
      });
  }

  function reveal() {
    showResults();
    return load().catch(function () { setStatus(t.error); });
  }

  function vote(optionId) {
    var voterId = store(ID_KEY);
    if (!voterId) {
      try {
        voterId = crypto.randomUUID();
        save(ID_KEY, voterId);
      } catch (e) {
        setStatus(t.error);
        return;
      }
    }

    items.forEach(function (li) { li.querySelector('button').disabled = true; });

    fetch(SUPABASE_URL + '/rest/v1/votes', {
      method: 'POST',
      headers: Object.assign({}, headers, {
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      }),
      body: JSON.stringify({ voter_id: voterId, option_id: Number(optionId) })
    })
      .then(function (r) {
        if (r.ok) {
          save(DONE_KEY, optionId);
          setStatus(t.ok);
          return reveal();
        }
        if (r.status === 409) {
          save(DONE_KEY, optionId);
          setStatus(t.already);
          return reveal();
        }
        if (r.status === 401 || r.status === 403) {
          closed = true;
          setStatus(t.closed);
          return reveal();
        }
        setStatus(t.error);
      })
      .catch(function () { setStatus(t.error); })
      .then(refreshButtons);
  }

  items.forEach(function (li) {
    li.querySelector('button').addEventListener('click', function () {
      vote(li.getAttribute('data-option'));
    });
  });

  refreshButtons();

  if (votedOption()) {
    setStatus(t.already);
    reveal();
  } else if (closed) {
    setStatus(t.closed);
    reveal();
  } else {
    setStatus(t.hint);
  }
})();

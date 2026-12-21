(() => {
  'use strict';

  // The encrypted letter is also the password verifier. No plaintext password,
  // password hash, or decrypted letter is shipped in the application source.
  // This raises the cost of inspection; it is not server-side access control.
  const SEALED_LETTER = {"salt":"Js0Uq8k4tO2YTfWBGb3V1A==","iv":"xh8ffqmbYYiGwdu4","iterations":600000,"ciphertext":"JTgqf5u/LW0cJ8lnxZvRlOBBn6Mg9FX10hn4vnxPnkCHc/JSefwDtWHERk0Q1yOT19zjvHOAfMZE0ye8zABKjGi5aZpluInNHL7Wd/TAjE3gqxPiQV3Y2vKBLCsIEClFWX93/5pMSNaoo4yNG6NHcf/SOtw+TwU0Wj0NvSgyOgcnQbJ7qt+KK2/vAzkb+HYvCL45mwex4ECMOpq07sXu3PoAj4Jc+9w+uXPczzizb75zjpDZSAuTQEpNFYNpRJFeXt7orcCm9EuSWHwxtC22HW3AWbSLEGq6VMRr0qq2wIhqhvBmaAZoFZGjS2iMwOQvj3G4JVGpEYyX6pHR5BxKdyCz3xFtQCUb/KWPiZHCGTCb9I4/SGXkUkPVa5/jCvE5GgXfWRJeOVTMDGUhO/36D9+EKQmd3ivErXpSdKPSv43nsZG0eArCtcRoA+riiob9GT9OcVdj3pnt9D47W645lYbGO6xT4bdeDgvDSmOmLxWI16nCLelybdb48shbb6iRFYTC9n+InixVKSbjVWCQbKH2GJ3D+a72xykz4Gj98MGgtjfHBq9f0hcopffrm5GURz6Y80FLrmG0tJlrmovQJw76f380+7QUmdaPvh7FpN7munbbvnKGXH/5MEBebWom6ojBGWjRq8sF33iGyXrEhY6pvgKjt2umicPOJi7qiK6O63QPrBG30wghbpCEGzbmeufstzioVS0PePLQ5DnE63UvJCm+Ps5vO3xbzYijLkXygoav2tQ99RRT6jIIhUM76QnKcKNJ8VUiNW3Dl3NAvbLmfTEXlAwNdnGiJwqqjlR+K6AnlIv2pcWy/pGc4VKaI4T0B3qqjwCgap5q2TpkGqmDyeaIQCzpU18tTN7OkoWxCZ7vkJEqfRldo2vFjPJXc0jl1adeFM1HxdAPiu7uEr5e3lokICOuwdvpYa+v2MAkMVEAjyxNkbFg7HjIPmgOvVGPexEoJ92BhZDGlbvyv+kJWQEkv63vassNi1voCTuijOKGH8ZUbFKPK/xMM/vtnXm0nmH3yCdFsjQKOqRe3ECWE3MApaws4K/YzpAB90v4j4DDkPwL1mtNdXnGI5FaUNd8OfY6VCajeenKFHg35ce8TuuEKJAw6hE/lcy8M+AI7TnjvNqXENzTD5itoppH5iU2jsPdX0mnquMUHy31Jkr7U170brSK8akkCetD1tS9H9ZQ0/z9SInW4qIARfcGBJgEntSK6pp0/jahBscdksYCQlgYKCZJuSIEgG1m+87q7QySt8kQMvlMtKVVnqriqCmeLaerufD5TlVw5LRAAG9+0TcuCUT7UXrYm2sWEq3ki+AoxILcZfYSf40CUtRCNqxxnk2kqhnbDpNGmT4ew9HbhGN8S7nrFR3OgQD+idF0EYQAkxxT3yS0O0HhXxcjjXQY0TQQbs1hFGAaDfxFFhM9dOTWv/GHoGPwzYgVrUFolWLrBgfwxx4cg0UlUXf452V+SwqGhpuJzqOajMrn7P1rBOsfa4cZUcHA3FmW1MahG6gQnY8TNlHMavF5nmiaPt1TFqAuY89uO9Q8SLl1p81Z2VCrFnvLHZ5Zp+Z7FiGp+uuv0OmlnNtMen+5IKo9rjyaWc31p+h/a6qCu4ImXKp+TyvDOecmug0mAym+9h6DKnPzzzTAdrKkQJEB9ZWqQnE1xqH9Z5fb957yO6B0wIvUk08emN90zDJb2uQ="};
  const UNLOCK_DELAY_MS = 3000;
  const HOME_TITLE = 'Mở khóa để tìm ra sự thật';
  const home = document.querySelector('#home');
  const truth = document.querySelector('#truth');
  const form = document.querySelector('#lock-form');
  const lock = document.querySelector('#lock');
  const digits = [...document.querySelectorAll('.digit')];
  const hints = document.querySelector('#hints');
  const status = document.querySelector('#status');
  const dialog = document.querySelector('#hint-dialog');
  let phase = 'locked';
  let generation = 0;
  let redirectTimer;
  let countdownTimer;
  let hintTrigger;
  let hintCloseTimer;

  // Anchor real HTML threads to the pins, including in the mobile collage.
  const threadLayer = hints.querySelector('.evidence-threads');
  function positionThreads() {
    if (home.hidden || hints.hidden) return;
    const origin = threadLayer.getBoundingClientRect();
    const points = new Map([...hints.querySelectorAll('[data-thread-point]')].map((pin) => {
      const rect = pin.getBoundingClientRect();
      return [pin.dataset.threadPoint, {
        x: rect.left + rect.width / 2 - origin.left,
        y: rect.top + rect.height / 2 - origin.top,
      }];
    }));
    threadLayer.querySelectorAll('.evidence-thread').forEach((thread) => {
      const from = points.get(thread.dataset.from);
      const to = points.get(thread.dataset.to);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      Object.assign(thread.style, {
        left: `${from.x}px`,
        top: `${from.y}px`,
        width: `${Math.hypot(dx, dy)}px`,
        transform: `rotate(${Math.atan2(dy, dx)}rad)`,
      });
    });
  }
  const threadObserver = new ResizeObserver(positionThreads);
  threadObserver.observe(hints);
  hints.querySelectorAll('button').forEach((button) => threadObserver.observe(button));
  document.fonts.ready.then(positionThreads);

  const hintContent = {
    a: {
      title: 'GỢI Ý A',
      body: '<p class="centered">Để tìm được 2 số đầu tiên (từ trái qua), hãy viết chương trình in ra vị trí của từng số trên hàng ngang của Tờ thông điệp mật mã.</p><p class="centered">Sau đó tính tổng giá trị của các vị trí đó.</p>',
    },
    b: {
      title: 'GỢI Ý B',
      body: '<p>Hãy viết chương trình tính tổng vị trí xuất hiện đầu tiên của các phần tử trong danh sách khi thực hiện duyệt trong mảng.</p><div class="cipher"><div>["thu", "frame", "nhớ", "ngoài kia", "Bão", "kỉ", "một"]</div><div>"Mùa thu Hà Nội, làm tôi nhớ tới một kỉ niệm buồn. Nhớ cái ngày tôi mất em, đó là một buổi chiều mà không còn cánh phượng nào bây trong gió"</div></div>',
    },
  };

  function decodeBase64(value) {
    return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
  }

  async function decryptLetter(candidate) {
    const material = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(candidate), 'PBKDF2', false, ['deriveKey'],
    );
    const key = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: decodeBase64(SEALED_LETTER.salt),
        iterations: SEALED_LETTER.iterations,
        hash: 'SHA-256',
      },
      material, { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
    );
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: decodeBase64(SEALED_LETTER.iv) },
      key, decodeBase64(SEALED_LETTER.ciphertext),
    );
    return new TextDecoder().decode(plaintext);
  }

  function resetToHome({ focus = false } = {}) {
    generation += 1;
    clearTimeout(redirectTimer);
    clearInterval(countdownTimer);
    phase = 'locked';
    form.reset();
    form.removeAttribute('aria-busy');
    digits.forEach((input) => { input.readOnly = false; });
    lock.classList.remove('is-unlocked', 'is-invalid');
    hints.hidden = false;
    status.textContent = '';
    truth.replaceChildren();
    truth.hidden = true;
    home.hidden = false;
    document.title = HOME_TITLE;
    if (dialog.open) dialog.close();
    history.replaceState(null, '', location.pathname + location.search);
    if (focus) digits[0].focus();
  }

  function showTruth(letter, attempt) {
    if (attempt !== generation || phase !== 'unlocked') return;
    // Only authenticated, locally encrypted markup is inserted here; user input
    // is never interpolated into HTML.
    truth.innerHTML = letter;
    truth.hidden = false;
    home.hidden = true;
    phase = 'reading';
    history.pushState(null, '', '#TheTruthPage');
    const letterTitle = truth.querySelector('h1');
    document.title = letterTitle.textContent;
    letterTitle.tabIndex = -1;
    letterTitle.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function closeHintWithAnimation() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    dialog.classList.add('is-closing');
    clearTimeout(hintCloseTimer);
    hintCloseTimer = setTimeout(() => {
      dialog.close();
      dialog.classList.remove('is-closing', 'is-opening');
    }, 220);
  }

  async function tryUnlock(event) {
    event.preventDefault();
    if (phase !== 'locked') return;
    const candidate = digits.map((input) => input.value).join('');
    if (!/^[0-9]{4}$/.test(candidate)) {
      status.textContent = 'Hãy nhập đủ 4 chữ số để mở khóa.';
      digits.find((input) => !input.value)?.focus();
      return;
    }
    if (!globalThis.crypto?.subtle) {
      status.textContent = 'Hãy mở website bằng localhost hoặc HTTPS để sử dụng ổ khóa.';
      return;
    }

    phase = 'checking';
    const attempt = generation;
    form.setAttribute('aria-busy', 'true');
    digits.forEach((input) => { input.readOnly = true; });
    status.textContent = 'Đang kiểm tra…';
    let letter;
    try {
      letter = await decryptLetter(candidate);
    } catch {
      if (attempt !== generation) return;
      phase = 'locked';
      form.removeAttribute('aria-busy');
      digits.forEach((input) => { input.readOnly = false; input.value = ''; });
      status.textContent = 'Mật khẩu chưa đúng. Hãy xem gợi ý và thử lại.';
      lock.classList.remove('is-invalid');
      void lock.offsetWidth;
      lock.classList.add('is-invalid');
      digits[0].focus();
      return;
    }
    if (attempt !== generation) return;
    phase = 'unlocked';
    form.removeAttribute('aria-busy');
    lock.classList.add('is-unlocked');
    hints.hidden = true;
    if (dialog.open) dialog.close();
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      for (const digit of digits) {
        if (attempt !== generation) return;
        await digit.animate([
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(-18px) scale(1.12)', offset: 0.45 },
          { transform: 'translateY(0) scale(1)' },
        ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
      }
    }
    if (attempt !== generation) return;

    const deadline = Date.now() + UNLOCK_DELAY_MS;
    const updateCountdown = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      status.textContent = `Đã mở khóa! Sự thật sẽ xuất hiện sau ${remaining} giây…`;
      if (remaining === 0) {
        clearInterval(countdownTimer);
        showTruth(letter, attempt);
      }
    };
    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 100);
  }

  digits.forEach((input, index) => {
    input.addEventListener('focus', () => input.select());
    input.addEventListener('input', () => {
      if (phase !== 'locked') return;
      input.value = input.value.replace(/[^0-9]/g, '').slice(-1);
      status.textContent = '';
      lock.classList.remove('is-invalid');
      if (input.value && index < digits.length - 1) digits[index + 1].focus();
      if (digits.every((digit) => /^[0-9]$/.test(digit.value))) form.requestSubmit();
    });
    input.addEventListener('keydown', (event) => {
      if (phase !== 'locked') return;
      if (event.key === 'Backspace' && !input.value && index > 0) {
        event.preventDefault();
        digits[index - 1].value = '';
        digits[index - 1].focus();
      }
      if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault();
        digits[index - 1].focus();
      }
      if (event.key === 'ArrowRight' && index < digits.length - 1) {
        event.preventDefault();
        digits[index + 1].focus();
      }
    });
    input.addEventListener('paste', (event) => {
      event.preventDefault();
      if (phase !== 'locked') return;
      const pasted = event.clipboardData.getData('text').trim();
      if (!/^[0-9]+$/.test(pasted)) {
        status.textContent = 'Chỉ nhập hoặc dán các chữ số từ 0 đến 9.';
        return;
      }
      const start = pasted.length === digits.length ? 0 : index;
      [...pasted.slice(0, digits.length - start)].forEach((value, offset) => {
        digits[start + offset].value = value;
      });
      digits[Math.min(start + pasted.length, digits.length - 1)].focus();
      if (digits.every((digit) => /^[0-9]$/.test(digit.value))) form.requestSubmit();
    });
  });

  form.addEventListener('submit', tryUnlock);
  hints.addEventListener('click', (event) => {
    const button = event.target.closest('[data-hint]');
    if (!button || phase === 'unlocked' || phase === 'reading') return;
    hintTrigger = button;
    const hint = hintContent[button.dataset.hint];
    document.querySelector('#hint-title').textContent = hint.title;
    document.querySelector('#hint-description').innerHTML = hint.body;
    clearTimeout(hintCloseTimer);
    dialog.classList.remove('is-closing');
    dialog.classList.add('is-opening');
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.remove('is-opening'));
  });
  document.querySelector('#close-hint').addEventListener('click', closeHintWithAnimation);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeHintWithAnimation();
  });
  dialog.addEventListener('close', () => {
    if (!hints.hidden && !home.hidden) hintTrigger?.focus();
  });
  // Never persist authorization in storage, cookies, the URL, or history state.
  window.addEventListener('popstate', () => resetToHome());
  window.addEventListener('hashchange', () => resetToHome());
  window.addEventListener('pagehide', () => resetToHome());
  window.addEventListener('pageshow', (event) => { if (event.persisted) resetToHome(); });
  resetToHome();
})();

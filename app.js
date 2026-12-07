(() => {
  'use strict';

  // The encrypted letter is also the password verifier. No plaintext password,
  // password hash, or decrypted letter is shipped in the application source.
  // This raises the cost of inspection; it is not server-side access control.
  const SEALED_LETTER = {"salt":"+z7eGm9RH9+bA/dAxnRIUw==","iv":"KSLF1dY2DjARTMVg","iterations":600000,"ciphertext":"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"};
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
  let hintTrigger;

  const hintContent = {
    a: {
      title: 'GỢI Ý A',
      body: '<p class="centered">Để tìm được 2 số đầu tiên (từ trái qua), hãy viết chương trình in ra vị trí của từng số trên hàng ngang của Tờ thông điệp mật mã.</p><p class="centered">Sau đó tính tổng giá trị của các vị trí đó.</p>',
    },
    b: {
      title: 'GỢI Ý B',
      body: '<p>Để tìm được 2 số còn lại, hãy viết chương trình tính tổng của các số nguyên trong xâu sau:</p><p class="cipher">“ 22 x16  2 15    6 3 .   s  05”</p><p class="hint-note">Các phần tử được phân cách bằng khoảng trắng. Chỉ cộng phần tử có toàn bộ kí tự là chữ số.</p>',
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
    document.title = 'Đơn xin nghỉ phép — Đà Lạt 3 ngày 2 đêm';
    window.scrollTo(0, 0);
    truth.querySelector('h1').focus({ preventScroll: true });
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
    status.textContent = 'Đã mở khóa! Sự thật sẽ xuất hiện sau 3 giây…';
    redirectTimer = setTimeout(() => showTruth(letter, attempt), UNLOCK_DELAY_MS);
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
    dialog.showModal();
  });
  document.querySelector('#close-hint').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!hints.hidden && !home.hidden) hintTrigger?.focus();
  });
  truth.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="print"]')) window.print();
    if (event.target.closest('[data-action="relock"]')) {
      resetToHome({ focus: true });
      window.scrollTo(0, 0);
    }
  });
  // Never persist authorization in storage, cookies, the URL, or history state.
  window.addEventListener('popstate', () => resetToHome());
  window.addEventListener('hashchange', () => resetToHome());
  window.addEventListener('pagehide', () => resetToHome());
  window.addEventListener('pageshow', (event) => { if (event.persisted) resetToHome(); });
  resetToHome();
})();

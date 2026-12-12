(() => {
  'use strict';

  // The encrypted letter is also the password verifier. No plaintext password,
  // password hash, or decrypted letter is shipped in the application source.
  // This raises the cost of inspection; it is not server-side access control.
  const SEALED_LETTER = {"salt":"HjaTl7V+ORTWOUqpki8yZg==","iv":"peK6GrRC9rnGSc+N","iterations":600000,"ciphertext":"ZIEMTDNmpssWlwyoMtakBwz+ahgY1yvQANvNarxpo9TKUxltJdbb9lzLf2KP8bbofB3CmZt7zJ/9u3qIRR6hGexA3fveJm+RwOOe42TksSXxM3Resv3XsVMwkuyfAr/MMZ3n16jSDxBM/qMWnx9kR9qCtnxtHJfDN0jQFwfdJzffM6iZpIjwJAFYk3+ZrJIVWZaA1H+iupMKSD9EtCHZcMEFUPndywglwYq8a0VcClOtheg1Xs/nfKHxpQusjZm6U/5hvw2QfcSekdQAGDDJm1K/f3Yzc2sdaFBEnWV2VVBUApD9deTadd09MmbzUtq6EOoykv11cWtUSxJC5kCcgrvf+Fa/hozhZbXMnBy/fshEFdNQk8P/vX7deaZyv52JAYuhg8vQsndJxvV1cuJR/UJNYWb5TeWRDceb7Kq58h4ngk+Rt7BJEXbFlK6v9Xp8K8PGAK4E9dtjX+d1vk/ugPOLBtkYd9tlrt//r7k10hJvINwh7xQugxUPi+tLWO/5mApBn99tePw6rwWbkXYYbpq6WaDz9vsKJ6VquFR5iENos1jKXeJlzCAemZpyuexw0bDcaNvDgryli0WU2qrPB2FobdLKT868vlHbd7vGiP5k+8aCql3qlRmkP+zty7HBbPvqJQ8iI/xnCKjz1rM4sprkNzALh+AxoaBKl0N/xmAPyCjZnQUh2R82n73D0CYNKgXuesJwvYtUVTeseBDBbdLoTOraICI635llggZCe+isKVpgiBECaAsVRZhsl2z/kpIFcw4ZC2CTxjUcSm5IRJHVP2B1sXQFyvn7vViwpAxSAArGXGMOIU1/QiQ/pPS27XoypOw4lotyIEXe1FFV+kHFKEqa3sODGBpu4LmmjdROeuKZfpChDaHwhZNp/8jbJJpuqijcQxtONKRuULU3zXnbYuvVtB5LUagmh2U+nQORmLyreAnwP4wiUH2z59hChguH7qh8S/L1g1AUmXMWxDq+zLZQD8x95kVWokxmvvQ0OlQaoVBk8B5jf2YFXtftxlzPxmjFl+rgxcoKtNHoaY+GIlyrBP6gV/C/KW17phC4AgQe+DuZ8G8Oc/KTYsLAfTvDvf00CWk6rWbPzYuI3m+h/+uCzr/g42G47iHaphX3noT51EYWW5GYuWn8roWqis/7F2213pkOn0sON+6StMsxzwxVphD16DK9EBkBhp1vNaLvTvXG+N3WbzLssrIfa00qwwdJK17nTi1xCEUEJpKR0d7gPtHXxwusEQdNmO1l4eRnEWfAZtTxDGrFQ4GCJ30blQ8oHCzagdwzggtPC+p4tPIxuH1sScQeY9g2sPrVnEhxc72Qeqs8mhlk8upshW8glEVsioBfrkokfMcDDgudPCGzANtiGa06Snq83fcM7fcU0ybw8cUvu89LyVHbbWFAA8UmVu0f+Z33cXTpjPEtHs7iDxdPzKf63DsSn72BTHJFxnWBiZXfLGN1VA7En3AQsxavHnUrOHk0VrlifDg72Eogelm7QZBcTGcJktbwiZLzo6NPFZF5oJ/oNun+GnXl65k81zvFHuhC3IzQu3FoGEboWsh8EvdqFgPls4WIgIXrldDkEcCy+6qaCtQ7GvTZTOwExkX8GCfUpLfgITTRgfepIgZCXEaM9tSORWBg6vKXK7x8vzin3lrYvgXfPsa8lmUoSeoHhjHo9jKefAQWFhNl137i36H1JQ0="};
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
    document.title = truth.querySelector('h1').textContent;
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

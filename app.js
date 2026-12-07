(() => {
  'use strict';

  // The encrypted letter is also the password verifier. No plaintext password,
  // password hash, or decrypted letter is shipped in the application source.
  // This raises the cost of inspection; it is not server-side access control.
  const SEALED_LETTER = {"salt":"jgqquveLsbNj0hdngkRYhQ==","iv":"x2L3/hwwKHR2s5yN","iterations":600000,"ciphertext":"1iQVTw7JSoT55Sd9TfhvwlPhocJj+Xpspt1xctsfTp75tNuLAbzy2wIXOwISNb9BIXFQrgdQ/i+Q/v7YYz4yEvEyvOMKSJjcZZPeiguwmbXLYvWnruDfphnfNZb8IHGBOMtiw8EgDjcwnbjR0EJfziIar464mCDAzYuEo4OqeYfxEEgcL8zDvVYsZdKvz9HN7FvBh1GGUgJftvQYk9VK2wl+vxXWbm0YA8oNbe9GF0RlBqAiBz8iw2ijVWTPSI8dBPCXAIEU8bFhfC/HusU66OtWRA5LNfUIc1f81Me+9B8SwmzwnKunf69H+/YGnptHUWEMD28GCyjeVmMrvkBq5JNKtUxyBq0dH46KcTEvWmd2cJWqkmXULUnMFKIrLWFDUuqOmiZCM8WDZ6KU8HXoUxiKKs4QrTSiG7M+27fqnrxsi5bkORjL3P5OsKo6LI+s/vt6USyMwsVe7Md0ZwRkkJjLz5e+JmGi/sf4zq3NT/B/bv+wPttefJ1Jj9RD8acTmHw/oqpLeZ4w+dBpZGI4dLgHB7m9PlKtRdST1r83gpGxrZkWzUlFBhyl/3lrzM8x6HtVWuAE36B1IuG9UhPw1UZvyWUAquw+VKRfRS8XbQEKU4RfjADrhEbwbdurNvhF4jZojaLD0+v9Y9DBEomG1t+OQwjGKvaxfIbVy4MmzR6WKEWtpADINH+2KzlUhaUxvLa/21/kT4pCHKXuPaOs8CXV+lFBr/oFsRowzmVwresneUvzChVB+JSqbde8wSRqZ058fGmh3MLnOHr7ZYpXsey33czCC/pYycQMDlMcgmIxUR7eSbLB9td1G3bAGahUK9TRuTTnhSH9qjJ9BJMbwpU3yHdKfgFD92WDlek0R5TKzXoH6M99pWV5aMO3+zy+29xPf6fwcgn+4zK7BFn/vdBVdC8qWZu46DvR2dD1bCPBPWKiLFpyy9rAmSxXWx/vI+wUgCzXAklyblBbFGURMLd+fC/PU5mFd6yrZFMUodk7ud9PhSP1uR34BTyMPTBpiUecohg1HEjJhDv3S8NRiRZr2g3FEqfNQYif3H0iGNU3uJzlx4oZfjwFx+CNJAZ+VbIjl2PNJzcySH19TqB6+Lo71jz3reQE0kejsTjl4FiEFKeZe2Txgrn7tmzTBNEpm1/ng7xLP/ix4uN6e2c2yiIxw4FiDjP3zKBp0PXyAxhpUHc9pNsh93yez5QXq/aGBSOW/l0+fj38IB0R9BQANDuHmdHwIryxvV59tVgAzWai5YX5VSgMO9fkg7FS9Pru5aza7E7CIyGDv887MxWPkoExTR/T1sdbevd8a5Dv3/pjukmBO+7LBo+BJoUuHPQO/ygV4D1qw7G3J7E/zLJrisM+Ku/y5xu5rKbhKb2D8BJhIkTwYcTcd24gEfzw0BGN/M7VeEPt8uwZDdTU9JQAZf+8gTbbugsCSNkONSJhe3NT12lihtv+w//Q1jttXvIkm5Ik7RTRUOoy4oUaBck+afPaHbRGIVVrny6b3gcvtJ/rF338W2xsvd6GrJokIDRP7EtXnJrNe+iG7KlQf7eRtANVHraLxmXOo3l4okidoGqI0BBC/MEPLjHo2rKIU0LjUQ9lLZU3HgL7PoB2sFLP5p6WgA=="};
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
    document.title = truth.querySelector('h1').textContent;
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
  // Never persist authorization in storage, cookies, the URL, or history state.
  window.addEventListener('popstate', () => resetToHome());
  window.addEventListener('hashchange', () => resetToHome());
  window.addEventListener('pagehide', () => resetToHome());
  window.addEventListener('pageshow', (event) => { if (event.persisted) resetToHome(); });
  resetToHome();
})();

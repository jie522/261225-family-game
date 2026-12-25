// 免登入連線：用「小島密碼」進入同一座島，資料存在 Firebase Realtime Database。
// 提供與 claude.use('db') / claude.use('room') 相同的介面，所以 index.html 不必分兩個版本。
(() => {
  const cfg = window.MEOW?.firebase;
  if (!cfg || window.claude?.use) return;
  const PASS = 'meow.pass', MIN = 6;
  let island = null, opened;
  const ready = new Promise(r => opened = r);
  const clean = s => s.normalize('NFKC').trim().toLowerCase();
  const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('meow:' + clean(s))))]
    .map(b => b.toString(16).padStart(2, '0')).join('');

  const fb = firebase.initializeApp(cfg).database();

  // 遊戲會先等這一步完成，才讀取小島資料
  window.meowGate = async box => {
    let saved = '';
    try { saved = localStorage.getItem(PASS) || '' } catch {}
    const enter = async pass => {
      const ref = fb.ref('rooms/' + await hash(pass));
      const late = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 12000));
      return { ref, exists: (await Promise.race([ref.child('meta').get(), late])).exists() };
    };
    const go = (ref, pass) => {
      island = ref;
      try { localStorage.setItem(PASS, pass) } catch {}
      opened();
    };
    if (saved) try { const r = await enter(saved); if (r.exists) return go(r.ref, saved) } catch (e) { console.warn(e) }

    box.hidden = false;
    box.innerHTML = `<h1>喵喵島</h1><p>輸入全家共用的小島密碼。</p>
      <form><label for="pass">小島密碼</label><input id="pass" maxlength="40" autocomplete="off" autocapitalize="off">
      <p id="passMsg" role="status">至少 ${MIN} 個字，不要用別人猜得到的。</p>
      <div class="opts"><button class="main" id="passGo">上島</button><button type="button" id="passNew" hidden>建立新的小島</button></div></form>`;
    const $ = i => box.querySelector('#' + i), msg = t => $('passMsg').textContent = t;
    $('pass').value = saved;
    await new Promise(done => {
      let found = null;
      $('pass').oninput = () => { found = null; $('passNew').hidden = true };
      box.querySelector('form').onsubmit = async e => {
        e.preventDefault();
        const pass = $('pass').value;
        if ([...clean(pass)].length < MIN) return msg(`密碼至少要 ${MIN} 個字。`);
        $('passGo').disabled = true; msg('正在找小島…');
        try {
          const r = await enter(pass);
          if ($('pass').value !== pass) msg('密碼改過了，請再按一次「上島」。');
          else if (r.exists) { go(r.ref, pass); done() }
          else { found = { ref: r.ref, pass }; $('passNew').hidden = false; msg('找不到這座島。如果家人已經建好了，請檢查密碼；第一次玩就建立新的。') }
        } catch (err) { console.warn(err); msg('連不上，請檢查網路後再試一次。') }
        $('passGo').disabled = false;
      };
      $('passNew').onclick = async () => {
        if (!found) return;
        const f = found; $('passNew').disabled = true;
        try { await f.ref.child('meta').set({ made: Date.now() }); go(f.ref, f.pass); done() }
        catch (err) { console.warn(err); msg('建立失敗，請檢查 Firebase 的規則設定。'); $('passNew').disabled = false }
      };
    });
  };
  window.meowLeave = () => { try { localStorage.removeItem(PASS) } catch {} location.reload() };

  const db = {
    doc: path => ({
      set: v => island.child(path).set(v),
      delete: () => island.child(path).remove()
    }),
    collection: name => ({
      onSnapshot(cb, fail) {
        const h = s => { const docs = []; s.forEach(c => { const v = c.val(); docs.push({ id: c.key, data: () => v }) }); cb({ docs }) };
        const ref = island.child(name);
        ref.on('value', h, fail);
        return () => ref.off('value', h);
      }
    })
  };

  // 在線狀態：斷線時由 Firebase 自動清除
  const makeRoom = () => {
    const live = island.child('live'), mine = live.push(), id = mine.key, state = {};
    let online = false, timer = null, last = 0, dirty = false;
    const send = () => { timer = null; dirty = false; last = Date.now(); mine.set({ ...state, t: firebase.database.ServerValue.TIMESTAMP }).catch(console.warn) };
    const queue = () => { dirty = true; if (online && !timer) timer = setTimeout(send, Math.max(0, 120 - Date.now() + last)) };
    fb.ref('.info/connected').on('value', async s => {
      online = s.val() === true;
      if (!online) return;
      await mine.onDisconnect().remove();
      queue();
    });
    return {
      presence(p) {
        for (const k in p) if (p[k] === null || p[k] === undefined) delete state[k]; else state[k] = p[k];
        queue();
        return Promise.resolve();
      },
      onPeers(cb) {
        let before = [];
        live.on('value', s => {
          const peers = [];
          s.forEach(c => { peers.push({ peer: c.key, sameTab: c.key === id, presence: c.val() || {} }) });
          const now = new Set(peers.map(p => p.peer)), left = before.filter(p => !now.has(p.peer));
          before = peers;
          cb({ peers, left });
        }, console.warn);
      }
    };
  };
  let room;
  window.claude = { use: async n => { await ready; return n === 'db' ? db : n === 'room' ? (room ??= makeRoom()) : null } };
})();

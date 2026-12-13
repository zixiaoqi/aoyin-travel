// 保留照片的完整画面，和可换装的角色分开显示。
const stickers = (() => {
  const builtIn = {
    pout:  {src:"assets/cat4.webp", alt:"敖尹对着巧克力努嘴"},
    wings: {src:"assets/pout-wings.jpg", alt:"敖尹闭眼努嘴，身边有一对小翅膀"},
    smile: {src:"assets/cat2.webp", alt:"敖尹笑着扑过来"},
    book:  {src:"assets/cat3.webp", alt:"敖尹认真看书"},
    hello: {src:"assets/cat1.webp", alt:"敖尹乖乖坐好"}
  };
  const custom = [];
  const photos = () => [...Object.values(builtIn), ...custom];
  let current = builtIn.pout, db;
  function nextPhoto(photo) {
    const all = photos();
    return all[(all.indexOf(photo)+1)%all.length];
  }
  const moodKey = "aoyin.tripMood.1:"+location.pathname;
  try {document.body.classList.toggle("hide-trip-mood",localStorage.getItem(moodKey)==="off");} catch {}

  function show(host, mood) {
    // 日常互动和手动切换共用同一份列表。喂食、找信物等剧情保留对应表情。
    display(host, mood==="cycle" ? nextPhoto(current) : builtIn[mood]);
  }
  function display(host, photo) {
    host.replaceChildren();
    host.hidden = true;
    if (!photo) return;
    if (host===$("reaction")) current=photo;
    void host.offsetWidth; // 连续互动也重新播放气泡动画。
    const image = new Image();
    if (photo===builtIn.wings) image.className="wings";
    image.src = photo.src;
    image.alt = photo.alt;
    image.draggable = false;
    host.append(image);
    host.hidden = false;
  }

  // 大图独立存在本浏览器的 IndexedDB，避免占用游戏进度的存储空间。
  function localPhoto(file, id) {
    return {src:URL.createObjectURL(file), alt:file.name, id};
  }
  function restore() {
    return new Promise(resolve => {
      const request = indexedDB.open("aoyin.stickers.1:"+location.pathname,1);
      request.onupgradeneeded = () => request.result.createObjectStore("photos",{autoIncrement:true});
      request.onerror = request.onblocked = () => resolve();
      request.onsuccess = () => {
        const connection = request.result;
        const tx = connection.transaction("photos");
        const cursor = tx.objectStore("photos").openCursor();
        cursor.onsuccess = () => {
          const row = cursor.result;
          if (!row) return;
          custom.push(localPhoto(row.value,row.key));
          row.continue();
        };
        tx.oncomplete = () => {db=connection;resolve();};
        tx.onabort = () => resolve();
      };
    });
  }
  function write(change) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction("photos","readwrite");
      const request = change(tx.objectStore("photos"));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  }

  const ready = restore().catch(()=>{}); // 浏览器限制存储时仍可临时添加。

  function open() {
    const firstVisit=visitHome("moods");
    modal(moodTitle,`
      <img id="stickerPreview" alt="">
      <div class="mood-controls">
        <span id="moodNumber" aria-live="polite"></span>
        <button id="nextMood" disabled>换一张</button>
        <button id="useMood" disabled>${mode==="door"?"看好啦":"就用这张"}</button>
      </div>
      <div id="stickerList" role="group" aria-label="选择心情图片"></div>
      <label class="trip-mood-option"><input id="tripMood" type="checkbox">旅途中在对话和信件里显示心情</label>
      <p id="stickerStatus" role="status"></p>
      <input hidden id="stickerFiles" type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif">
      <div class="mood-files">
        <button class="primary" id="addStickers" disabled>＋ 上传心情图片</button>
        <button id="removeSticker" hidden>移除这张图片</button>
      </div>`);
    const preview = $("stickerPreview"), list = $("stickerList"), status = $("stickerStatus");
    const files = $("stickerFiles"), add = $("addStickers"), remove = $("removeSticker");
    const tripMood = $("tripMood");
    tripMood.checked = !document.body.classList.contains("hide-trip-mood");
    tripMood.onchange = () => {
      document.body.classList.toggle("hide-trip-mood",!tripMood.checked);
      try {localStorage.setItem(moodKey,tripMood.checked?"on":"off");} catch {}
    };
    const next=$("nextMood"), use=$("useMood"), number=$("moodNumber");
    if(firstVisit)next.dataset.tour="next";
    let selected = current;
    function select(photo) {
      selected = photo;
      preview.alt = selected.alt;
      preview.src = selected.src;
      remove.hidden = !custom.includes(selected);
      const all=photos(), index=all.indexOf(photo);
      number.textContent=(index+1)+" / "+all.length;
      list.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed","false");
      const button=list.children[index];
      button.setAttribute("aria-pressed","true");
      if(button.offsetTop<list.scrollTop || button.offsetTop+button.offsetHeight>list.scrollTop+list.clientHeight){
        list.scrollTop=button.offsetTop;
      }
    }
    function choose(photo){
      select(photo);
      delete next.dataset.tour;
    }
    next.onclick=()=>choose(nextPhoto(selected));
    use.onclick=()=>{
      if(mode!=="door")display($("reaction"),selected);
      $("modal").close();
    };
    function draw() {
      list.replaceChildren();
      for (const photo of photos()) {
        const button = document.createElement("button"), thumb = new Image();
        thumb.src = photo.src;
        thumb.alt = photo.alt;
        button.append(thumb);
        button.setAttribute("aria-pressed","false");
        button.onclick = () => choose(photo);
        list.append(button);
      }
      select(selected);
    }
    ready.then(() => {
      draw();
      add.disabled = next.disabled = use.disabled = false;
      status.textContent = db ? "摸头或回应敖尹时，会按顺序轮换这里的所有表情。新图片只保存在当前浏览器。" : "浏览器限制了存储，新表情仅本次打开时可用。";
    });
    add.onclick = () => files.click();
    files.onchange = async () => {
      const batch = [...files.files];
      files.value = "";
      add.disabled = remove.disabled = next.disabled = use.disabled = true;
      let skipped = 0, temporary = 0;
      for (const file of batch) {
        if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) {skipped++;continue;}
        const photo = localPhoto(file);
        const probe = new Image();
        probe.src = photo.src;
        try {await probe.decode();}
        catch {URL.revokeObjectURL(photo.src);skipped++;continue;}
        try {photo.id = await write(store=>store.add(file));}
        catch {temporary++;}
        custom.push(photo);
        selected = photo;
      }
      status.textContent = `已添加 ${batch.length-skipped} 张。`+
        (temporary ? `其中 ${temporary} 张仅本次可用。` : "")+
        (skipped ? `跳过了 ${skipped} 张，支持 JPG、PNG、WebP 和 GIF。` : "");
      add.disabled = remove.disabled = next.disabled = use.disabled = false;
      if(batch.length>skipped)delete next.dataset.tour;
      draw();
    };
    remove.onclick = async () => {
      const photo = selected;
      add.disabled = remove.disabled = next.disabled = use.disabled = true;
      try {
        if (photo.id!==undefined) await write(store=>store.delete(photo.id));
        const index = custom.indexOf(photo);
        if (index!==-1) custom.splice(index,1);
        if (current===photo) {
          current=builtIn.pout;
          if(mode!=="door")display($("reaction"),current);
        }
        URL.revokeObjectURL(photo.src);
        selected = builtIn.pout;
        status.textContent = "已移除这张图片，原图仍在你的设备里。";
        draw();
      } catch {status.textContent = "移除失败，请再试一次。";}
      finally {add.disabled = remove.disabled = next.disabled = use.disabled = false;}
    };
  }
  return {show, open};
})();

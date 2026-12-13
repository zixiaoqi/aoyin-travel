// 在游戏里拍照。只合成风景和角色，不把操作按钮、寻物光圈和对话拍进去。
const cameraRoll = (() => {
  const photos = [], uploads = [];
  const collection = record => record.uploaded ? uploads : photos;
  let db;
  const ready = new Promise((resolve,reject) => {
    const request = indexedDB.open("aoyin.photos.1:"+location.pathname,1);
    request.onupgradeneeded = () => request.result.createObjectStore("shots",{keyPath:"id",autoIncrement:true});
    request.onerror = request.onblocked = reject;
    request.onsuccess = () => {
      const connection = request.result;
      const tx = connection.transaction("shots");
      const read = tx.objectStore("shots").getAll();
      tx.onabort = reject;
      tx.oncomplete = () => {
        db = connection;
        for (const record of read.result.reverse()) collection(record).push(view(record));
        resolve();
      };
    };
  }).catch(()=>{}); // 限制存储时仍可拍照并手动下载。

  function view({file,...info}) {
    const src = URL.createObjectURL(file);
    return {...info,src,ref:info.id===undefined ? src : "photo-"+info.id};
  }
  function write(change) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction("shots","readwrite");
      const request = change(tx.objectStore("shots"));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  }
  async function remove(photo) {
    if (photo.id!==undefined) await write(store=>store.delete(photo.id));
    const list = collection(photo);
    const i = list.indexOf(photo);
    if (i>=0) list.splice(i,1);
    URL.revokeObjectURL(photo.src);
  }

  // 在异步读图和保存前锁定这一帧，避免后续互动改变照片内容。
  function frame(look) {
    const scene = $("scene").querySelector("svg").cloneNode(true);
    const field = $("playfield").getBoundingClientRect();
    const outfit = $("cat").querySelector(".ay-figure");
    const actor = outfit || $("cat").querySelector("img");
    const bounds = actor.getBoundingClientRect();
    const k = 960/field.width;
    const x = (bounds.left-field.left)*k, y = (bounds.top-field.top)*k;
    const w = bounds.width*k, h = bounds.height*k;
    let figure;
    if (outfit) {
      figure = outfit.cloneNode(true);
    } else {
      const [height,path] = outlines[actor.dataset.pose-1];
      figure = document.createElementNS("http://www.w3.org/2000/svg","svg");
      figure.setAttribute("viewBox",`0 0 1125 ${height}`);
      figure.innerHTML = `<defs><clipPath id="photoCat"><path d="${path}"/></clipPath></defs>
        <image width="1125" height="${height}" clip-path="url(#photoCat)"/>`;
    }
    // 直接双击 index.html 时，外部图片无法从画布导出。这里嵌入同一张 WebP 的原始字节。
    const sprite = photoSprites[outfit ? look.id : "cat"+actor.dataset.pose];
    if (!sprite) throw new Error("缺少旅拍角色素材");
    figure.querySelectorAll("image").forEach(pic=>pic.setAttribute("href","data:image/webp;base64,"+sprite));
    for (const [name,value] of Object.entries({x,y,width:w,height:h})) figure.setAttribute(name,value);
    scene.insertAdjacentHTML("beforeend",`<ellipse cx="${x+w*.5}" cy="${y+h*.92}" rx="${w*.28}" ry="${w*.043}" fill="#69383144"/>`);
    scene.append(figure);
    scene.setAttribute("width",1920);
    scene.setAttribute("height",1040);
    return new XMLSerializer().serializeToString(scene);
  }
  async function capture(look) {
    const record = {place:here().place,look:look.title,time:Date.now()};
    const image = new Image();
    image.src = "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(frame(look));
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = 1040;
    canvas.getContext("2d").drawImage(image,0,0);
    record.file = await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.94));
    if (!record.file) throw new Error("照片生成失败");
    return savePhoto(record);
  }
  async function importPhoto(file) {
    if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) throw new Error("不支持这种图片格式");
    const probe = new Image();
    probe.src = URL.createObjectURL(file);
    try { await probe.decode(); }
    finally { URL.revokeObjectURL(probe.src); }
    return savePhoto({file,uploaded:true,time:Date.now()});
  }
  async function savePhoto(record) {
    await ready;
    if (db) {
      try { record.id = await write(store=>store.add(record)); }
      catch { /* 容量不足时保留本次照片，供下载。 */ }
    }
    const photo = view(record);
    collection(photo).unshift(photo);
    return photo;
  }
  return {ready,photos,uploads,capture,importPhoto,remove};
})();

document.getElementById("toggleBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const tabId = tab.id;
  const result = await chrome.storage.local.get([`mirrored_${tabId}`]);
  const isMirrored = result[`mirrored_${tabId}`] || false;
  const nextMirrorState = !isMirrored;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (shouldMirror) => {
      const video = document.querySelector('video');
      if (video) {
        video.style.transform = shouldMirror ? 'scaleX(-1)' : '';
        console.log(`🎥 動画を反転: ${shouldMirror}`);
      } else {
        console.warn('❌ video要素が見つかりません');
      }
    },
    args: [nextMirrorState]
  });

  await chrome.storage.local.set({ [`mirrored_${tabId}`]: nextMirrorState });
  window.close();
});
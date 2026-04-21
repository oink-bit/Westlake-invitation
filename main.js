document.addEventListener('DOMContentLoaded', () => {
  const inputScreen = document.getElementById('input-screen');
  const previewScreen = document.getElementById('preview-screen');
  const generateBtn = document.getElementById('generate-btn');
  const backBtn = document.getElementById('back-btn');
  const downloadBtn = document.getElementById('download-btn');
  const nameInput = document.getElementById('guest-name');
  
  const canvas = document.getElementById('poster-canvas');
  const ctx = canvas.getContext('2d');
  
  const bgImage = new Image();
  bgImage.src = './bg.png';
  
  let imageLoaded = false;
  bgImage.onload = () => {
    imageLoaded = true;
    generateBtn.disabled = false;
  };
  
  bgImage.onerror = () => {
    generateBtn.textContent = "图片加载失败";
    generateBtn.disabled = true;
  };
  
  // Configuration for the text replacement overlay
  const CONFIG = {
    boxYPercent: 0.165,       
    boxHeightPercent: 0.022,  
    fontSizePercent: 0.011,  
    textColor: '#ffffff',    
    boxColorPositionX: 0.35,  
    textYOffset: 0.001
  };

  generateBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) {
      alert('请输入受邀人姓名/称呼');
      return;
    }
    if (!imageLoaded) return;
    
    // Switch screens
    inputScreen.classList.remove('active');
    previewScreen.classList.add('active');
    
    generatePoster(name);
  });
  
  backBtn.addEventListener('click', () => {
    previewScreen.classList.remove('active');
    inputScreen.classList.add('active');
  });
  
  const resultImg = document.getElementById('poster-result');
  const toast = document.getElementById('toast');

  // Common function to show toast
  function showToast(message) {
    if (toast.classList.contains('show')) return;
    toast.textContent = message || "请长按上方图片保存到手机相册";
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  downloadBtn.addEventListener('click', () => {
    // 移动端H5保存图片的标准做法是引导长按保存
    showToast();
  });
  
  function generatePoster(name) {
    // 强制使用原图的真实物理像素分辨率（不管多大，均保证 1:1 高清无损输出）
    const w = bgImage.naturalWidth || bgImage.width;
    const h = bgImage.naturalHeight || bgImage.height;
    
    // Set canvas to actual image resolution for high quality
    canvas.width = w;
    canvas.height = h;
    
    // 1. Draw base image
    ctx.drawImage(bgImage, 0, 0, w, h);
    
    // 我们去掉了用纯色块遮盖原名字的逻辑，因为高清图有精美的渐变色，强行遮盖会像“打补丁”。
    // 最佳实践是让用户在 Figma 导出一个原本就没有名字文字的“干净底图”。
    
    // 2. 确定文字绘制的Y坐标 (基于比例)
    const boxY = Math.floor(h * CONFIG.boxYPercent);
    const boxHeight = Math.floor(h * CONFIG.boxHeightPercent);
    
    // 3. Draw the new text "尊敬的 A ："
    const textStr = `尊敬的 ${name}：`;
    
    // Calculate font size
    const fontSize = Math.floor(h * CONFIG.fontSizePercent);
    ctx.font = `500 ${fontSize}px "Inter", "Microsoft YaHei", sans-serif`;
    ctx.fillStyle = CONFIG.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Draw text in the middle
    ctx.fillText(textStr, w / 2, boxY + boxHeight / 2 + (h * CONFIG.textYOffset));
    
    // Convert to image for reliable mobile long-press bridging
    resultImg.src = canvas.toDataURL('image/png', 0.95);
  }
});

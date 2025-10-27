//Đảm bảo HTML được tải xong rồi mới chạy script → tránh lỗi lấy sai element
document.addEventListener('DOMContentLoaded', function () {
  if (window.AOS) AOS.init({ duration: 600, once: true });


  const btn = document.getElementById('theme-toggle');
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    btn.textContent = 'Light';
  }
  btn && btn.addEventListener('click', function () {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
      btn.textContent = 'Light';
    } else {
      localStorage.setItem('theme', 'light');
      btn.textContent = 'Dark';
    }
  });

  // Subscribe form
  const sub = document.getElementById('subscribe-form');
  if (sub) {
    sub.addEventListener('submit', function (e) {
      e.preventDefault(); alert('Cảm ơn bạn đã đăng ký!');
      sub.reset();
    });
  }

  // Contact form 
  const contact = document.getElementById('contact-form');
  if (contact) {
    contact.addEventListener('submit', function (e) {
      e.preventDefault(); alert('Đã gửi liên hệ. Chúng tôi sẽ liên hệ lại sớm!');
      contact.reset();
    });
  }

  // hộp chat
  const chatBtn = document.createElement('button');
  chatBtn.id = 'chat-btn';
  chatBtn.innerHTML = 'Chat';
  chatBtn.style.position = 'fixed';
  chatBtn.style.right = '20px';
  chatBtn.style.bottom = '20px';
  chatBtn.style.padding = '10px 14px';
  chatBtn.style.borderRadius = '8px';
  chatBtn.style.boxShadow = '0 6px 18px rgba(0,0,0,0.15)';
  document.body.appendChild(chatBtn);
  const chatBox = document.createElement('div');
  chatBox.id = 'chat-box';
  chatBox.style.position = 'fixed';
  chatBox.style.right = '20px';
  chatBox.style.bottom = '150px';
  chatBox.style.width = '300px';
  chatBox.style.maxHeight = '400px';
  chatBox.style.background = '#fff';
  chatBox.style.border = '1px solid #ddd';
  chatBox.style.display = 'none';
  chatBox.style.borderRadius = '8px';
  chatBox.style.overflow = 'hidden';
  chatBox.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
  chatBox.innerHTML = '<div style="padding:10px;border-bottom:1px solid #eee;background:#f8f9fa"><strong>Hỗ trợ nhanh</strong></div><div id="chat-messages" style="padding:10px;min-height:120px">Xin chào! Bạn cần tư vấn tour nào?</div><div style="padding:10px;border-top:1px solid #eee"><input id="chat-input" style="width:100%;padding:8px" placeholder="Gõ tin nhắn..."/></div>';
  document.body.appendChild(chatBox);
  chatBtn.addEventListener('click', function () {
    chatBox.style.display = chatBox.style.display === 'none' ? 'block' : 'none';
  });
  const chatInput = document.getElementById('chat-input');
  chatInput && chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      const msg = chatInput.value.trim();
      if (!msg) return; const m = document.createElement('div');
      m.textContent = 'Bạn: ' + msg; document.getElementById('chat-messages').appendChild(m); setTimeout(() => {
        const r = document.createElement('div');
        r.textContent = 'HappyTrip: Cảm ơn! Chúng tôi sẽ liên hệ sớm.';
        document.getElementById('chat-messages').appendChild(r);
        document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
      },
        800); chatInput.value = '';
    }
  });
});
// Floating CTA 
const cta = document.createElement('a');
cta.href = 'tour-detail.html';
cta.id = 'floating-cta';
cta.textContent = 'Đặt tour ngay';
document.body.appendChild(cta);

// Preloader 
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) {
    setTimeout(() => { pre.classList.add('fade-out'); }, 2200);
    setTimeout(() => { pre.remove(); }, 3000);
  }
});


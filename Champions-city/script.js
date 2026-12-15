const PLANS = {
  "84A": {
    badge: "전용 84.9730㎡ · 313세대",
    title: "84㎡A 타입",
    desc: "채광과 통풍이 우수한 실속형 공간 설계, 안방 드레스룸과 현관 팬트리 수납 특화",
    img: "images/plan-84a.jpg"
  },
  "84B": {
    badge: "전용 84.9479㎡ · 313세대",
    title: "84㎡B 타입",
    desc: "넉넉한 거실·주방 연계 동선과 실용적인 3룸 구조로 가족 라이프스타일에 최적화",
    img: "images/plan-84b.jpg"
  },
  "84C": {
    badge: "전용 84.9819㎡ · 536세대",
    title: "84㎡C 타입",
    desc: "1차 내 최다 공급 타입 중 하나, 쾌적한 개방감과 균형 잡힌 실내 동선 구성",
    img: "images/plan-84c.jpg"
  },
  "84D": {
    badge: "전용 84.9769㎡ · 530세대",
    title: "84㎡D 타입",
    desc: "E-모델하우스 공개 타입 · 넓은 주방과 다용도실, 프라이버시를 고려한 침실 배치",
    img: "images/plan-84d.jpg"
  },
  "84E": {
    badge: "전용 84.9809㎡ · 306세대",
    title: "84㎡E 타입",
    desc: "효율적인 수납공간과 채광 중심 배치로 공간 활용도를 높인 인기 84㎡ 타입",
    img: "images/plan-84e.jpg"
  },
  "84F": {
    badge: "전용 84.9849㎡ · 536세대",
    title: "84㎡F 타입",
    desc: "12개동 전 동 배치 · 탁 트인 시야와 실생활 동선을 반영한 프리미엄 설계",
    img: "images/plan-84f.jpg"
  },
  "103A1": {
    badge: "전용 103.0590㎡ · 103㎡ 총 453세대",
    title: "103㎡A1 타입",
    desc: "중대형 수요를 위한 여유로운 거실·주방 공간과 넉넉한 수납 특화 평면",
    img: "images/plan-103a1.jpg"
  },
  "112A1": {
    badge: "전용 112.3407㎡ · 112㎡ 총 131세대",
    title: "112㎡A1 타입",
    desc: "한층 여유로운 대형 평면 · 다자녀 가구와 3세대 동거에도 쾌적한 공간감",
    img: "images/plan-112a1.jpg"
  },
  "128A1": {
    badge: "전용 128.5318㎡ · 128㎡ 총 92세대",
    title: "128㎡A1 타입",
    desc: "하이엔드 라이프에 걸맞은 50평형대 대형 평면 · 품격 있는 마스터존과 광폭 거실",
    img: "images/plan-128a1.jpg"
  }
};

document.querySelectorAll(".plan-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".plan-tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const data = PLANS[btn.dataset.type];
    if (!data) return;
    document.getElementById("planBadge").textContent = data.badge;
    document.getElementById("planTitle").textContent = data.title;
    document.getElementById("planDesc").textContent = data.desc;
    const img = document.getElementById("planImg");
    img.src = data.img;
    img.alt = `올 뉴 챔피언스시티 1차 ${data.title} 평면도`;
  });
});

const form = document.getElementById("reserveForm");
if (form) {
  /* Google Apps Script 웹앱으로 접수 (FormSubmit 은 Cloudflare 봇 차단 403) */
  const RESERVATION_ENDPOINT = "https://script.google.com/macros/s/AKfycbyAYxWrnKOfKm80mg0H-g2mHyw7LARbAmCsqJEgHjDoFHV6Yhil_04QSLHeY1WFv7UA6g/exec";
  const status = document.getElementById("formStatus");
  const setStatus = (t) => { if (status) status.textContent = t; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const fd = new FormData(form);
    const payload = {
      _subject: "[챔피언스시티 1차] 신규 방문예약 접수 - " + (fd.get("성함") || ""),
      _template: "table",
      이름: fd.get("성함") || "",
      연락처: fd.get("연락처") || "",
      관심평형: fd.get("관심평형") || "",
      방문희망일: fd.get("방문희망일") || "미지정",
      문의사항: fd.get("문의사항") || "-",
      개인정보동의: "동의",
      접수페이지: "챔피언스시티 1차 (apartmentman.github.io/Champions-city)"
    };
    if (btn) btn.disabled = true;
    setStatus("방문예약 접수를 전송 중입니다. 잠시만 기다려 주세요...");
    try {
      const res = await fetch(RESERVATION_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const raw = await res.text();
      let reply = null;
      try { reply = raw ? JSON.parse(raw) : null; } catch (err) { reply = null; }
      if (!reply || (reply.success !== true && reply.success !== "true")) throw new Error("접수 확인 실패");
      setStatus("방문예약이 정상 접수되었습니다. 담당자가 확인 후 연락드립니다.");
      form.reset();
    } catch (err) {
      setStatus("접수가 완료되지 않았습니다. 1800-6589 로 전화 주시면 바로 예약을 도와드립니다.");
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

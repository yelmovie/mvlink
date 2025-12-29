'use client';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const handleSendEmail = () => {
    // mailto 링크로 이메일 클라이언트 열기
    const subject = encodeURIComponent('문의하기');
    const body = encodeURIComponent('안녕하세요, 문의드립니다.\n\n');
    window.location.href = `mailto:bongbiyobi@gmail.com?subject=${subject}&body=${body}`;
    // 모달 닫기
    setTimeout(() => {
      onClose();
    }, 100);
  };

  const handleInstagramDM = () => {
    // Instagram DM으로 이동
    window.open('https://www.instagram.com/moviesamm/', '_blank');
    setTimeout(() => {
      onClose();
    }, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="닫기">
          ×
        </button>
        <h2 className="modal-title">문의하기</h2>
        <div className="contact-simple">
          <p className="contact-description">
            문의 방법을 선택해주세요
          </p>
          <div className="contact-options">
            <button
              type="button"
              className="contact-option-btn"
              onClick={handleInstagramDM}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram DM</span>
            </button>
            <button
              type="button"
              className="contact-option-btn"
              onClick={handleSendEmail}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>이메일</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { ProductItem, ProductVariant } from '../data/catalog';
import { formatMMK } from '../data/catalog';
import { MediaCover } from './MediaCover';

export interface CartItem {
  key: string;
  product: ProductItem;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-white/65 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="flex-1" onClick={onClose} />
      <div className="w-full max-w-md liquid-glass-popover h-full flex flex-col border-y-0 border-r-0">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-3">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="font-display text-base font-bold text-slate-900">
                Your cart is empty
              </div>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Browse official software licenses, AI credits, and creator plugins to get started.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/80"
              >
                <div className="w-20 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-slate-200/80 bg-white">
                  <MediaCover visual={item.product.visual} alt={item.product.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
                      {item.product.name}
                    </h3>
                    <button
                      type="button"
                      aria-label={`Remove ${item.product.name}`}
                      onClick={() => onRemoveItem(item.key)}
                      className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer p-0.5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    {item.variant.label}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                      <button
                        type="button"
                        aria-label="Decrease item quantity"
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-bold tabular-nums text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase item quantity"
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-price text-sm text-slate-900">
                      {formatMMK(item.variant.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200/80 bg-[#f8fafc] space-y-3.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 font-medium">Estimated Total</span>
              <span className="font-price text-xl text-slate-900">
                {formatMMK(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="btn-neon-3d w-full py-3.5 rounded-xl text-sm font-bold cursor-pointer"
            >
              Proceed to Order Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderComplete: (clearCart: boolean) => void;
  isDirectBuy: boolean;
}

type PaymentId = 'kbzpay' | 'wavepay' | 'ayapay' | 'telegram';

const PAYMENT_NUMBER = '09420180098';

const PAYMENT_METHODS: ReadonlyArray<{
  id: PaymentId;
  label: string;
  note: string;
  qrAccent: string;
  qrBadgeBg: string;
}> = [
  {
    id: 'kbzpay',
    label: 'KBZ Pay',
    note: 'QR / 09420180098',
    qrAccent: '#0054A6',
    qrBadgeBg: 'from-[#0054A6] to-[#0072CE]',
  },
  {
    id: 'ayapay',
    label: 'AYA Pay',
    note: 'QR / 09420180098',
    qrAccent: '#D71920',
    qrBadgeBg: 'from-[#C8102E] to-[#E53935]',
  },
  {
    id: 'wavepay',
    label: 'Wave Pay',
    note: 'QR / 09420180098',
    qrAccent: '#0072BC',
    qrBadgeBg: 'from-[#FFD400] to-[#F59E0B]',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    note: 'Confirm with Support',
    qrAccent: '#229ED9',
    qrBadgeBg: 'from-[#2AABEE] to-[#229ED9]',
  },
];

function PaymentBrandIcon({ id, size = 'md' }: { id: PaymentId; size?: 'sm' | 'md' }) {
  const boxClass = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-9 h-9 rounded-xl';
  switch (id) {
    case 'kbzpay':
      return (
        <span
          className={`${boxClass} shrink-0 bg-gradient-to-br from-[#0054A6] to-[#0072CE] text-white flex items-center justify-center shadow-xs`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
            <path
              d="M9 7v18M22 7l-9 9 9 9"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="22.5" cy="16" r="2.2" fill="#38BDF8" />
          </svg>
        </span>
      );
    case 'ayapay':
      return (
        <span
          className={`${boxClass} shrink-0 bg-gradient-to-br from-[#C8102E] to-[#E53935] text-white flex items-center justify-center shadow-xs`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
            <path
              d="M8 23L16 8l8 15"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 18.5h9"
              stroke="#FECACA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'wavepay':
      return (
        <span
          className={`${boxClass} shrink-0 bg-gradient-to-br from-[#FFE135] to-[#FACC15] text-[#005EB8] flex items-center justify-center shadow-xs border border-amber-300/60`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
            <path
              d="M6.5 12l4.2 9.5 5.3-7.5 5.3 7.5 4.2-9.5"
              stroke="currentColor"
              strokeWidth="2.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'telegram':
      return (
        <span
          className={`${boxClass} shrink-0 bg-gradient-to-br from-[#2AABEE] to-[#229ED9] text-white flex items-center justify-center shadow-xs`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="w-5 h-5" fill="currentColor">
            <path d="M25.6 7.4L5.9 15c-1.3.5-1.3 1.3-.2 1.6l5 1.6 11.7-7.4c.5-.3 1-.2.6.2l-9.5 8.6-.4 5.2c.5 0 .7-.2 1-.5l2.5-2.4 5.1 3.8c.9.5 1.6.2 1.8-.9l3.3-15.6c.4-1.4-.5-2-1.2-1.8z" />
          </svg>
        </span>
      );
  }
}

function ViberBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#7360F2" />
      <path
        d="M21.8 19.7c-.6-.4-1.3-.9-1.9-1.3-.6-.4-1.2-.2-1.6.3-.3.4-.6.8-.9 1.1-.2.2-.5.2-.8.1-1.3-.6-2.4-1.4-3.3-2.5-.6-.7-1.1-1.4-1.4-2.2-.1-.3 0-.6.2-.8.4-.3.7-.6 1-.9.5-.5.6-1.1.2-1.7-.4-.6-.8-1.3-1.3-1.9-.4-.6-1-.7-1.6-.4-.9.4-1.5 1.1-1.7 2-.2 1 0 2 .3 2.9 1.1 3.1 3.1 5.6 5.9 7.4 1.3.8 2.7 1.4 4.2 1.5 1 .1 1.9-.4 2.4-1.3.4-.7.3-1.4-.4-1.8z"
        fill="white"
      />
      <path
        d="M17.2 8.7c2.9.4 5.1 2.6 5.5 5.5M17.4 11.2c1.6.3 2.8 1.5 3.1 3.1"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SamplePaymentQrCode({ accent }: { accent: string }) {
  const modules = [
    [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,1,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,0],
    [0,1,1,0,1,0,0,1,1,0,0,1,0,1,0,1,0,0,1,0,1],
    [1,1,0,1,1,1,1,0,1,1,1,0,1,0,1,1,0,1,1,1,0],
    [0,1,0,0,1,0,0,1,0,1,0,1,1,0,0,1,1,0,0,1,1],
    [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1,1,0,0,1],
    [0,0,0,0,0,0,0,0,1,0,1,0,1,1,0,1,0,1,1,0,0],
    [1,1,1,1,1,1,1,0,0,1,1,0,1,0,1,0,1,0,1,1,1],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,1,0,1,1,1,0,0,0],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,0,1,1,1],
    [1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,1,0,1,0,1,0],
    [1,0,1,1,1,0,1,0,1,0,0,1,1,1,0,0,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,0,1,0,1,1,0,1,1,1,0],
    [1,1,1,1,1,1,1,0,0,1,1,1,0,1,0,0,1,0,1,0,1],
  ];

  return (
    <svg viewBox="0 0 21 21" className="w-40 h-40 sm:w-44 sm:h-44" shapeRendering="crispEdges">
      <rect width="21" height="21" fill="#FFFFFF" />
      {modules.map((row, y) =>
        row.map((cell, x) =>
          cell === 1 ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={
                (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
                  ? accent
                  : '#0F172A'
              }
            />
          ) : null
        )
      )}
    </svg>
  );
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  onClose,
  onOrderComplete,
  isDirectBuy,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentId>('kbzpay');
  const [step, setStep] = useState<'form' | 'check' | 'payment'>('form');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [savedOrderPng, setSavedOrderPng] = useState(false);
  const [copiedPayNum, setCopiedPayNum] = useState(false);
  const [copiedViberNum, setCopiedViberNum] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const selectedPayment =
    PAYMENT_METHODS.find((pm) => pm.id === paymentMethod) ?? PAYMENT_METHODS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    const orderNum = `KS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderId(orderNum);
    setStep('check');
    onOrderComplete(!isDirectBuy);
  };

  const handleCloseModal = () => {
    setConfirmedOrderId(null);
    setStep('form');
    setSavedOrderPng(false);
    setCopiedPayNum(false);
    setCopiedViberNum(false);
    onClose();
  };

  const handleSaveOrderPng = () => {
    if (!confirmedOrderId) return;

    const width = 880;
    const padX = 52;
    const cardPadX = 36;
    const contentWidth = width - padX * 2 - cardPadX * 2;
    const textMaxWidth = contentWidth - 190;

    const measureCanvas = document.createElement('canvas');
    const measureCtx = measureCanvas.getContext('2d');
    if (!measureCtx) return;

    const wrapText = (
      ctx: CanvasRenderingContext2D,
      text: string,
      maxWidth: number
    ): string[] => {
      const words = text.split(' ');
      const lines: string[] = [];
      let current = '';
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
      return lines;
    };

    measureCtx.font = '600 22px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
    const wrappedItems = items.map((item) => {
      const titleLines = wrapText(measureCtx, item.product.name, textMaxWidth);
      return {
        item,
        titleLines,
        blockHeight: Math.max(58, titleLines.length * 30 + 30),
      };
    });

    const itemsTotalHeight = wrappedItems.reduce((acc, row) => acc + row.blockHeight + 14, 0);
    const height = 552 + itemsTotalHeight;

    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(scale, scale);

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#EFF6FF');
    bgGrad.addColorStop(0.5, '#F8FAFC');
    bgGrad.addColorStop(1, '#F3E8FF');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const drawRoundRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // Main white receipt card
    const cardX = padX;
    const cardY = 44;
    const cardW = width - padX * 2;
    const cardH = height - 88;
    ctx.save();
    ctx.shadowColor = 'rgba(79, 70, 229, 0.14)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    drawRoundRect(cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    drawRoundRect(cardX, cardY, cardW, cardH, 28);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Header gradient banner
    const headerH = 120;
    ctx.save();
    drawRoundRect(cardX, cardY, cardW, headerH, 28);
    ctx.clip();
    const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headerH);
    headerGrad.addColorStop(0, '#0EA5E9');
    headerGrad.addColorStop(0.55, '#6366F1');
    headerGrad.addColorStop(1, '#8B5CF6');
    ctx.fillStyle = headerGrad;
    ctx.fillRect(cardX, cardY, cardW, headerH);
    ctx.restore();

    const innerX = cardX + cardPadX;
    const innerRight = cardX + cardW - cardPadX;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
    ctx.fillText('KS Tech Digital Store', innerX, cardY + 56);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '600 18px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
    ctx.fillText('Official Order Receipt', innerX, cardY + 88);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px monospace';
    ctx.fillText(`#${confirmedOrderId}`, innerRight, cardY + 56);

    const dateLabel = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(dateLabel, innerRight, cardY + 86);
    ctx.textAlign = 'left';

    // Customer & Payment Info
    let y = cardY + headerH + 46;
    const drawInfoRow = (label: string, value: string, isMono = false) => {
      ctx.fillStyle = '#64748B';
      ctx.font = '500 20px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
      ctx.fillText(label, innerX, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = isMono
        ? '700 21px monospace'
        : '700 21px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
      ctx.fillText(value, innerRight, y);
      ctx.textAlign = 'left';

      y += 18;
      ctx.beginPath();
      ctx.moveTo(innerX, y);
      ctx.lineTo(innerRight, y);
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.stroke();
      y += 38;
    };

    drawInfoRow('Name', customerName);
    drawInfoRow('Phone / Viber No.', phone, true);
    drawInfoRow('Payment Method', selectedPayment.label);

    // Ordered Items Section
    y += 6;
    ctx.fillStyle = '#64748B';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ORDERED ITEMS', innerX, y);
    y += 34;

    for (const row of wrappedItems) {
      let lineY = y;
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
      for (const line of row.titleLines) {
        ctx.fillText(line, innerX, lineY);
        lineY += 29;
      }

      ctx.fillStyle = '#64748B';
      ctx.font = '500 18px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
      ctx.fillText(`${row.item.variant.label} × ${row.item.quantity}`, innerX, lineY + 2);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#000000';
      ctx.font = '700 22px monospace';
      ctx.fillText(formatMMK(row.item.variant.price * row.item.quantity), innerRight, y);
      ctx.textAlign = 'left';

      y += row.blockHeight + 14;
    }

    // Total Divider & Amount
    ctx.beginPath();
    ctx.moveTo(innerX, y);
    ctx.lineTo(innerRight, y);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    y += 46;

    ctx.fillStyle = '#0F172A';
    ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Total Amount', innerX, y);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#000000';
    ctx.font = '800 32px monospace';
    ctx.fillText(formatMMK(total), innerRight, y);
    ctx.textAlign = 'left';

    const triggerDownload = (url: string, revokeAfter: boolean) => {
      const link = document.createElement('a');
      link.href = url;
      link.download = `KS-Tech-Order-${confirmedOrderId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeAfter) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      setSavedOrderPng(true);
      window.setTimeout(() => setSavedOrderPng(false), 2000);
    };

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (blob) {
          triggerDownload(URL.createObjectURL(blob), true);
        } else {
          triggerDownload(canvas.toDataURL('image/png'), false);
        }
      }, 'image/png');
    } else {
      triggerDownload(canvas.toDataURL('image/png'), false);
    }
  };

  const handleCopyPaymentNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER);
      setCopiedPayNum(true);
      window.setTimeout(() => setCopiedPayNum(false), 1800);
    } catch {
      setCopiedPayNum(false);
    }
  };

  const handleCopyViberNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER);
      setCopiedViberNum(true);
      window.setTimeout(() => setCopiedViberNum(false), 1800);
    } catch {
      setCopiedViberNum(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/65 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Order checkout"
    >
      <div className="w-full max-w-lg rounded-3xl liquid-glass-popover overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {step === 'form'
              ? 'Express Order Checkout'
              : step === 'check'
              ? 'Order Check'
              : 'Proceed Payment'}
          </h2>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {step === 'check' && confirmedOrderId ? (
            <div className="space-y-4 py-1">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shadow-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs font-semibold text-blue-600 mt-3">
                  Order #{confirmedOrderId}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                  Order Check
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  သင်ဝယ်ယူထားသော ပစ္စည်းနှင့် အချက်အလက်များ မှန်ကန်မှု ရှိ/မရှိ စစ်ဆေးပြီးနောက် Save Order ကို နှိပ်ပါ။ ထို့နောက် Proceed Payment ကို နှိပ်ပါ။
                </p>
              </div>

              {/* Customer & Payment Verification Box */}
              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                  <span className="text-slate-500">Name</span>
                  <span className="font-semibold text-slate-900">{customerName}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                  <span className="text-slate-500">Phone / Viber No.</span>
                  <span className="font-mono font-semibold text-slate-900">{phone}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="inline-flex items-center gap-2 font-bold text-slate-900">
                    <PaymentBrandIcon id={selectedPayment.id} size="sm" />
                    {selectedPayment.label}
                  </span>
                </div>

                <div className="space-y-2 pt-0.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Ordered Items
                  </div>
                  {items.map((item) => (
                    <div key={item.key} className="flex items-start justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900">{item.product.name}</div>
                        <div className="text-slate-500">
                          {item.variant.label} × {item.quantity}
                        </div>
                      </div>
                      <span className="font-price shrink-0 text-slate-900">
                        {formatMMK(item.variant.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-900">Total Amount</span>
                  <span className="font-price text-lg text-slate-900">
                    {formatMMK(total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSaveOrderPng}
                  className="btn-neon-outline inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {savedOrderPng ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      Saved PNG
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Save Order
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  className="btn-neon-3d flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold cursor-pointer"
                >
                  Proceed Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : step === 'payment' && confirmedOrderId ? (
            <div className="space-y-4 py-1 text-center">
              {/* Selected Payment Header */}
              <div className="flex items-center justify-between rounded-2xl bg-[#f8fafc] border border-slate-200/80 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <PaymentBrandIcon id={selectedPayment.id} size="sm" />
                  <div className="text-left">
                    <div className="text-sm font-bold text-slate-900">{selectedPayment.label}</div>
                    <div className="text-[11px] text-slate-500">Order #{confirmedOrderId}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-500">Amount</div>
                  <div className="font-price text-base sm:text-lg text-slate-900">
                    {formatMMK(total)}
                  </div>
                </div>
              </div>

              {/* Sample QR Code Box */}
              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-5 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-lg mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedPayment.label} Scan QR (Sample)
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
                  <SamplePaymentQrCode accent={selectedPayment.qrAccent} />
                </div>
              </div>

              {/* Tap-to-Copy Payment Number with Account Owner */}
              <button
                type="button"
                onClick={handleCopyPaymentNumber}
                className="w-full rounded-2xl border border-slate-200 bg-[#f8fafc] hover:bg-blue-50/50 hover:border-blue-300 px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="text-left">
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-600">
                    {selectedPayment.label} အကောင့်ပိုင်ရှင်အမည် - U Sai Aung Myint
                  </div>
                  <div className="font-mono tabular-nums text-lg font-extrabold text-slate-900 tracking-wide mt-0.5">
                    {PAYMENT_NUMBER}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 shrink-0 shadow-2xs">
                  {copiedPayNum ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              {/* Viber Receipt Instructions */}
              <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200/80 p-4 space-y-2.5">
                <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                  ငွေလွှဲပြီးပါက အောက်ပါ Viber No. သို့ ပို့ပေးပါ
                </p>
                <button
                  type="button"
                  onClick={handleCopyViberNumber}
                  className="w-full rounded-xl bg-white border border-indigo-200/80 px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-indigo-50/40 transition-colors cursor-pointer shadow-2xs"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ViberBrandIcon className="w-7 h-7 shrink-0" />
                    <span className="font-mono tabular-nums text-base font-extrabold text-slate-900">
                      {PAYMENT_NUMBER}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
                    {copiedViberNum ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Viber
                      </>
                    )}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep('check')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer pt-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Order Check
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Item Summary */}
              <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-3.5 space-y-2">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600 font-medium truncate">
                      {item.product.name} ({item.variant.label}) × {item.quantity}
                    </span>
                    <span className="font-price text-slate-900 shrink-0">
                      {formatMMK(item.variant.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-900">Total Payable</span>
                  <span className="font-price text-slate-900">
                    {formatMMK(total)}
                  </span>
                </div>
              </div>

              {/* Fields — Only Name & Phone/Viber No. */}
              <div className="space-y-3">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ko Sai"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / Viber No.
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 09-xxx-xxx-xxx"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Payment Selector with Brand Icons */}
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  Payment Method
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((pm) => {
                    const selected = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 cursor-pointer transition-all ${
                          selected
                            ? 'bg-blue-50 border border-blue-500 ring-2 ring-blue-500/15 shadow-xs'
                            : 'bg-[#f8fafc] border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                        }`}
                      >
                        <PaymentBrandIcon id={pm.id} size="md" />
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-bold truncate ${
                              selected ? 'text-blue-700' : 'text-slate-900'
                            }`}
                          >
                            {pm.label}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{pm.note}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="btn-neon-3d w-full py-3.5 rounded-xl text-sm font-bold cursor-pointer mt-2"
              >
                Confirm Order · {formatMMK(total)}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

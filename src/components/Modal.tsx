import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  ReactElement,
  cloneElement,
  FC,
  useEffect,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import { useOutsideClick } from "../hooks/useOutsideClick";
import { X } from "lucide-react";

// --- Context ---
interface ModalContextType {
  openName: string;
  open: (name: string) => void;
  close: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

const useModalContext = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal components must be used within a <Modal> parent");
  }
  return context;
};

// --- 1. Root Component ---
interface ModalProps {
  children: ReactNode;
}

const ModalComponent: FC<ModalProps> = ({ children }) => {
  const [openName, setOpenName] = useState("");

  const open = useCallback((name: string) => setOpenName(name), []);
  const close = useCallback(() => setOpenName(""), []);

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {children}
    </ModalContext.Provider>
  );
};

// --- 2. Open Trigger ---
interface ModalOpenProps {
  children: ReactElement;
  opens: string;
}

const Open: FC<ModalOpenProps> = ({ children, opens }) => {
  const { open } = useModalContext();

  return cloneElement(children, {
    onClick: (e: React.MouseEvent) => {
      if (children.props.onClick) children.props.onClick(e);
      open(opens);
    },
  });
};

// --- 3. Window / Overlay ---
interface ModalWindowProps {
  children: ReactNode;
  name: string;
}

const Window: FC<ModalWindowProps> = ({ children, name }) => {
  const { openName, close } = useModalContext();
  const ref = useOutsideClick(close);

  if (openName !== name) return null;

  return createPortal(
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
    >
      <div
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200 overflow-hidden max-h-[92dvh] overflow-y-auto"
        style={{
          animation: "slideUpModal 0.28s cubic-bezier(0.32,0.72,0,1) both",
        }}
      >
        {children}
        <style>{`
          @keyframes slideUpModal {
            from { opacity:0; transform: translateY(40px) scale(0.97); }
            to   { opacity:1; transform: translateY(0)    scale(1);    }
          }
        `}</style>
      </div>
    </div>,
    document.body,
  );
};

// --- 4. Close Trigger ---
interface ModalCloseProps {
  children: ReactElement;
}

const Close: FC<ModalCloseProps> = ({ children }) => {
  const { close } = useModalContext();

  return cloneElement(children, {
    onClick: (e: React.MouseEvent) => {
      if (children.props.onClick) children.props.onClick(e);
      close();
    },
  });
};

interface ModalHeaderProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  iconColor?: string;
}

const Header: FC<ModalHeaderProps> = ({
  title,
  subtitle,
  icon,
  iconColor = "text-amber-400",
}) => {
  const { close } = useModalContext();

  return (
    <div className="p-5 sm:p-7">
      <div className="flex items-start justify-between mb-5">
        <div>
          {icon && (
            <div className="flex items-center gap-1.5 mb-1">
              <span className={`${iconColor}`}>{icon}</span>
              <span className="text-xs font-semibold text-amber-500 uppercase tracking-widest">
                {subtitle || "New"}
              </span>
            </div>
          )}
          <h2
            id="modal-title"
            className="text-lg sm:text-xl font-bold text-stone-900"
          >
            {title}
          </h2>
        </div>
        <button
          onClick={close}
          aria-label="Close modal"
          className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <X />
        </button>
      </div>
    </div>
  );
};

interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

const Body: FC<ModalBodyProps> = ({ children, className = "" }) => {
  return <div className={`px-5 sm:px-7 ${className}`}>{children}</div>;
};

interface ModalFooterProps {
  children: ReactNode;
  hint?: string;
}

const Footer: FC<ModalFooterProps> = ({ children, hint }) => {
  return (
    <div className="flex items-center justify-between mt-5 pt-4 px-5 sm:px-7 pb-5 sm:pb-7 border-t border-stone-100">
      {hint && (
        <p className="hidden sm:block text-xs text-stone-400">
          <kbd className="px-1.5 py-0.5 bg-stone-100 rounded font-mono text-[11px] text-stone-500">
            {hint}
          </kbd>
        </p>
      )}
      <div
        className={`flex items-center gap-3 ${hint ? "w-full sm:w-auto justify-end" : "w-full justify-end"}`}
      >
        {children}
      </div>
    </div>
  );
};

// --- Final Export ---
export const Modal = Object.assign(ModalComponent, {
  Open,
  Window,
  Close,
  Header,
  Body,
  Footer,
});

export { useModalContext };

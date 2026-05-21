import { Suspense } from "react";
import { Modal } from "@/shared/ui/Modal/Modal";
import { LoginFormLazy } from "../LoginForm/LoginForm.async";
import { Loader } from "@/shared/ui/Loader";

export interface ILoginFormModalProps {
  children?: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({
  children,
  isOpen,
  onClose,
}: ILoginFormModalProps) {
  return (
    <Modal lazy isOpen={isOpen} onClose={onClose}>
      <Suspense fallback={<Loader />}>
        <LoginFormLazy onSuccess={onClose} />
      </Suspense>
    </Modal>
  );
}

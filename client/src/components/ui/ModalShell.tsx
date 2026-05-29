import type { ReactNode } from 'react'
import { Modal, type UseOverlayStateReturn } from '@heroui/react'

interface Props {
  state: UseOverlayStateReturn
  title: ReactNode
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'cover' | 'full'
  children: ReactNode
  footer?: ReactNode
}

export function ModalShell({
  state,
  title,
  size = 'md',
  children,
  footer,
}: Props) {
  return (
    <Modal.Root state={state}>
      <Modal.Backdrop>
        <Modal.Container size={size} placement="center">
          <Modal.Dialog>
            <Modal.Header>
              <Modal.Heading>{title}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>{children}</Modal.Body>
            {footer ? <Modal.Footer>{footer}</Modal.Footer> : null}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  )
}

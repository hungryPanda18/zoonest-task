import { createPortal } from "react-dom"
import React, { useRef } from "react"

interface Modal{
    onClose: () => void,
    onSubmit: () => void,
    isModal: boolean,
    children: React.ReactNode
}

export default function Modal({onClose, onSubmit, isModal, children}: Modal) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    return createPortal(
        <dialog ref={dialogRef}>
            {isModal ? children : null}
        </dialog>,
        document.getElementById('modal')!
    )
}
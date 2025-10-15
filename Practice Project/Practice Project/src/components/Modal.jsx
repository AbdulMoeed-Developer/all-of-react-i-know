import { forwardRef, useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom"

const Modal = forwardRef(function Modal({children}, ref){
    const dialog = useRef();
    useImperativeHandle(ref, ()=>{
        return{
            open(){
                dialog.current.showModal();
            }
        }
    })

    return createPortal(<dialog ref={dialog} className="rounded-lg p-4 shadow-lg bg-white">
        {children}
        <form method="dialog">
            <button className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">Close</button>
        </form>
    </dialog>, document.getElementById('modal-root'))
})

export default Modal;

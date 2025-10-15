export default function TabButton({text,onSelect,isActive}){
    return (
        <div className="tab-button">
            <button onClick={onSelect} className={`btn btn-outline-primary m-3 ${isActive? 'active' : ''}`}>{text}</button>
        </div>
    )
}
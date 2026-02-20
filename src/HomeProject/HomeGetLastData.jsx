import ButtonComponents from "./ButtonComponents";
import { HomeGetFromInfo } from "./HomeGetFromInfo";

const HomeGetLastData = ({handleNewSubmit, handleNewChange, newInput}) => {
    return (
        <form onSubmit={handleNewSubmit}>
            {HomeGetFromInfo.slice(0, 2).map((item, i) => (
                <div className="form_group" key={i}>
                    <input type={item.type} name={item.name} onChange={handleNewChange} value={newInput[item.name]} id={item.name} placeholder={item.label} className="formInput" />
                    <label htmlFor={item.name} className="formFloating">{item.label}</label>
                </div>
            ))}
            {/* textarea */}
            {HomeGetFromInfo.slice(2, 3).map((item, i) => (
                <div className="form_group" key={i} >
                    <textarea type={item.type} id={item.name} onChange={handleNewChange} value={newInput[item.name]} name={item.name} placeholder={item.label} rows={5} className="formInput" />
                    <label htmlFor={item.id} className="formFloating">{item.label}</label>
                </div>
            ))}
            {/* button */}
            <ButtonComponents type="submit" text="Submit Now" className="text-white" style={{ padding: "10px 35px", borderRadius: "25px", backgroundColor: "var(--bgColor)", marginTop: "15px" }} />
        </form>
    )
}
export default HomeGetLastData;
import { HomeContactInfo } from "./HomeContactInfo";

const HomeContactThridRow = ({handleInput, input}) => {
    return (
        <div className="form-one">
            {HomeContactInfo.slice(4, 6).map((item) => (
                <div className="form_group" key={item.id}>
                    <input
                        type={item.type}
                        id={item.id}
                        name={item.id}
                        value={input[item.id] || ""}
                        onChange={handleInput}
                        placeholder=" "
                        className="formInput"
                    />
                    <label htmlFor={item.id} className="formFloating">
                        {item.placeholder}
                    </label>
                </div>
            ))}
        </div>
    )
}
export default HomeContactThridRow;
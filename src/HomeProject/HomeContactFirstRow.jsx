import { HomeContactInfo } from "./HomeContactInfo";

const HomeContactFirstRow = ({handleInput, input}) => {
    return (
        <div className="form-one">
            {HomeContactInfo.slice(0, 2).map((item) => (
                <div className="form_group" key={item.id}>
                    <input
                        type={item.type}
                        id={item.id}
                        name={item.id}
                        value={input[item.id]}
                        onChange={handleInput}
                        placeholder={item.placeholder}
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
export default HomeContactFirstRow;